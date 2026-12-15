#!/usr/bin/env python3
"""Build a walkthrough's one-file copy: the page the site's Interactive demo
button and the kit email open from OneDrive (links.json > <slug> >
interactiveDemoArtifact).

    python3 -I tools/bundle-walkthrough.py site/demo/<slug> <out.html> [--strip] [name=path ...]

The copy is the walkthrough's index.html with its stylesheet and every
<script src> inlined, '</script' inside a script written '<\\/script'.
--strip drops each inlined file's trailing newline: Account insights' copy was
first made that way and is rebuilt in that style.
A name=path pair replaces one of the folder's files with another file, for
rebuilding a copy from an older version of a file to check that the recipe
reproduces the live copy byte for byte before writing over it.

Write the result over the OneDrive file in place (cp onto it), never as a new
file: the item, and so its share link, stays the same (PROVENANCE 79, 80).
"""
import re
import sys
from pathlib import Path

args = [a for a in sys.argv[1:] if a != "--strip"]
strip = "--strip" in sys.argv[1:]
if len(args) < 2:
    sys.exit(__doc__)
src, out = Path(args[0]), Path(args[1])
override = dict(a.split("=", 1) for a in args[2:])


def read(name):
    p = Path(override[name]) if name in override else src / name
    text = p.read_text(encoding="utf-8")
    return text.rstrip("\n") if strip else text


html = (src / "index.html").read_text(encoding="utf-8")
html, n_css = re.subn(r'<link rel="stylesheet" href="([^"]+)">',
                      lambda m: "<style>\n" + read(m.group(1)) + "\n</style>", html)
html, n_js = re.subn(r'<script src="([^"]+)"></script>',
                     lambda m: "<script>\n" + read(m.group(1)).replace("</script", "<\\/script") + "\n</script>", html)
out.write_text(html, encoding="utf-8")
print("inlined %d stylesheet(s), %d script(s) -> %s (%d bytes)" % (n_css, n_js, out, out.stat().st_size))
