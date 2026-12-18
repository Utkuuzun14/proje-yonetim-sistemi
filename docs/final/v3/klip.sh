#!/bin/bash
set -eu
clip(){
 ffmpeg -nostdin -v error -y -ss "$2" -t "$3" -i demo-video.mp4 -an -vf "setpts=$4*PTS,fps=25,scale=1440:1000" -c:v libx264 -threads 4 -crf 17 -preset veryfast -pix_fmt yuv420p -movflags +faststart "v3/$1.mp4"
 ffmpeg -v error -y -ss "$5" -i demo-video.mp4 -frames:v 1 "v3/$1.png"
}
clip giris 0 10 1.05 4
clip proje 9 10 1.05 15
clip uye 19 11 1 25
clip kanban 41 14 1 50
clip takvim 67 7 1.55 71
clip gantt 74 8 1.4 79
clip dosya 82 15 1 95
clip rapor 97 19 1 105
