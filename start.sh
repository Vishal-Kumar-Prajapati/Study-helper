#!/bin/bash

# Study Helper - Start Application Script

echo ""
echo "========================================"
echo "  Study Helper - PDF Chat Application"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed or not in PATH"
    exit 1
fi

echo "Starting backend server..."
cd backend
npm start &
BACKEND_PID=$!

sleep 3

echo "Starting frontend application..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo "========================================"
echo ""

wait
