#!/usr/bin/env python3
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "Source"
RESERVED = ROOT / "Reserved"
FILES = sorted(p.name for p in SOURCE.glob("*.user.js"))
PATTERN = re.compile(r"/\*\s*@BroTech-Reserved\s+([A-Za-z0-9_.-]+)\s*\*/")
GLOBAL_DESTR = re.compile(r"(?m)^([ \t]*const \{)([^}\r\n]+)(\} = globalThis)(,\s*undefined\s*=\s*void 0)?(;[ \t]*\r?)$")
# Strip // and /* */ comments while preserving string/template literals verbatim so comment prose doesn't keep unused globals.
JS_TOKEN = re.compile(
    r"""(?xs)
    (?P<str>'(?:\\.|[^'\\\r\n])*'|"(?:\\.|[^"\\\r\n])*"|`(?:\\.|[^`\\])*`)
    | (?P<cmt>//[^\r\n]*|/\*.*?\*/)
    | (?P<re>(?<=[(,=:?!&|;{\[])\s*/(?:\\.|[^/\\\r\n])+/[a-z]*)
    """
)

def split_header(data: bytes):
    # Preserve the root script's metadata literally, normalized to LF.
    m = re.search(rb"(?m)^// ==/UserScript==[ \t]*\r?$", data)
    if not m:
        raise RuntimeError("UserScript metadata terminator not found")
    end = m.end()
    if data[end:end + 2] == b"\r\n":
        end += 2
    elif data[end:end + 1] == b"\n":
        end += 1
    return data[:end], data[end:]

def expand(text: str, stack=()):
    def repl(m):
        name = m.group(1)
        if name in stack:
            raise RuntimeError("Reserved fragment cycle: " + " -> ".join(stack + (name,)))
        path = RESERVED / name
        if not path.is_file():
            raise RuntimeError(f"Reserved fragment not found: {name}")
        return expand(path.read_text(encoding="utf-8"), stack + (name,)).rstrip("\n")
    while PATTERN.search(text):
        text = PATTERN.sub(repl, text)
    return text

def strip_comments(code: str) -> str:
    def keep(m):
        tok = m.group("str")
        if tok is not None and tok.startswith("`"):
            return tok
        return " "
    return JS_TOKEN.sub(keep, code)

def prune_global_destructuring(body: str) -> str:
    m = GLOBAL_DESTR.search(body)
    if not m:
        return body
    code_rest = strip_comments(body[m.end():])
    names = [n.strip() for n in m.group(2).split(",") if n.strip()]
    kept = [n for n in names if re.search(rf"(?<![.\w$]){re.escape(n)}(?![\w$])", code_rest)]
    if not kept:
        return body
    undef_part = m.group(4) or ""
    if undef_part and not re.search(r"(?<![.\w$])undefined(?![\w$])", code_rest):
        undef_part = ""
    new_line = f"{m.group(1)} {', '.join(kept)} {m.group(3)}{undef_part}{m.group(5)}"
    return body[:m.start()] + new_line + body[m.end():]

for name in FILES:
    root_path = ROOT / name
    source_path = SOURCE / name
    root_text = root_path.read_bytes()
    source_text = source_path.read_bytes()
    root_header, _ = split_header(root_text)
    _, source_body = split_header(source_text)
    root_header = root_header.replace(b"\r\n", b"\n")
    source_body = source_body.replace(b"\r\n", b"\n")
    expanded = prune_global_destructuring(expand(source_body.decode("utf-8")))
    worked = root_header + expanded.encode("utf-8")
    if worked != root_text:
        root_path.write_bytes(worked)
        print(f"built: {name}")
    else:
        print(f"unchanged: {name}")