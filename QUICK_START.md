# Finance Tracker - Quick Setup Guide

## What You Have

A complete finance tracker application with:
- **Backend**: Java Spring Boot REST API
- **Frontend**: React web application  
- **Database**: PostgreSQL with pre-configured schema

## Quick Start (3 Steps)

### Step 1: Start the Database
```bash
cd finance-tracker
docker-compose up -d
```

### Step 2: Start the Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs on: http://localhost:8080

### Step 3: Start the Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on: http://localhost:3000

## Or Use the Automated Script

```bash
cd finance-tracker
./start.sh
```

This script will:
1. Check prerequisites
2. Start PostgreSQL
3. Build and run the backend
4. Install dependencies and run the frontend

## What Each Component Does

### Backend (Spring Boot)
- REST API for managing transactions and categories
- Business logic for calculations and reports
- Database operations with JPA/Hibernate
- CORS enabled for frontend communication

### Frontend (React)
- Dashboard with financial summary
- Transaction management (add, edit, delete)
- Category management
- Interactive charts and reports

### Database (PostgreSQL)
- Stores categories (income/expense types)
- Stores transactions
- Pre-loaded with default categories
- Includes sample data for testing

## Default Login Info
No authentication required in this version - just open http://localhost:3000

## Accessing Different Features

1. **Dashboard** - View balance, recent transactions, spending chart
2. **Transactions** - Add/edit/delete income and expenses
3. **Categories** - Manage category types
4. **Reports** - View detailed analytics

## Troubleshooting

**Backend won't start?**
- Check if Java 17+ is installed: `java -version`
- Check if port 8080 is free: `lsof -i :8080`

**Frontend won't start?**
- Check if Node.js is installed: `node -v`
- Check if port 3000 is free: `lsof -i :3000`

**Database connection error?**
- Check if Docker is running: `docker ps`
- Restart database: `docker-compose restart`

## Next Steps

1. Explore the dashboard to see sample data
2. Add your own transactions
3. Create custom categories
4. View spending reports

Enjoy tracking your finances! 💰
