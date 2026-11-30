import os
from PIL import Image

src_path = r"C:\Users\vinne\.gemini\antigravity-ide\brain\278f4a50-1c50-4310-bbea-08b6af81bc9f\msi_icon_concept1_1789155876236.jpg"
public_dir = r"c:\Users\vinne\Documents\CodeRecall\public"
extension_dir = r"c:\Users\vinne\Documents\CodeRecall\extension"

img = Image.open(src_path).convert("RGBA")

# Target sizes for Web & PWA
targets = {
    os.path.join(public_dir, "icon-512.png"): (512, 512),
    os.path.join(public_dir, "icon.png"): (512, 512),
    os.path.join(public_dir, "icon-192.png"): (192, 192),
    os.path.join(public_dir, "apple-touch-icon.png"): (180, 180),
    os.path.join(public_dir, "favicon.png"): (64, 64),
    os.path.join(extension_dir, "icon-16.png"): (16, 16),
    os.path.join(extension_dir, "icon-48.png"): (48, 48),
    os.path.join(extension_dir, "icon-128.png"): (128, 128),
}

for dest, (w, h) in targets.items():
    resized = img.resize((w, h), Image.Resampling.LANCZOS)
    resized.save(dest, "PNG", optimize=True)
    print(f"Generated: {dest} ({w}x{h})")

print("All icons successfully generated!")
