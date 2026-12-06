#!/usr/bin/env python3
"""
agent-xray — 100% local, offline audit of your Claude Code & Codex session logs.
Reads zero prompt text, sends zero network requests, hashes file paths in memory.

Run:
    curl -sL https://nikshepsvn.com/xray.py | python3
    python3 xray.py --share      # compact copy-paste summary
    python3 xray.py --json       # machine-readable output
    python3 xray.py --no-color   # plain ASCII

Companion to: https://nikshepsvn.com/writing/backwards-physics/
"""

import argparse
import glob
import json
import os
import sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime

INTERRUPT_MARKERS = (
    "[Request interrupted by user",
    "The user doesn't want to proceed with this tool use",
)

MUTATE_HINTS = (
    " >", ">>", "rm ", "mv ", "cp ", "mkdir ", "sed -i",
    "git commit", "git push", "git checkout", "git reset",
    "git merge", "git rebase", "git stash", "git worktree",
    "npm ", "pnpm ", "yarn ", "pip ", "uv ", "cargo ",
    "make ", "docker ", "python", "node ", "chmod ",
    "kill ", "pkill ", "tee ", "curl -X", "hf ", "huggingface-cli",
)

GAP_ORDER = ("<30s", "30s-2m", "2m-5m", "5m-15m", "15m-60m", "60m+")


def parse_ts(s):
    if not s:
        return None
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp()
    except Exception:
        return None


def gap_bucket(dt):
    if dt < 30:
        return "<30s"
    if dt < 120:
        return "30s-2m"
    if dt < 300:
        return "2m-5m"
    if dt < 900:
        return "5m-15m"
    if dt < 3600:
        return "15m-60m"
    return "60m+"


def ctx_bucket(c):
    if c < 30000:
        return "0-30k"
    if c < 80000:
        return "30-80k"
    if c < 150000:
        return "80-150k"
    if c < 250000:
        return "150-250k"
    return "250k+"


