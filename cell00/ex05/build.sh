#!/bin/env bash

if [ $# -eq 0 ]; then
	echo "no arguments supplied"
	exit 1
fi
for arg in "$@"; do
	mkdir "ex$arg"
done
