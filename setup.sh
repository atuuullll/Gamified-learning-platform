#!/bin/bash

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Gamified Learning Platform - Full Setup${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Check if node and npm are installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}Node.js is not installed. Please install Node.js first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
echo -e "${GREEN}✓ npm found: $(npm --version)${NC}\n"

# Setup Backend
echo -e "${BLUE}Setting up Backend...${NC}"
cd api
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "Creating .env from .env.sample..."
    cp .env.sample .env
    echo -e "${YELLOW}⚠ Please edit api/.env with your API keys${NC}"
fi

echo -e "${GREEN}✓ Backend setup complete${NC}\n"
cd ..

# Setup Frontend
echo -e "${BLUE}Setting up Frontend...${NC}"
cd web
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

echo -e "${GREEN}✓ Frontend setup complete${NC}\n"
cd ..

echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}Setup Complete!${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${YELLOW}To start the servers, run:${NC}\n"

echo -e "${BLUE}Terminal 1 (Backend):${NC}"
echo -e "  ${GREEN}cd api && npm run dev${NC}\n"

echo -e "${BLUE}Terminal 2 (Frontend):${NC}"
echo -e "  ${GREEN}cd web && npm run dev${NC}\n"

echo -e "${YELLOW}Then open:${NC}"
echo -e "  Frontend: ${GREEN}http://localhost:3000${NC}"
echo -e "  Backend:  ${GREEN}http://localhost:5000${NC}\n"
