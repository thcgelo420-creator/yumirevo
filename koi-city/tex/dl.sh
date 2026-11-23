#!/bin/bash
# usage: dl.sh AssetId [res]
id=$1; res=${2:-2K}
[ -d "$id" ] && exit 0
curl -sSL -A "Mozilla/5.0" -o "$id.zip" "https://ambientcg.com/get?file=${id}_${res}-JPG.zip" && mkdir -p "$id" && unzip -q -o "$id.zip" -d "$id" && rm "$id.zip" && echo "ok $id" || echo "FAIL $id"
