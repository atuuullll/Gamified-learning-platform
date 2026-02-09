#!/bin/bash

# 🚀 Firebase Emulator + Development Servers Startup Script
# Starts all required services for local development

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║         🚀 Starting All Development Services                    ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if required tools are installed
echo -e "${YELLOW}✓ Checking prerequisites...${NC}"

if ! command -v firebase &> /dev/null; then
    echo -e "${RED}✗ Firebase CLI not found${NC}"
    echo "  Install with: npm install -g firebase-tools"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found${NC}"
    exit 1
fi

if ! command -v pnpm &> /dev/null; then
    echo -e "${YELLOW}⚠ pnpm not found, using npm instead${NC}"
    PKG_MANAGER="npm"
else
    PKG_MANAGER="pnpm"
fi

echo -e "${GREEN}✓ All prerequisites installed${NC}"
echo ""

# Get directory
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

# Kill any existing processes on ports 5000, 3000, 9099
cleanup() {
    echo -e "${YELLOW}🛑 Cleaning up...${NC}"
    lsof -ti:5000,3000,9099 2>/dev/null | xargs kill -9 2>/dev/null || true
}

trap cleanup EXIT

echo -e "${BLUE}📋 Services to start:${NC}"
echo "   1. Firebase Emulator (port 9099)"
echo "   2. API Server (port 5000)"
echo "   3. Web Server (port 3000)"
echo ""

# Start Firebase Emulator
echo -e "${YELLOW}🔥 Starting Firebase Emulator...${NC}"
firebase emulators:start --only auth --project gamified-learning-platfo-4c09a &
EMULATOR_PID=$!
sleep 3  # Wait for emulator to start

if ps -p $EMULATOR_PID > /dev/null; then
    echo -e "${GREEN}✓ Firebase Emulator started (PID: $EMULATOR_PID)${NC}"
else
    echo -e "${RED}✗ Failed to start Firebase Emulator${NC}"
    exit 1
fi

echo ""

# Start API Server
echo -e "${YELLOW}📡 Starting API Server...${NC}"
cd api
$PKG_MANAGER dev > /tmp/api.log 2>&1 &
API_PID=$!
sleep 2

if ps -p $API_PID > /dev/null; then
    echo -e "${GREEN}✓ API Server started (PID: $API_PID)${NC}"
else
    echo -e "${RED}✗ Failed to start API Server${NC}"
    cat /tmp/api.log
    exit 1
fi

cd "$PROJECT_DIR"
echo ""

# Start Web Server
echo -e "${YELLOW}🌐 Starting Web Server...${NC}"
cd web
$PKG_MANAGER dev > /tmp/web.log 2>&1 &
WEB_PID=$!
sleep 3

if ps -p $WEB_PID > /dev/null; then
    echo -e "${GREEN}✓ Web Server started (PID: $WEB_PID)${NC}"
else
    echo -e "${RED}✗ Failed to start Web Server${NC}"
    cat /tmp/web.log
    exit 1
fi

cd "$PROJECT_DIR"
echo ""

# Display status
echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}✓ All services started successfully!${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"
echo ""

echo -e "${YELLOW}📊 Service Status:${NC}"
echo -e "   ${GREEN}✓${NC} Firebase Emulator: ${BLUE}http://localhost:9099${NC}"
echo -e "   ${GREEN}✓${NC} API Server:       ${BLUE}http://localhost:5000${NC}"
echo -e "   ${GREEN}✓${NC} Web Server:       ${BLUE}http://localhost:3000${NC}"
echo ""

echo -e "${YELLOW}🧪 Test Authentication:${NC}"
echo -e "   1. Open: ${BLUE}http://localhost:3000/signup${NC}"
echo -e "   2. Sign up with:"
echo -e "      - Display Name: ${BLUE}Test User${NC}"
echo -e "      - Email: ${BLUE}test@example.com${NC}"
echo -e "      - Password: ${BLUE}Test123456${NC}"
echo -e "   3. Should redirect to dashboard ✅"
echo ""

echo -e "${YELLOW}⏹️  To stop all services:${NC}"
echo -e "   Press ${BLUE}Ctrl+C${NC}"
echo ""

# Keep script running
echo -e "${YELLOW}💡 Services running. Logs:${NC}"
echo "   - API: /tmp/api.log"
echo "   - Web: /tmp/web.log"
echo ""

wait
