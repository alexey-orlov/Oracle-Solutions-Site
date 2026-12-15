#!/usr/bin/env python3
"""Build the camera photos for Vehicle exception review's walkthrough.

    python3 -I tools/vehicle-photos/build.py --src <folder of console photos> [--preview <folder>]

The source folder holds the operator console's brand-free event photos under
the console's own names (entrance-arrival.jpg, pump-fuelling.jpg, ...), cleared
for this use by the product's lead, Dmytro Dudchenko (2026-12-14). They sit in
the pack's work folder on Alex's Mac,
~/oracle-packs/vehicle-exception-review/.scratch/sources/console-photos/, and
never in this repo: they still carry the original plates and faces. Each
photo named in spec.json is cleaned (plates blanked, diesel label and island
numbers replaced, the yellow give-way sign made white, faces blurred), turned
into the variants the spec lists (the car repainted blue, white, green or red;
"night", an infrared-style monochrome; "as", the car as photographed) and
written into site/demo/vehicle-exception-review/photos.js as WebP data URLs,
with each scene's plate and car box scaled to the frames' 640x360.
--preview also writes every variant as a JPEG to look at.

Needs ImageMagick 7 (magick) with WebP. Standard library only.
"""
import argparse, base64, json, os, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT_JS = os.path.join(ROOT, "site", "demo", "vehicle-exception-review", "photos.js")
MAGICK = shutil.which("magick") or "/opt/homebrew/bin/magick"
FONT = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
SRC_W, SRC_H = 1440, 810
FRAME_W = 640.0


