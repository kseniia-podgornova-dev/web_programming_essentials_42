# #!/bin/env bash

# count=0

# if ! [ "$1" ]; then
# 	echo "no arguments supplied"
# 	# break
# fi
# # 	for arg in "$@"; do
# # 		if [ $count -eq 3 ]; then
# # 		break
# # 		fi
# # 		echo "$arg"
# # 		count=$((count + 1))
# # 	done

# while [[ "$#" -gt 0 && $count -lt 4 ]]; do
# 	echo $1
# 	shift
# 	count=$((count + 1))
# done


if [ "$#" -eq 0 ]; then
	echo "no arguments supplied"
	exit 1
fi
if [ "$#" -eq 1 ]; then
	echo "$1"
	exit 1
fi
if [ "$#" -eq 2 ]; then
	echo "$1"
	echo "$2"
	exit 1
fi
if [ "$#" -eq 3 ]; then
	echo "$1"
	echo "$2"
	echo "$3"
	exit 1
fi