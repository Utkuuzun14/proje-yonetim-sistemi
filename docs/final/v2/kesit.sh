#!/bin/bash
set -eu
# 1360×920 Chromium, deviceScaleFactor=2, tam sayfa. Yalnızca sunum için kırp.
cutshot(){ convert "$1/$2.png" -crop "$3" +repage "$4.png"; }
cutshot "$1" board 2170x1135+512+724 pano
cutshot "$1" gantt 2100x815+540+1085 zaman
cutshot "$1" team 2090x615+556+1020 ekip
cutshot "$1" member 1230x575+745+632 uye
cutshot "$1" range 2110x602+531+432 oran
cutshot "$1" range 2110x733+531+1115 kisi
cutshot "$1" range 2110x820+531+1870 tarih
cutshot "$1" upload 2090x367+552+1385 dosya
cutshot "$1" time 2100x786+540+1005 takvim
cutshot "$1" task 1180x1480+770+155 gorev
