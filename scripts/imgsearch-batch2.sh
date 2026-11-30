#!/bin/bash
cd /tmp/imgsearch
run() {
  for attempt in 1 2; do
    z-ai image-search -q "$2" -c 6 --gl us --no-rank -o "$1.json" 2>"$1.err" && { echo "OK $1"; return 0; }
    echo "retry $1 (attempt $attempt)"; sleep 5
  done
  echo "FAIL $1"
}
run bmw "BMW X5 SUV exterior professional automotive photography"
run rangerover "Range Rover luxury SUV exterior professional automotive photography"
run lexus "Lexus LX luxury SUV exterior photography"
run nissan "Nissan Patrol SUV exterior automotive photography"
echo BATCH2DONE