def analyze_cc(fpath):
    is_sub = "/subagents/" in fpath.replace("\\", "/")
    out = {
        "is_sub": is_sub,
        "bytes": os.path.getsize(fpath),
        "api_turns": 0,
        "tool_calls": 0,
        "tool_errs": 0,
        "bash_calls": 0,
        "edit_write_calls": 0,
        "taskstop_calls": 0,
        "tok_in": 0,
        "tok_out": 0,
        "tok_cr": 0,
        "tok_cc": 0,
        "tok_5m": 0,
        "tok_1h": 0,
        "interrupts": 0,
        "int_mid_tool": 0,
        "int_bash": 0,
        "int_bash_mutating": 0,
        "int_cascades": 0,
        "compactions": 0,
        "cmp_dur_ms": 0,
        "cmp_pre_sum": 0,
        "cmp_post_sum": 0,
        "pre_cmp_tools": 0,
        "pre_cmp_errs": 0,
        "post_cmp_tools": 0,
        "post_cmp_errs": 0,
        "reads_total": 0,
        "reads_same_file": 0,
        "reads_exact_span": 0,
        "pre_cmp_reads": 0,
        "pre_cmp_exact": 0,
        "post_cmp_1_5_reads": 0,
        "post_cmp_1_5_exact": 0,
        "post_cmp_6_15_reads": 0,
        "post_cmp_6_15_exact": 0,
        "large_results_10k": 0,
        "turns_after_large": 0,
        "errs_after_large": 0,
        "toolsearch_busts": 0,
        "toolsearch_bust_tokens": 0,
        "toolsearch_bust_max": 0,
        "had_edit_or_write": False,
        "gap": defaultdict(lambda: [0, 0, 0, 0, 0]),
        "ctx": defaultdict(lambda: [0, 0, 0, 0]),  # turns, tools, errs, ints
    }

    seen_req = set()
    prev_ts = None
    prev_ctx = 0
    turns_since_cmp = None
    turns_since_large = 999
    last_was_ts = False
    last_tool_name = None
    last_bash_cmd = ""
    recent_outcomes = []
    ev = 0
    int_evs = []
    seen_files = set()
    seen_spans = Counter()

    try:
        with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
            for line in f:
                if (
                    '"type":"api-request-blob"' in line
                    or '"type":"data-flow-records"' in line
                    or '"type":"api-request"' in line
                    or len(line) > 5_000_000
                ):
                    continue
                try:
                    o = json.loads(line)
                except Exception:
                    continue

                t = o.get("type")
                st = o.get("subtype")
                ts = parse_ts(o.get("timestamp"))

                if t == "system" and st == "compact_boundary":
                    out["compactions"] += 1
                    cm = o.get("compactMetadata") or {}
                    out["cmp_dur_ms"] += cm.get("durationMs") or 0
                    out["cmp_pre_sum"] += cm.get("preTokens") or 0
                    out["cmp_post_sum"] += cm.get("postTokens") or 0
                    for e in recent_outcomes[-5:]:
                        out["pre_cmp_tools"] += 1
                        if e:
                            out["pre_cmp_errs"] += 1
                    turns_since_cmp = 0
                    continue

                if t == "assistant":
                    msg = o.get("message") or {}
                    req_id = o.get("requestId") or msg.get("id")
                    usage = msg.get("usage")
                    is_new = False
                    if usage and req_id and req_id not in seen_req:
                        seen_req.add(req_id)
                        is_new = True
                    elif usage and not req_id:
                        is_new = True

                    if is_new:
                        out["api_turns"] += 1
                        ev += 1
                        if turns_since_cmp is not None:
                            turns_since_cmp += 1
                        turns_since_large += 1

                        u_in = usage.get("input_tokens") or 0
                        u_out = usage.get("output_tokens") or 0
                        u_cr = usage.get("cache_read_input_tokens") or 0
                        u_cc = usage.get("cache_creation_input_tokens") or 0
                        cc_det = usage.get("cache_creation") or {}
                        out["tok_in"] += u_in
                        out["tok_out"] += u_out
                        out["tok_cr"] += u_cr
                        out["tok_cc"] += u_cc
                        out["tok_5m"] += cc_det.get("ephemeral_5m_input_tokens") or 0
                        out["tok_1h"] += cc_det.get("ephemeral_1h_input_tokens") or 0

                        ctx = u_in + u_cr + u_cc
                        out["ctx"][ctx_bucket(ctx)][0] += 1

                        near_cmp = turns_since_cmp is not None and turns_since_cmp <= 2
                        if prev_ts is not None and ts is not None and ts >= prev_ts:
                            dt = ts - prev_ts
                            if dt < 86400 * 7:
                                gb = gap_bucket(dt)
                                b = out["gap"][gb]
                                b[0] += 1
                                b[1] += u_cc
                                b[2] += u_cr
                                b[3] += ctx
                                if ctx > 20000 and u_cc > u_cr:
                                    b[4] += 1
                                if (
                                    last_was_ts
                                    and not near_cmp
                                    and dt < 180
                                    and prev_ctx > 30000
                                    and u_cc > 25000
                                    and u_cc > u_cr
                                ):
                                    out["toolsearch_busts"] += 1
                                    out["toolsearch_bust_tokens"] += u_cc
                                    if u_cc > out["toolsearch_bust_max"]:
                                        out["toolsearch_bust_max"] = u_cc
                        if ts is not None:
                            prev_ts = ts
                        prev_ctx = ctx
                        last_was_ts = False

                    content = msg.get("content")
                    if isinstance(content, list):
                        for blk in content:
                            if not isinstance(blk, dict) or blk.get("type") != "tool_use":
                                continue
                            tname = blk.get("name") or ""
                            inp = blk.get("input") or {}
                            out["tool_calls"] += 1
                            out["ctx"][ctx_bucket(prev_ctx)][1] += 1
                            last_tool_name = tname
                            if tname == "ToolSearch":
                                last_was_ts = True
                            elif tname == "Bash":
                                out["bash_calls"] += 1
                                last_bash_cmd = str(inp.get("command") or "")
                            elif tname in ("Edit", "MultiEdit", "Write"):
                                out["edit_write_calls"] += 1
                                out["had_edit_or_write"] = True
                            elif tname == "TaskStop":
                                out["taskstop_calls"] += 1
                            elif tname == "Read":
                                fp = inp.get("file_path") or inp.get("path")
                                if fp:
                                    fh = hash(fp)
                                    span = (fh, inp.get("offset"), inp.get("limit"))
                                    out["reads_total"] += 1
                                    if fh in seen_files:
                                        out["reads_same_file"] += 1
                                    is_exact = seen_spans[span] > 0
                                    if is_exact:
                                        out["reads_exact_span"] += 1
                                    if turns_since_cmp is None:
                                        out["pre_cmp_reads"] += 1
                                        if is_exact:
                                            out["pre_cmp_exact"] += 1
                                    elif turns_since_cmp <= 5:
                                        out["post_cmp_1_5_reads"] += 1
                                        if is_exact:
                                            out["post_cmp_1_5_exact"] += 1
                                    elif turns_since_cmp <= 15:
                                        out["post_cmp_6_15_reads"] += 1
                                        if is_exact:
                                            out["post_cmp_6_15_exact"] += 1
                                    seen_files.add(fh)
                                    seen_spans[span] += 1

                elif t == "user":
                    if o.get("isCompactSummary") or o.get("isMeta"):
                        continue
                    msg = o.get("message") or {}
                    content = msg.get("content")
                    hit_int = False
                    has_tr = False

                    if isinstance(content, str):
                        if any(m in content for m in INTERRUPT_MARKERS):
                            hit_int = True
                    elif isinstance(content, list):
                        for blk in content:
                            if not isinstance(blk, dict):
                                continue
                            bt = blk.get("type")
                            if bt == "text":
                                if any(m in (blk.get("text") or "") for m in INTERRUPT_MARKERS):
                                    hit_int = True
                            elif bt == "tool_result":
                                has_tr = True
                                raw = blk.get("content")
                                cs = (
                                    " ".join(str(x.get("text", "")) for x in raw if isinstance(x, dict))
                                    if isinstance(raw, list)
                                    else str(raw or "")
                                )
                                if any(m in cs for m in INTERRUPT_MARKERS):
                                    hit_int = True
                                else:
                                    is_err = bool(blk.get("is_error"))
                                    if is_err:
                                        out["tool_errs"] += 1
                                        out["ctx"][ctx_bucket(prev_ctx)][2] += 1
                                    if turns_since_large == 1:
                                        out["turns_after_large"] += 1
                                        if is_err:
                                            out["errs_after_large"] += 1
                                    if len(cs) >= 10000 or "<persisted-output>" in cs or "output truncated" in cs.lower()[:200]:
                                        out["large_results_10k"] += 1
                                        turns_since_large = 0
                                    recent_outcomes.append(is_err)
                                    if len(recent_outcomes) > 20:
                                        recent_outcomes.pop(0)
                                    if turns_since_cmp is not None and turns_since_cmp <= 5:
                                        out["post_cmp_tools"] += 1
                                        if is_err:
                                            out["post_cmp_errs"] += 1

                    if hit_int:
                        out["interrupts"] += 1
                        out["ctx"][ctx_bucket(prev_ctx)][3] += 1
                        if has_tr:
                            out["int_mid_tool"] += 1
                            if last_tool_name == "Bash":
                                out["int_bash"] += 1
                                if any(h in last_bash_cmd for h in MUTATE_HINTS):
                                    out["int_bash_mutating"] += 1
                        if int_evs and (ev - int_evs[-1]) <= 3:
                            out["int_cascades"] += 1
                        int_evs.append(ev)
    except Exception:
        pass

    out["gap"] = dict(out["gap"])
    out["ctx"] = dict(out["ctx"])
    return out