def run(args):
    r = subprocess.run([MAGICK] + [str(a) for a in args], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit("magick failed: %s\n%s" % (" ".join(str(a) for a in args[:6]), r.stderr.strip()))


def masked(dst, src, mask, out):
    """dst with src laid over it where mask is white (mask = a greyscale picture)."""
    run([dst, "(", src, mask, "-alpha", "off", "-compose", "copy-opacity", "-composite", ")",
         "-compose", "over", "-composite", out])


def pts(poly):
    return " ".join("%g,%g" % (x, y) for x, y in poly)


def clean(src, dst, p, work):
    """Blank the plate, replace labels and numbers, recolour signs, blur faces."""
    args = [src]
    for e in p.get("erase", []):
        x, y, w, h = e["rect"]
        args += ["(", "+clone", "-crop", "%dx%d+%d+%d" % (w, h, x, y + e["from_dy"]), "+repage", ")",
                 "-geometry", "+%d+%d" % (x, y), "-compose", "over", "-composite"]
    for r in p.get("recolour", []):
        x, y, w, h = r["region"]
        args += ["-region", "%dx%d+%d+%d" % (w, h, x, y), "-fuzz", "%d%%" % r["fuzz"],
                 "-fill", r["to"], "-opaque", r["from"], "+region"]
    for lab in p.get("labels", []):
        if "rect" in lab:
            x0, y0, x1, y1 = lab["rect"]
            args += ["-fill", lab["fill"], "-stroke", "none", "-draw", "rectangle %g,%g %g,%g" % (x0, y0, x1, y1)]
        else:
            args += ["-fill", lab["fill"], "-stroke", "none", "-draw", "polygon " + pts(lab["poly"])]
        # the glyph's centre sits on "at": a bold D is about 0.72 of the size wide and tall
        ax, ay, s = lab["at"][0], lab["at"][1], lab["size"]
        args += ["-font", FONT, "-pointsize", s, "-fill", lab["ink"], "+gravity",
                 "-draw", "translate %g,%g rotate %g text %g,%g '%s'" % (ax, ay, lab["angle"], -0.36 * s, 0.36 * s, lab["text"])]
    if p.get("plate"):
        q = p["plate"]
        cx = sum(x for x, _ in q) / 4.0
        cy = sum(y for _, y in q) / 4.0
        grown = [(cx + (x - cx) * 1.06, cy + (y - cy) * 1.25) for x, y in q]
        args += ["-fill", "#D3D6D9", "-stroke", "#3A3E44", "-strokewidth", "1", "-draw", "polygon " + pts(grown), "-stroke", "none"]
    args += [dst]
    run(args)
    faces = p.get("faces", [])
    if faces:
        mask = os.path.join(work, "faces.png")
        draw = " ".join("ellipse %g,%g %g,%g 0,360" % (cx, cy, rx, ry) for cx, cy, rx, ry in faces)
        run(["-size", "%dx%d" % (SRC_W, SRC_H), "xc:black", "-fill", "white", "-draw", draw, "-blur", "0x3", mask])
        blurred = os.path.join(work, "blurred.png")
        run([dst, "-blur", "0x7", blurred])
        masked(dst, blurred, mask, dst)


def car_mask(clean_png, p, work, name):
    """Car paint only: inside the car outline, not a person, window, grille, wheel or plate, not a coloured or bright part."""
    poly = os.path.join(work, name + "-poly.png")
    draw = ["-size", "%dx%d" % (SRC_W, SRC_H), "xc:black", "-fill", "white", "-draw", "polygon " + pts(p["car"])]
    cuts = p.get("people", []) + p.get("cutouts", []) + ([p["plate"]] if p.get("plate") else [])
    for cut in cuts:
        draw += ["-fill", "black", "-draw", "polygon " + pts(cut)]
    for cx, cy, rx, ry in p.get("wheels", []):
        draw += ["-fill", "black", "-draw", "ellipse %g,%g %g,%g 0,360" % (cx, cy, rx, ry)]
    run(draw + [poly])
    lowsat = os.path.join(work, name + "-lowsat.png")
    run([clean_png, "-colorspace", "HSL", "-channel", "G", "-separate", "+channel", "-level", "18%,30%", "-negate", lowsat])
    dim = os.path.join(work, name + "-dim.png")
    run([clean_png, "-colorspace", "HSL", "-channel", "B", "-separate", "+channel", "-level", "80%,90%", "-negate", dim])
    mask = os.path.join(work, name + "-mask.png")
    run([poly, lowsat, "-compose", "multiply", "-composite", dim, "-compose", "multiply", "-composite", "-blur", "0x1.1", mask])
    return mask


def variant(clean_png, out_png, p, v, paints, work, name):
    if v == "as":
        shutil.copy(clean_png, out_png)
    elif v == "night":
        run([clean_png, "-colorspace", "Gray", "-level", "6%,92%", "-gamma", "0.9",
             "(", "-size", "%dx%d" % (SRC_W, SRC_H), "radial-gradient:gray(100%)-gray(40%)", ")",
             "-compose", "multiply", "-composite", "-colorspace", "sRGB", out_png])
    else:
        mask = car_mask(clean_png, p, work, name)
        if v == "white":
            lifted = os.path.join(work, name + "-white.png")
            run([clean_png, "-modulate", "100,12", "-level", "0%,62%", "+level", "28%,100%", lifted])
            step = os.path.join(work, name + "-lum.png")
            run([clean_png, "-colorspace", "HSL", "-channel", "B", "-separate", "+channel", "-level", "22%,34%", step])
            mw = os.path.join(work, name + "-maskw.png")
            run([mask, step, "-compose", "multiply", "-composite", mw])
            masked(clean_png, lifted, mw, out_png)
        else:
            tinted = os.path.join(work, name + "-tint.png")
            run([clean_png, "(", "+clone", "-fill", paints[v]["colour"], "-colorize", "100", ")", "-compose", "colorize", "-composite",
                 "-modulate", "%d,100,100" % paints[v]["lum"], tinted])
            masked(clean_png, tinted, mask, out_png)


def geometry(p):
    k = FRAME_W / SRC_W
    g = {}
    if p.get("plate"):
        g["plate"] = [[round(x * k, 1), round(y * k, 1)] for x, y in p["plate"]]
    if p.get("car"):
        xs = [x for x, _ in p["car"]]
        ys = [y for _, y in p["car"]]
        g["box"] = [round(min(xs) * k - 4, 1), round(min(ys) * k - 4, 1), round(max(xs) * k + 4, 1), round(max(ys) * k + 3, 1)]
    return g


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--preview")
    ap.add_argument("--out", default=OUT_JS, help="where to write photos.js (default: the walkthrough's folder)")
    a = ap.parse_args()
    spec = json.load(open(os.path.join(HERE, "spec.json")))
    out = spec["out"]
    work = tempfile.mkdtemp(prefix="vphotos-")
    if a.preview:
        os.makedirs(a.preview, exist_ok=True)
    images, geo = {}, {}
    for base, p in spec["photos"].items():
        p = dict(spec["shared"].get(p.get("use"), {}), **p)
        src = os.path.join(a.src, p["src"])
        if not os.path.isfile(src):
            sys.exit("missing source photo: " + src)
        cleaned = os.path.join(work, base + "-clean.png")
        clean(src, cleaned, p, work)
        geo[base] = geometry(p)
        for v in p["variants"]:
            key = base + "-" + v
            full = os.path.join(work, key + ".png")
            variant(cleaned, full, p, v, spec["paints"], work, key)
            webp = os.path.join(work, key + ".webp")
            run([full, "-resize", "%dx%d!" % (out["width"], out["height"]), "-quality", out["quality"],
                 "-define", "webp:method=6", "-strip", webp])
            images[key] = base64.b64encode(open(webp, "rb").read()).decode("ascii")
            if a.preview:
                run([full, "-resize", "%dx%d!" % (out["width"], out["height"]), "-quality", "88", os.path.join(a.preview, key + ".jpg")])
            print("%-16s %6.1f KB" % (key, os.path.getsize(webp) / 1024.0))
    lines = [
        "/* Camera photos for Vehicle exception review's walkthrough: the operator",
        " * console's brand-free photos, cleaned (blank plates, no country markers,",
        " * faces blurred) and with the car repainted per case. Generated by",
        " * tools/vehicle-photos/build.py from tools/vehicle-photos/spec.json; do not",
        " * edit by hand. Each image is a CSS class (.ph-<scene>-<variant>) on the",
        " * frame's <svg>; GEO gives each scene's plate and car box in the frame's",
        " * 640x360. */",
        "(function () {",
        "  \"use strict\";",
        "  var IMG = {",
    ]
    keys = list(images)
    for i, k in enumerate(keys):
        lines.append("    \"%s\": \"data:image/webp;base64,%s\"%s" % (k, images[k], "," if i < len(keys) - 1 else ""))
    lines += [
        "  };",
        "  var GEO = " + json.dumps(geo, separators=(",", ":")) + ";",
        "  var css = \".ph{background:#0B1018 center/cover no-repeat}\";",
        "  for (var k in IMG) css += \".ph-\" + k + \"{background-image:url(\" + IMG[k] + \")}\";",
        "  var st = document.createElement(\"style\");",
        "  st.textContent = css;",
        "  (document.head || document.documentElement).appendChild(st);",
        "  window.VER_PHOTOS = { keys: Object.keys(IMG), geo: GEO };",
        "})();",
        "",
    ]
    open(a.out, "w").write("\n".join(lines))
    print("wrote %s (%.0f KB)" % (a.out, os.path.getsize(a.out) / 1024.0))
    shutil.rmtree(work)


if __name__ == "__main__":
    main()
