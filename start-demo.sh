#!/bin/bash

# Change to the directory where the script is located
cd "$(dirname "$0")"

echo ""
echo " ============================================================"
echo "   Humiint  —  Expert Intelligence Platform  (Demo)"
echo " ============================================================"
echo ""

# ─── STEP 0: Auto-Detect IP ──────────────────────────────────
HOST_IP=$1

# If no IP was passed as an argument, try to auto-detect it
if [ -z "$HOST_IP" ]; then
    echo " [..] Auto-detecting public IP..."
    
    # Try using AWS's checkip service
    if command -v curl >/dev/null 2>&1; then
        HOST_IP=$(curl -s --max-time 3 http://checkip.amazonaws.com)
    elif command -v wget >/dev/null 2>&1; then
        HOST_IP=$(wget -qO- --timeout=3 http://checkip.amazonaws.com)
    fi

    # Validate if we actually got an IP, otherwise ERROR out and exit
    if [ -z "$HOST_IP" ]; then
        echo " [ERROR] Auto-detect failed. Could not fetch public IP."
        echo "         Please provide your IP manually to start the server:"
        echo "         ./start-demo.sh <YOUR_EC2_PUBLIC_IP>"
        echo ""
        exit 1
    else
        echo " [OK] Public IP detected: $HOST_IP"
    fi
else
    echo " [OK] Using provided IP: $HOST_IP"
fi
echo ""

# ─── STEP 1: Check for required assets ──────────────────────
LUCIDE_FILE="./assets/js/lucide.min.js"

if [ -f "$LUCIDE_FILE" ]; then
    echo " [OK] Lucide icons  (local)"
else
    echo " [..] Lucide icons not found. Downloading..."
    mkdir -p "./assets/js"

    # Try curl
    if command -v curl >/dev/null 2>&1; then
        curl -sSL "https://unpkg.com/lucide@latest/dist/umd/lucide.min.js" -o "$LUCIDE_FILE"
    # Try wget fallback
    elif command -v wget >/dev/null 2>&1; then
        wget -qO "$LUCIDE_FILE" "https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"
    fi

    if [ -f "$LUCIDE_FILE" ]; then
        echo " [OK] Lucide icons downloaded successfully."
    else
        echo " [WARN] Could not download Lucide icons."
        echo "        Icons may not display. Requires internet on first run."
    fi
fi

echo " [OK] No install required  (pure HTML/CSS/JS)"
echo " [OK] No database required  (IndexedDB in browser)"
echo ""

# ─── STEP 2: Find a server ───────────────────────────────────
PORT=3000
URL="http://$HOST_IP:$PORT"

# Function to handle the browser output intelligently
open_browser() {
    # Since we strictly enforce an IP now, we assume we are just printing the link
    if [ "$HOST_IP" != "localhost" ]; then
        echo " [INFO] Server running! Open this link in your browser:"
        echo "        -->  $URL/login.html  <--"
        return
    fi

    # Fallback behavior just in case you manually run `./start-demo.sh localhost`
    if command -v xdg-open >/dev/null 2>&1; then
        xdg-open "$URL/login.html" &
    elif command -v open >/dev/null 2>&1; then
        open "$URL/login.html" &
    else
        echo " [INFO] Please open $URL/login.html in your web browser."
    fi
}

# Function to print demo accounts
print_accounts() {
    echo ""
    echo " Demo accounts:"
    echo "   Expert  >  alex@example.com   / demo123"
    echo "   Client  >  aria@acme.com      / demo123"
    echo "   Admin   >  admin@humiint.com  / admin123"
    echo ""
    echo " Press Ctrl+C to stop."
    echo ""
}

# Try Python3 (Binding to 0.0.0.0 to allow EC2 external traffic)
if command -v python3 >/dev/null 2>&1; then
    echo " [SERVER] Python3 http.server on $URL"
    print_accounts
    open_browser
    python3 -m http.server $PORT --bind 0.0.0.0
    exit 0
fi

# Try Python
if command -v python >/dev/null 2>&1; then
    PYTHON_VERSION=$(python -c 'import sys; print(sys.version_info[0])')
    if [ "$PYTHON_VERSION" -eq 3 ]; then
        echo " [SERVER] Python http.server on $URL"
        print_accounts
        open_browser
        python -m http.server $PORT --bind 0.0.0.0
        exit 0
    fi
fi

# Try npx serve (Node.js) (Binding to 0.0.0.0)
if command -v npx >/dev/null 2>&1; then
    echo " [SERVER] Node.js npx serve on $URL"
    print_accounts
    open_browser
    npx serve . -l tcp://0.0.0.0:$PORT
    exit 0
fi

# ─── Nothing found ───────────────────────────────────────────
echo ""
echo " [ERROR] No server runtime found."
echo ""
echo " Please install Python or Node.js."
echo ""