def analyze_codex(fpath):
    out = {
        "bytes": os.path.getsize(fpath),
        "tasks_started": 0,
        "tasks_complete": 0,
        "turns_aborted": 0,
        "abort_cascades": 0,
        "abort_kills": 0,
        "compacted": 0,
        "tool_calls": 0,
    }
    task_idx = 0
    aborts = []
    try:
        with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
            for line in f:
                try:
                    o = json.loads(line)
                except Exception:
                    continue
                t = o.get("type")
                p = o.get("payload") or {}
                if t == "compacted":
                    out["compacted"] += 1
                elif t == "event_msg" and isinstance(p, dict):
                    pt = p.get("type")
                    if pt == "task_started":
                        out["tasks_started"] += 1
                        task_idx += 1
                    elif pt == "task_complete":
                        out["tasks_complete"] += 1
                    elif pt == "turn_aborted":
                        out["turns_aborted"] += 1
                        if aborts and (task_idx - aborts[-1]) <= 3:
                            out["abort_cascades"] += 1
                        aborts.append(task_idx)
                elif t == "response_item" and isinstance(p, dict):
                    if p.get("type") in ("custom_tool_call", "function_call"):
                        out["tool_calls"] += 1
        for idx in aborts:
            if (task_idx - idx) <= 2:
                out["abort_kills"] += 1
    except Exception:
        pass
    return out


