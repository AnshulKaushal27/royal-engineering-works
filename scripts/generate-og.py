import os
import subprocess
import tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_JPG = ROOT / "assets" / "og-royal-presses.jpg"

CHROME_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]

chrome_exe = next((p for p in CHROME_PATHS if os.path.exists(p)), None)
if not chrome_exe:
    raise RuntimeError("Neither Chrome nor Edge found for headless rendering.")

def uri(rel_path: str) -> str:
    return (ROOT / rel_path).resolve().as_uri()

html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&display=swap');
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #111418;
    font-family: 'Archivo', 'Segoe UI', Arial, sans-serif;
    color: #F2F6FA;
  }}
  .canvas {{
    position: relative;
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #0B1119;
  }}
  .bg-img {{
    position: absolute;
    inset: 0;
    width: 1200px;
    height: 630px;
    object-fit: cover;
    object-position: center;
    filter: brightness(0.78) contrast(1.06);
  }}
  .scrim {{
    position: absolute;
    inset: 0;
    background:
      linear-gradient(90deg, rgba(11, 17, 25, 0.96) 0%, rgba(11, 17, 25, 0.90) 48%, rgba(11, 17, 25, 0.35) 78%, rgba(11, 17, 25, 0.50) 100%),
      linear-gradient(180deg, rgba(11, 17, 25, 0.35) 0%, rgba(11, 17, 25, 0.05) 35%, rgba(11, 17, 25, 0.72) 100%);
  }}
  .top-bar {{
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    background: linear-gradient(90deg, #1F4FD8 0%, #1F4FD8 68%, #FF6A1A 68%, #FF6A1A 100%);
  }}
  .press-stage {{
    position: absolute;
    right: 18px;
    top: 10px;
    width: 605px;
    height: 605px;
  }}
  .press-glow {{
    position: absolute;
    left: 50%;
    top: 52%;
    width: 440px;
    height: 440px;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(31, 79, 216, 0.24) 0%, rgba(255, 106, 26, 0.12) 48%, transparent 72%);
  }}
  .press-layer {{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 24px 36px rgba(0, 0, 0, 0.65));
  }}
  .content {{
    position: relative;
    z-index: 2;
    width: 680px;
    height: 630px;
    padding: 52px 48px 46px 56px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .brand-row {{
    display: flex;
    align-items: center;
    gap: 18px;
  }}
  .brand-hex {{
    width: 96px;
    height: 58px;
    flex-shrink: 0;
  }}
  .brand-meta {{
    display: flex;
    flex-direction: column;
    gap: 4px;
  }}
  .brand-name {{
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #F2F6FA;
    text-transform: uppercase;
  }}
  .brand-sub {{
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: #9AA4AF;
  }}
  .headline-block {{
    display: flex;
    flex-direction: column;
    gap: 18px;
  }}
  .kicker {{
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.10em;
    text-transform: uppercase;
    color: #FF9A3C;
  }}
  .kicker-rule {{
    display: inline-block;
    width: 28px;
    height: 3px;
    background: #FF6A1A;
  }}
  h1 {{
    font-size: 52px;
    font-weight: 800;
    line-height: 1.07;
    letter-spacing: -0.02em;
    color: #F2F6FA;
  }}
  .subtitle {{
    font-size: 21px;
    font-weight: 500;
    line-height: 1.42;
    color: #C2CCD6;
    max-width: 575px;
  }}
  .footer-strip {{
    display: flex;
    align-items: stretch;
    gap: 14px;
    padding-top: 22px;
    border-top: 1px solid rgba(154, 164, 175, 0.25);
  }}
  .fact {{
    flex: 1;
    background: rgba(19, 27, 38, 0.88);
    border: 1px solid rgba(154, 164, 175, 0.22);
    border-radius: 8px;
    padding: 12px 14px;
  }}
  .fact strong {{
    display: block;
    font-size: 20px;
    font-weight: 800;
    color: #F2F6FA;
    line-height: 1.15;
  }}
  .fact span {{
    display: block;
    margin-top: 4px;
    font-size: 13px;
    font-weight: 600;
    color: #9AA4AF;
  }}
  .fact-domain {{
    border-color: rgba(255, 106, 26, 0.45);
    background: rgba(11, 31, 58, 0.92);
  }}
  .fact-domain strong {{
    color: #FF9A3C;
  }}
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-img" src="{uri('assets/01-background/forge-hero-v3.png')}" alt="" />
    <div class="scrim"></div>
    <div class="top-bar"></div>

    <div class="press-stage">
      <div class="press-glow"></div>
      <img class="press-layer" src="{uri('assets/04-layers/press-shaft.png')}" alt="" />
      <img class="press-layer" src="{uri('assets/04-layers/press-ram.png')}" alt="" />
      <img class="press-layer" src="{uri('assets/04-layers/press-chassis.png')}" alt="" />
      <img class="press-layer" src="{uri('assets/04-layers/press-plate-blank.png')}" alt="" />
    </div>

    <div class="content">
      <div class="brand-row">
        <svg class="brand-hex" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="60,4 114,22 114,50 60,68 6,50 6,22" fill="#1F4FD8" stroke="#9AA4AF" stroke-width="2.5" />
          <line x1="22" y1="24" x2="98" y2="24" stroke="#F2F6FA" stroke-width="2.4" />
          <line x1="22" y1="48" x2="98" y2="48" stroke="#F2F6FA" stroke-width="2.4" />
          <text x="60" y="42" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-weight="700" font-size="18" letter-spacing="2">ROYAL</text>
        </svg>
        <div class="brand-meta">
          <div class="brand-name">Royal Engg. Works (Regd.)</div>
          <div class="brand-sub">Vishwakarma Town, Dhuri Line, Ludhiana</div>
        </div>
      </div>

      <div class="headline-block">
        <div class="kicker"><span class="kicker-rule"></span> Industrial Power Presses</div>
        <h1>Heavy-Duty Power Presses &amp; Shears</h1>
        <p class="subtitle">H-Frame, C-Frame, Pneumatic, Cross-Shaft, Double Crank Presses, Press Brakes &amp; Shearing Machines</p>
      </div>

      <div class="footer-strip">
        <div class="fact">
          <strong>10T to 300T</strong>
          <span>Capacity Range</span>
        </div>
        <div class="fact">
          <strong>ISO 9001:2015</strong>
          <span>Est. 2005 · Ludhiana</span>
        </div>
        <div class="fact fact-domain">
          <strong>royalpresses.in</strong>
          <span>Specs &amp; Enquiries</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
"""

with tempfile.TemporaryDirectory() as tmpdir:
    html_path = Path(tmpdir) / "og.html"
    raw_png = Path(tmpdir) / "og_raw.png"
    html_path.write_text(html, encoding="utf-8")

    cmd = [
        chrome_exe,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--window-size=1200,630",
        "--force-device-scale-factor=1",
        f"--screenshot={raw_png}",
        html_path.resolve().as_uri(),
    ]
    subprocess.run(cmd, check=True)

    img = Image.open(raw_png).convert("RGB")
    if img.size != (1200, 630):
        img = img.resize((1200, 630), Image.Resampling.LANCZOS)
    img.save(OUT_JPG, format="JPEG", quality=92, optimize=True, progressive=True)

print("JPG:", OUT_JPG, OUT_JPG.stat().st_size, "bytes")
