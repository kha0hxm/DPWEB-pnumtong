cd ~/discovery_piscine/cell00
mkdir ex03
cd ex03
cat << 'EOF' > count_files.sh
#!/bin/sh
find . \( -type f -o -type d \) | wc -l
EOF
chmod +x count_files.sh
