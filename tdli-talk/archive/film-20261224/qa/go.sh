#!/bin/bash
# sync to heliumx, render there on the GPU, bring the pictures back.   qa/go.sh <outdir> [slide:click ...]
set -e; cd "$(dirname "$0")/.."; o=$1; shift
rsync -az --delete --exclude node_modules --exclude dist --exclude 'qa/*/' ./ heliumx:work/tdli-talk/
ssh heliumx "export PATH=\$(ls -d \$HOME/opt/node-v22*/bin | tail -1):\$PATH; cd ~/work/tdli-talk
 ln -sfn ~/work/fusion-ml2026-1030-en/node_modules node_modules
 curl -s -o /dev/null localhost:3041 || { nohup npx slidev slides.md --port 3041 > ~/work/tdli.log 2>&1 & sleep 7; }
 rm -rf /tmp/tdli-shots; node qa/shoot.mjs http://localhost:3041 /tmp/tdli-shots $*; tail -3 ~/work/tdli.log" 2>&1 | grep -v 'X11'
mkdir -p qa/$o; rsync -az heliumx:/tmp/tdli-shots/ qa/$o/
