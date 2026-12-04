cd ~/discovery_piscine/cell00
mkdir ex04
cd ex04
cat << 'EOF' > argv.sh
#!/bin/sh
if [ $# -eq 0 ]; then
	echo "No arguments supplied"
	exit 0
fi

count=0
for arg in "$@"; do
	echo "$arg"
	count=$((count + 1))
	if [ "$count" -eq 3 ]; then
		break
	fi
done
EOF
chmod +x argv.sh
