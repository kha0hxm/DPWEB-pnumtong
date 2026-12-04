cd ~/discovery_piscine/cell00
mkdir ex05
cd ex05
cat << 'EOF' > build.sh
#!/bin/sh
if [ $# -eq 0 ]; then
	echo "No arguments supplied"
	exit 0
fi

for name in "$@"; do
	mkdir "ex$name"
done
EOF
chmod +x build.sh
