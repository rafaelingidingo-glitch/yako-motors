#!/bin/bash
mkdir -p /tmp/imgsearch
cd /tmp/imgsearch
run() {
  z-ai image-search -q "$2" -c 6 --gl us --no-rank -o "$1.json" 2>"$1.err" && echo "OK $1" || echo "FAIL $1"
}
run hero "luxury SUV driving on scenic road at golden hour cinematic automotive photography" &
run toyota "Toyota Land Cruiser Prado SUV exterior professional automotive photography" &
run mercedes "Mercedes-Benz E-Class sedan exterior professional automotive photography" &
run bmw "BMW X5 SUV exterior professional automotive photography" &
run rangerover "Range Rover luxury SUV exterior professional automotive photography" &
run lexus "Lexus LX luxury SUV exterior photography" &
run nissan "Nissan Patrol SUV exterior automotive photography" &
run mazda "Mazda CX-5 crossover SUV exterior photography" &
wait
echo ALLDONE
