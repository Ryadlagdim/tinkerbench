#!/bin/sh
# Compile a sketch to a .hex you can import into Tinkerbench (AVR engine).
# Usage: tools/compile.sh path/to/sketch_folder     (folder name must match the .ino name)
# Needs arduino-cli with the AVR core:  arduino-cli core install arduino:avr
set -e
arduino-cli compile --fqbn arduino:avr:uno --output-dir "${2:-./build}" "$1"
echo "Import ${2:-./build}/*.ino.hex in Tinkerbench (Import button)."
