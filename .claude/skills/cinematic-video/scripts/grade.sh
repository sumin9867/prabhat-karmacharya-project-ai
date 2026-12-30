#!/usr/bin/env bash
# Bloom, gentle contrast, cool shadows, vignette and light grain for a rendered 1920x1080 PNG sequence.
# Usage: grade.sh FRAMES_PATTERN FPS OUTPUT.mp4 [START_NUMBER]
#   grade.sh /path/frames/f_%04d.png 24 out.mp4 1
# Never overwrites an existing output.
set -euo pipefail
[ $# -ge 3 ] || { sed -n '2,5p' "$0"; exit 2; }
ffmpeg -n -v error -framerate "$2" -start_number "${4:-1}" -i "$1" -filter_complex "[0]format=gbrp,split[a][b];[b]lutrgb=r='max(val-222,0)*7':g='max(val-226,0)*7':b='max(val-230,0)*7',scale=480:270,split[b1][b2];[b1]gblur=sigma=6[g1];[b2]gblur=sigma=26[g2];[g1][g2]blend=all_mode=addition,scale=1920:1080:flags=bicubic,format=gbrp,lutrgb=r=val*0.62:g=val*0.42:b=val*0.24[g];[a]curves=all='0/0 0.25/0.22 0.5/0.505 0.75/0.79 1/1',colorbalance=rs=-0.03:bs=0.045,vignette=angle=PI/7,format=gbrp[c];[c][g]blend=all_mode=screen,eq=saturation=1.08,noise=alls=2:allf=t,format=yuv420p" \
  -c:v libx264 -crf 17 -preset medium -movflags +faststart "$3"
