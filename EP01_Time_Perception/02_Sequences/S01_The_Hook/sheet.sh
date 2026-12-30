#!/bin/bash
# sheet.sh DIR COLS WIDTH OUT - contact sheet of every frame in DIR
n=$(ls $1/*.jpg | wc -l); r=$(( (n+$2-1)/$2 )); ffmpeg -v error -y -pattern_type glob -i "$1/*.jpg" -vf "scale=$3:-1,tile=$2x$r:padding=6" -frames:v 1 -update 1 $4