def fmt_tok(n):
    if n >= 1e9:
        return f"{n/1e9:.2f}B"
    if n >= 1e6:
        return f"{n/1e6:.1f}M"
    if n >= 1e3:
        return f"{n/1e3:.1f}K"
    return str(int(n))


def pct(a, b):
    return (100.0 * a / b) if b else 0.0


def main():
    ap = argparse.ArgumentParser(description="Offline audit of local Claude Code & Codex logs.")
    ap.add_argument("--claude-dir", default=os.path.expanduser("~/.claude/projects"))
    ap.add_argument("--codex-dir", default=os.path.expanduser("~/.codex/sessions"))
    ap.add_argument("--share", action="store_true", help="Print compact shareable summary")
    ap.add_argument("--json", action="store_true", help="Print JSON output")
    ap.add_argument("--no-color", action="store_true", help="Disable ANSI colors")
    args = ap.parse_args()

    use_color = sys.stdout.isatty() and not args.no_color and not os.environ.get("NO_COLOR")
    B = "\033[1m" if use_color else ""
    D = "\033[2m" if use_color else ""
    G = "\033[32m" if use_color else ""
    R = "\033[31m" if use_color else ""
    Y = "\033[33m" if use_color else ""
    C = "\033[36m" if use_color else ""
    X = "\033[0m" if use_color else ""

    cc_files = glob.glob(os.path.join(args.claude_dir, "**", "*.jsonl"), recursive=True) if os.path.isdir(args.claude_dir) else []
    cx_files = glob.glob(os.path.join(args.codex_dir, "**", "*.jsonl"), recursive=True) if os.path.isdir(args.codex_dir) else []

    if not cc_files and not cx_files:
        print("No Claude Code (~/.claude/projects) or Codex (~/.codex/sessions) JSONL logs found.")
        sys.exit(0)

    if not args.json:
        sys.stderr.write(f"{D}Scanning {len(cc_files):,} Claude Code + {len(cx_files):,} Codex logs offline...{X}\n")

    workers = min(8, os.cpu_count() or 4)
    with ProcessPoolExecutor(max_workers=workers) as ex:
        cc_res = list(ex.map(analyze_cc, cc_files)) if cc_files else []
        cx_res = list(ex.map(analyze_codex, cx_files)) if cx_files else []

    cc_main = [r for r in cc_res if not r["is_sub"]]
    cc_sub = [r for r in cc_res if r["is_sub"]]

    def agg_cc(rows):
        g = defaultdict(lambda: [0, 0, 0, 0, 0])
        cx = defaultdict(lambda: [0, 0, 0, 0])
        for r in rows:
            for k, v in r["gap"].items():
                for i in range(5):
                    g[k][i] += v[i]
            for k, v in r["ctx"].items():
                for i in range(4):
                    cx[k][i] += v[i]
        return {
            "sessions": len(rows),
            "gb": sum(r["bytes"] for r in rows) / 1e9,
            "turns": sum(r["api_turns"] for r in rows),
            "tools": sum(r["tool_calls"] for r in rows),
            "errs": sum(r["tool_errs"] for r in rows),
            "bash": sum(r["bash_calls"] for r in rows),
            "edit_write": sum(r["edit_write_calls"] for r in rows),
            "taskstop": sum(r["taskstop_calls"] for r in rows),
            "tok_in": sum(r["tok_in"] for r in rows),
            "tok_out": sum(r["tok_out"] for r in rows),
            "tok_cr": sum(r["tok_cr"] for r in rows),
            "tok_cc": sum(r["tok_cc"] for r in rows),
            "tok_5m": sum(r["tok_5m"] for r in rows),
            "tok_1h": sum(r["tok_1h"] for r in rows),
            "interrupts": sum(r["interrupts"] for r in rows),
            "sessions_w_int": sum(1 for r in rows if r["interrupts"] > 0),
            "int_mid_tool": sum(r["int_mid_tool"] for r in rows),
            "int_bash": sum(r["int_bash"] for r in rows),
            "int_bash_mutating": sum(r["int_bash_mutating"] for r in rows),
            "int_cascades": sum(r["int_cascades"] for r in rows),
            "compactions": sum(r["compactions"] for r in rows),
            "cmp_dur_min": sum(r["cmp_dur_ms"] for r in rows) / 60000.0,
            "cmp_pre_sum": sum(r["cmp_pre_sum"] for r in rows),
            "cmp_post_sum": sum(r["cmp_post_sum"] for r in rows),
            "pre_cmp_tools": sum(r["pre_cmp_tools"] for r in rows),
            "pre_cmp_errs": sum(r["pre_cmp_errs"] for r in rows),
            "post_cmp_tools": sum(r["post_cmp_tools"] for r in rows),
            "post_cmp_errs": sum(r["post_cmp_errs"] for r in rows),
            "reads_total": sum(r["reads_total"] for r in rows),
            "reads_same_file": sum(r["reads_same_file"] for r in rows),
            "reads_exact_span": sum(r["reads_exact_span"] for r in rows),
            "pre_cmp_reads": sum(r["pre_cmp_reads"] for r in rows),
            "pre_cmp_exact": sum(r["pre_cmp_exact"] for r in rows),
            "post_cmp_1_5_reads": sum(r["post_cmp_1_5_reads"] for r in rows),
            "post_cmp_1_5_exact": sum(r["post_cmp_1_5_exact"] for r in rows),
            "post_cmp_6_15_reads": sum(r["post_cmp_6_15_reads"] for r in rows),
            "post_cmp_6_15_exact": sum(r["post_cmp_6_15_exact"] for r in rows),
            "large_results_10k": sum(r["large_results_10k"] for r in rows),
            "turns_after_large": sum(r["turns_after_large"] for r in rows),
            "errs_after_large": sum(r["errs_after_large"] for r in rows),
            "toolsearch_busts": sum(r["toolsearch_busts"] for r in rows),
            "toolsearch_bust_tokens": sum(r["toolsearch_bust_tokens"] for r in rows),
            "toolsearch_bust_max": max((r["toolsearch_bust_max"] for r in rows), default=0),
            "zero_edit_sessions": sum(1 for r in rows if not r["had_edit_or_write"]),
            "gap": dict(g),
            "ctx": dict(cx),
        }

    all_cc = agg_cc(cc_res)
    m_cc = agg_cc(cc_main)
    s_cc = agg_cc(cc_sub)

    cx_agg = {
        "sessions": len(cx_res),
        "gb": sum(r["bytes"] for r in cx_res) / 1e9,
        "tasks_started": sum(r["tasks_started"] for r in cx_res),
        "tasks_complete": sum(r["tasks_complete"] for r in cx_res),
        "turns_aborted": sum(r["turns_aborted"] for r in cx_res),
        "abort_cascades": sum(r["abort_cascades"] for r in cx_res),
        "abort_kills": sum(r["abort_kills"] for r in cx_res),
        "compacted": sum(r["compacted"] for r in cx_res),
        "tool_calls": sum(r["tool_calls"] for r in cx_res),
    }

    if args.json:
        print(json.dumps({"claude_all": all_cc, "claude_main": m_cc, "claude_subagents": s_cc, "codex": cx_agg}, indent=2))
        return

    ratio = all_cc["tok_cr"] / max(1, all_cc["tok_out"])
    sub_cc_share = pct(s_cc["tok_cc"], all_cc["tok_cc"])
    sub_5m_pct = pct(s_cc["tok_5m"], s_cc["tok_5m"] + s_cc["tok_1h"])
    main_1h_pct = pct(m_cc["tok_1h"], m_cc["tok_5m"] + m_cc["tok_1h"])
    sub_2_5 = s_cc["gap"].get("2m-5m", [0]*5)
    sub_5_15 = s_cc["gap"].get("5m-15m", [0]*5)
    sub_hit_before = pct(sub_2_5[2], sub_2_5[1] + sub_2_5[2])
    sub_hit_after = pct(sub_5_15[2], sub_5_15[1] + sub_5_15[2])
    sub_avg_rewrite = (sub_5_15[1] / sub_5_15[0]) if sub_5_15[0] else 0

    if args.share:
        print("agent-xray scorecard (offline audit · nikshepsvn.com/writing/backwards-physics/)")
        if cc_res:
            print(f"- Corpus: {m_cc['sessions']} Claude main + {s_cc['sessions']} subagents ({all_cc['gb']:.2f} GB, {fmt_tok(all_cc['tok_cr']+all_cc['tok_cc']+all_cc['tok_in']+all_cc['tok_out'])} tokens)")
            print(f"- Prefix ratio: {ratio:.0f}:1 cache-read to output ({fmt_tok(all_cc['tok_cr'])} read vs {fmt_tok(all_cc['tok_out'])} out)")
            if s_cc["sessions"]:
                print(f"- Subagent 5m TTL cliff: {sub_cc_share:.1f}% of all cache writes; hit rate {sub_hit_before:.1f}% (2-5m) -> {sub_hit_after:.1f}% (5-15m)")
            if m_cc["toolsearch_busts"]:
                print(f"- ToolSearch mid-turn evictions: {m_cc['toolsearch_busts']}x (max single-turn cold rewrite: {m_cc['toolsearch_bust_max']:,} tok)")
            print(f"- Interrupts: {m_cc['interrupts']} ({pct(m_cc['int_bash'], m_cc['int_mid_tool']):.0f}% mid-tool on Bash, {pct(m_cc['int_cascades'], m_cc['interrupts']):.1f}% cascades)")
            print(f"- Compactions: {m_cc['compactions']} ({m_cc['cmp_dur_min']/60:.1f}h wait, err {pct(m_cc['pre_cmp_errs'], m_cc['pre_cmp_tools']):.2f}% -> {pct(m_cc['post_cmp_errs'], m_cc['post_cmp_tools']):.2f}%, exact re-reads {pct(m_cc['pre_cmp_exact'], m_cc['pre_cmp_reads']):.1f}% -> {pct(m_cc['post_cmp_6_15_exact'], m_cc['post_cmp_6_15_reads']):.1f}%)")
        if cx_res:
            print(f"- Codex: {cx_agg['turns_aborted']}/{cx_agg['tasks_started']} tasks aborted ({pct(cx_agg['turns_aborted'], cx_agg['tasks_started']):.1f}%), {pct(cx_agg['abort_kills'], cx_agg['turns_aborted']):.1f}% killed session")
        return

    print(f"\n{B}AGENT X-RAY{X}  {D}offline harness audit · zero prompt text read{X}")
    print(f"{D}{'─' * 66}{X}")
    tot_gb = all_cc["gb"] + cx_agg["gb"]
    print(f"Scanned {B}{tot_gb:.2f} GB{X}: {m_cc['sessions']:,} Claude main, {s_cc['sessions']:,} subagents, {cx_agg['sessions']:,} Codex sessions")

    if cc_res:
        print(f"\n{B}1. PREFIX PHYSICS{X}")
        print(f"   Cache reads / output : {B}{ratio:.0f} : 1{X}  ({fmt_tok(all_cc['tok_cr'])} read vs {fmt_tok(all_cc['tok_out'])} written)")
        print(f"   Cache writes total   : {B}{fmt_tok(all_cc['tok_cc'])}{X}  (subagents ate {R if sub_cc_share > 50 else ''}{sub_cc_share:.1f}%{X})")

        if s_cc["sessions"]:
            print(f"\n{B}2. THE TWO-SPEED CACHE CLIFF{X}")
            print(f"   Main sessions TTL    : {G}{main_1h_pct:.1f}% on 1h{X}  ({m_cc['sessions']} sessions)")
            print(f"   Subagents TTL        : {R if sub_5m_pct > 50 else G}{sub_5m_pct:.1f}% on 5m{X}  ({s_cc['sessions']:,} sessions · {s_cc['sessions']/max(1,m_cc['sessions']):.1f}/main)")
            if sub_5_15[0]:
                print(f"   Subagent hit @ 2-5m  : {G}{sub_hit_before:5.1f}%{X}  ({sub_2_5[0]:,} turns)")
                print(f"   Subagent hit @ 5-15m : {R}{sub_hit_after:5.1f}%{X}  ({sub_5_15[0]:,} turns · {int(sub_avg_rewrite):,} avg tok rewritten)")
            print(f"   Zero-edit subagents  : {s_cc['zero_edit_sessions']:,}/{s_cc['sessions']:,} ({pct(s_cc['zero_edit_sessions'], s_cc['sessions']):.1f}%) · TaskStop kills: {m_cc['taskstop']:,}")

        if m_cc["toolsearch_busts"]:
            avg_tb = m_cc["toolsearch_bust_tokens"] / m_cc["toolsearch_busts"]
            print(f"\n{B}3. TOOLSEARCH MID-SESSION CACHE EVICTIONS{X}  {D}(excl. compactions, gap < 3m){X}")
            print(f"   Full cache busts     : {Y}{m_cc['toolsearch_busts']}{X} turns · avg {int(avg_tb):,} tok rewritten · peak {R}{m_cc['toolsearch_bust_max']:,}{X} tok")

        print(f"\n{B}4. SELECTIVE AMNESIA (Esc INTERRUPTS){X}")
        print(f"   Claude main          : {B}{m_cc['interrupts']}{X} interrupts across {m_cc['sessions_w_int']}/{m_cc['sessions']} sessions ({pct(m_cc['sessions_w_int'], m_cc['sessions']):.1f}%)")
        print(f"   Mid-tool on Bash     : {Y}{m_cc['int_bash']}/{m_cc['int_mid_tool']}{X} ({pct(m_cc['int_bash'], m_cc['int_mid_tool']):.1f}%) · mutating: {m_cc['int_bash_mutating']}/{m_cc['int_bash']} ({pct(m_cc['int_bash_mutating'], m_cc['int_bash']):.1f}%)")
        print(f"   Interrupt cascades   : {m_cc['int_cascades']}/{m_cc['interrupts']} ({pct(m_cc['int_cascades'], m_cc['interrupts']):.1f}%) triggered another Esc within 3 turns")

        if m_cc["compactions"]:
            drop_pct = 100.0 * (1.0 - m_cc["cmp_post_sum"] / max(1, m_cc["cmp_pre_sum"]))
            print(f"\n{B}5. COMPACTION TAX{X}")
            print(f"   Compactions & wait   : {B}{m_cc['compactions']}{X} runs · {Y}{m_cc['cmp_dur_min']/60:.1f} hours{X} waiting ({m_cc['cmp_dur_min']*60/m_cc['compactions']:.1f}s avg, -{drop_pct:.1f}% ctx)")
            print(f"   Tool err before/after: {pct(m_cc['pre_cmp_errs'], m_cc['pre_cmp_tools']):.2f}% -> {pct(m_cc['post_cmp_errs'], m_cc['post_cmp_tools']):.2f}%")
            print(f"   Exact-span re-reads  : {pct(m_cc['pre_cmp_exact'], m_cc['pre_cmp_reads']):.1f}% pre-compact -> {Y}{pct(m_cc['post_cmp_6_15_exact'], m_cc['post_cmp_6_15_reads']):.1f}%{X} post-compact (turns 6-15)")

        base_err = pct(m_cc["errs"], m_cc["tools"])
        trunc_err = pct(m_cc["errs_after_large"], m_cc["turns_after_large"])
        print(f"\n{B}6. TRUNCATION & RE-READS{X}")
        print(f"   After >=10K/truncated: {Y}{trunc_err:.2f}%{X} next-turn err vs {base_err:.2f}% baseline ({m_cc['large_results_10k']:,} large outputs)")
        print(f"   Same-file re-reads   : {pct(m_cc['reads_same_file'], m_cc['reads_total']):.1f}% ({m_cc['reads_same_file']:,}/{m_cc['reads_total']:,}) · exact same span: {pct(m_cc['reads_exact_span'], m_cc['reads_total']):.1f}%")

    if cx_res and cx_agg["tasks_started"]:
        print(f"\n{B}CODEX INTERRUPT MORTALITY{X}")
        print(f"   Tasks aborted        : {Y}{cx_agg['turns_aborted']}/{cx_agg['tasks_started']}{X} ({pct(cx_agg['turns_aborted'], cx_agg['tasks_started']):.1f}%) · compactions: {cx_agg['compacted']}")
        print(f"   Cascades / session end: {pct(cx_agg['abort_cascades'], cx_agg['turns_aborted']):.1f}% cascaded · {R}{pct(cx_agg['abort_kills'], cx_agg['turns_aborted']):.1f}%{X} ended session within 2 tasks")

    fixes = []
    if s_cc["sessions"] and sub_5m_pct > 50 and sub_5_15[0] > 0:
        fixes.append('Add "subagentPromptCacheTtl": "1h" to ~/.claude/settings.json (kills the 5m subagent cliff).')
    if m_cc["int_bash"] > 0:
        fixes.append("After any mid-Bash Esc, require git status before the next edit (/rewind misses shell mutations).")
    if m_cc["large_results_10k"] > 20:
        fixes.append("Tell the agent in CLAUDE.md to redirect verbose test/build logs to a file (> /tmp/out.log) and grep.")
    if m_cc["compactions"] > 10:
        fixes.append("Start a fresh session at task boundaries instead of riding auto-compaction.")

    if fixes:
        print(f"\n{B}RECOMMENDED FIXES FOR YOUR MACHINE{X}")
        for f in fixes:
            print(f"   {C}->{X} {f}")

    print(f"\n{D}Run with --share for a copyable summary · Full writeup: https://nikshepsvn.com/writing/backwards-physics/{X}\n")


if __name__ == "__main__":
    main()
