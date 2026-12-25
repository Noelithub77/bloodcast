mkdir -p "$1"
sw_vers; sysctl -n hw.model hw.ncpu machdep.cpu.brand_string
system_profiler SPDisplaysDataType | head -30
for db in "$HOME/Library/Application Support/com.apple.TCC/TCC.db" "/Library/Application Support/com.apple.TCC/TCC.db"; do
  sudo sqlite3 "$db" "select service, client, auth_value from access" | sort | head -60
done
ls -la /System/Library/Fonts | head -80; ls /Applications /System/Applications | head -90
python3 - <<'P'
import struct,glob
for f in ["/System/Library/Fonts/SFNS.ttf","/System/Library/Fonts/Helvetica.ttc","/System/Library/Fonts/Apple Color Emoji.ttc","/System/Library/Fonts/Supplemental/Arial.ttf"]:
    try:
        b=open(f,'rb').read(4096); at=struct.unpack('>I',b[12:16])[0] if b[:4]==b'ttcf' else 0
        n=struct.unpack('>H',b[at+4:at+6])[0]; print(f,[b[at+12+i*16:at+16+i*16].decode() for i in range(n)])
    except Exception as e: print(f,e)
P
screencapture -x "$1/desktop.png"; sips -g pixelWidth -g pixelHeight "$1/desktop.png"
osascript -e 'tell application "System Events" to keystroke "a"' && echo "keys: allowed"
osascript -e 'tell application "System Events" to get name of every process whose visible is true'
