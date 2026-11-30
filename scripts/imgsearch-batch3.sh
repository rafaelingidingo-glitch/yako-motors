#!/bin/bash
cd /tmp/imgsearch
run() {
  for attempt in 1 2; do
    z-ai image-search -q "$2" -c 6 --gl us --no-rank -o "$1.json" 2>"$1.err" && { echo "OK $1"; return 0; }
    echo "retry $1 (attempt $attempt)"; sleep 5
  done
  echo "FAIL $1"
}
run hero "luxury car driving on scenic mountain road at sunset cinematic photography"
run mazda "Mazda CX-5 SUV exterior photography"
run japan "Tokyo Japan city street at night with cars urban photography"
run uk "London street classic British urban scene with cars"
run singapore "Singapore Marina Bay skyline city photography"
run safrica "Cape Town South Africa coastal road Table Mountain scenic photography"
echo BATCH3DONE
