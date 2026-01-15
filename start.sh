#!/bin/bash

echo "🚀 Finance Tracker - Quick Start Script"
echo "========================================"
echo ""

# Check prerequisites
echo "Checking prerequisites..."

if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven 3.6+."
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+."
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker."
    exit 1
fi

echo "✅ All prerequisites found!"
echo ""

# Start database
echo "📦 Starting PostgreSQL database..."
docker-compose up -d

echo "⏳ Waiting for database to be ready..."
sleep 10

# Start backend
echo ""
echo "🔧 Starting Spring Boot backend..."
cd backend
mvn clean install -DskipTests
mvn spring-boot:run &
BACKEND_PID=$!
cd ..

echo "⏳ Waiting for backend to start..."
sleep 20

# Start frontend
echo ""
echo "🎨 Installing frontend dependencies..."
cd frontend
npm install

echo ""
echo "🌐 Starting React frontend..."
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Finance Tracker is starting up!"
echo ""
echo "📍 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8080"
echo "   Database: localhost:5432"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for user interrupt
trap "echo ''; echo 'Stopping services...'; kill $BACKEND_PID $FRONTEND_PID; docker-compose down; echo 'All services stopped!'; exit 0" INT

wait
