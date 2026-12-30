#!/bin/bash
# voice (the_hook.mp3) + foley, foley dips under the voice, -14 LUFS / -1 dBTP
cd "$(dirname "$0")"; A=../../08_Audio; V="../../../the_hook.mp3"; node sfx.mjs
ffmpeg -v error -y -i "$V" -i $A/EP01_S01_foley.wav -filter_complex "[0:a]aresample=48000,highpass=f=70,volume=5.5dB,apad=whole_dur=27.4,asplit[v][k];[1:a]volume=${FG:--6}dB[f];[f][k]sidechaincompress=threshold=0.03:ratio=3.5:attack=12:release=180[d];[v]pan=stereo|c0=c0|c1=c0[vs];[vs][d]amix=inputs=2:normalize=0,atrim=0:27.4[m]" -map "[m]" -ar 48000 $A/_pre.wav
M=$(ffmpeg -hide_banner -i $A/_pre.wav -af loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p'); g(){ echo "$M" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
ffmpeg -v error -y -i $A/_pre.wav -af "loudnorm=I=-14:TP=-1.2:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.87:level=false" -ar 48000 $A/EP01_S01_mix_v001.wav; rm $A/_pre.wav
ffmpeg -hide_banner -i $A/EP01_S01_mix_v001.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak|LRA):"
