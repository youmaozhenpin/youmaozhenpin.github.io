#!/bin/bash
set -e
FF=/tmp/venv/lib/python3.14/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0
cd /Users/gaobo/Desktop/youmaozhenpin/public/img

total_before=0
total_after=0

convert_dir() {
  local dir="$1" quality="$2"
  for f in "$dir"/*.png "$dir"/*.jpg; do
    [ -e "$f" ] || continue
    case "$f" in
      */seaside-villas.jpg) continue ;;  # 留一份 JPG 给社交分享缩略图
    esac
    out="${f%.*}.webp"
    "$FF" -hide_banner -loglevel error -y -i "$f" -c:v libwebp -quality "$quality" -compression_level 6 "$out"
    b=$(stat -f%z "$f"); a=$(stat -f%z "$out")
    total_before=$((total_before + b)); total_after=$((total_after + a))
  done
}

convert_dir products 82
convert_dir options 80
convert_dir floor-plans 78

echo "原始总计: $((total_before / 1048576)) MB"
echo "转换总计: $((total_after / 1048576)) MB"
echo "生成 webp: $(find . -name '*.webp' | wc -l | tr -d ' ') 个"
du -sh products options floor-plans