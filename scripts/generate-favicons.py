import os
import subprocess
import tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SVG_PATH = ROOT / "assets" / "favicon.svg"

CHROME_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]

chrome_exe = next((p for p in CHROME_PATHS if os.path.exists(p)), None)
if not chrome_exe:
    raise RuntimeError("Neither Chrome nor Edge found for headless rendering.")

svg_markup = SVG_PATH.read_text(encoding="utf-8")

html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  html, body {{
    width: 512px;
    height: 512px;
    overflow: hidden;
    background: transparent;
  }}
  svg {{
    display: block;
    width: 512px;
    height: 512px;
  }}
</style>
</head>
<body>
{svg_markup}
</body>
</html>
"""

with tempfile.TemporaryDirectory() as tmpdir:
    html_path = Path(tmpdir) / "favicon.html"
    raw_png = Path(tmpdir) / "favicon_512.png"
    html_path.write_text(html, encoding="utf-8")

    cmd = [
        chrome_exe,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        "--window-size=512,512",
        "--force-device-scale-factor=1",
        f"--screenshot={raw_png}",
        html_path.resolve().as_uri(),
    ]
    subprocess.run(cmd, check=True)

    master = Image.open(raw_png).convert("RGBA")
    if master.size != (512, 512):
        master = master.resize((512, 512), Image.Resampling.LANCZOS)

    for size in (48, 96, 192):
        out_path = ROOT / "assets" / f"favicon-{size}x{size}.png"
        resized = master.resize((size, size), Image.Resampling.LANCZOS)
        resized.save(out_path, format="PNG", optimize=True)
        print("PNG:", out_path, out_path.stat().st_size, "bytes")

    # Apple touch icon should be opaque (iOS fills transparency with black)
    apple_bg = Image.new("RGBA", (180, 180), (11, 17, 25, 255))
    fg_180 = master.resize((180, 180), Image.Resampling.LANCZOS)
    apple_icon = Image.alpha_composite(apple_bg, fg_180).convert("RGB")
    apple_out = ROOT / "assets" / "apple-touch-icon.png"
    apple_icon.save(apple_out, format="PNG", optimize=True)
    print("PNG:", apple_out, apple_out.stat().st_size, "bytes")

    # Root /favicon.ico containing 48x48, 32x32, 16x16
    ico_out = ROOT / "favicon.ico"
    master.save(
        ico_out,
        format="ICO",
        sizes=[(48, 48), (32, 32), (16, 16)],
    )
    print("ICO:", ico_out, ico_out.stat().st_size, "bytes")
