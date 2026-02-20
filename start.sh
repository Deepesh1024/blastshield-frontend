#!/bin/bash

# Function to handle cleanup on exit
cleanup() {
    echo "Stopping all services..."
    kill $(jobs -p) 2>/dev/null
}

# Set up trap to catch exit signals
trap cleanup EXIT

echo "Starting Backend..."
source backend/venv/bin/activate
python backend/app.py &
BACKEND_PID=$!

echo "Starting Frontend..."
cd website
npm run dev &
FRONTEND_PID=$!

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
