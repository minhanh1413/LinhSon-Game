#!/usr/bin/env python3
"""Gom trang xem thử chiêu thành một folder gọn để đăng lên web.

Chạy trong LinhSon-Game: python3 tools/goi_xem_thu.py <folder đích, chưa tồn tại>
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STAGE = ROOT / "xem-thu-san.html"
# Ảnh trong thư mục sprites gốc mà sân đấu có vẽ. Thiếu ảnh nào trang vẫn chạy, chỉ hụt hình đó.
LOOSE = """van-pass van-dev van-fx van-rare van-loot van-foes van-arts0 van-arts1 van-arts2 van-arts3
van-rank2a van-rank3a idle-qi swords spirits demons dolls tigers lords world_fx items battle_fx shrine
meditate ui_skills ui_artifacts fx_paper beasts spirits2""".split()
KEEP = [
    r"assets/sprites/vandao/(?!vd-(nodes|portraits|route))",
    r"assets/sprites/motion/(motion-fx|sword-r[234]-g[123])\.",
    r"assets/sprites/moi/(map|mob|bao|bo-|pt-|th-|la-|hn-|ph-|mc-|md-ma-ton|lose-ink|hero-(?!(strike|ngu|tay)-r[01]|rest-r0)|ch-|dt-|(tc|kd|na|ht)-|linh-khi|thu|phu-|kiem-khi|tr-choang)",
    r"assets/sprites/relic-(01|02|03|07|08|09|12|13)\.webp",
    r"assets/sprites/retreat\.jpg",
    r"assets/sprites/forge/forge-(pedestal|relics)\.",
    # Cùng danh sách bỏ qua với `unused` trong js/xem-thu.js.
    r"assets/sprites/design/sprites/(?!ui|item|gear|forge|zen|realm|loot|digits-mega|env-(rain|snow)|hit-(explosion|shield|boss|execution)|status-(?!crit|shield|haste|regen|stun|scorch|slow)|icon-(?!sword|relic)|hud-(?!hp))",
    r"assets/fonts/Philosopher-Bold\.ttf",
    r"assets/audio/(spritepilot\.js|SpritePilot-LICENSE)",
    r"assets/sprites/(" + "|".join(LOOSE) + r")\.webp",
]


def main(target):
    target.mkdir(parents=True)
    scripts = re.findall(r'src="(js/[^"]+)"', STAGE.read_text(encoding="utf-8"))
    names = ["xem-thu-san.html", "css/gioi-thieu.css", "css/dot-pha.css", *scripts]
    for path in sorted((ROOT / "assets").rglob("*")):
        name = path.relative_to(ROOT).as_posix()
        if path.is_file() and any(re.match(rule, name) for rule in KEEP):
            names.append(name)
    for name in names:
        out = target / name
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, out)
    shutil.copyfile(ROOT / "xem-thu.html", target / "index.html")
    size = sum(p.stat().st_size for p in target.rglob("*") if p.is_file())
    print(len(names) + 1, "file,", round(size / 1e6, 1), "MB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
