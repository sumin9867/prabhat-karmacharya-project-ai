#!/bin/bash
# on Colab: render all frames at 4K (or S=1 for 1080p) in 66-frame pieces, two at a time, then encode. Safe to start again.
cd /content/hook; export PATH=/content/node/bin:$PATH CHROME_ARGS="${CHROME_ARGS:---no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader}"; S=${S:-2}; OUT=/content/frames_$S; mkdir -p $OUT; rm -f /content/DONE
seq 0 66 657 | xargs -P ${P:-2} -I{} bash -c 'a={}; b=$((a+65)); [ $b -gt 657 ] && b=657; for k in 1 2 3; do node render.mjs $a $b s='$S' out='$OUT' && break; done; echo "piece $a-$b finished $(date +%T)"'
n=$(ls $OUT/f_*.png | wc -l); echo "frames: $n"; [ "$n" = 658 ] || { echo INCOMPLETE; exit 1; }
C="-vf scale=out_color_matrix=bt709:out_range=tv:flags=lanczos,format=yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv"
ffmpeg -v error -y -framerate 24 -i $OUT/f_%04d.png -i /content/mix.wav $C -c:v libx264 -preset slow -crf ${CRF:-15} -profile:v high -movflags +faststart -c:a aac -b:a 320k -ar 48000 -af apad=whole_dur=27.4167 /content/hook_$S.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames -show_entries format=duration,size -of compact /content/hook_$S.mp4; touch /content/DONE
