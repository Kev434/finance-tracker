# Finance Tracker Application

A full-stack finance tracker application built with Spring Boot (Java), React, and PostgreSQL.

## Features

- ✅ Track income and expenses
- ✅ Categorize transactions
- ✅ View balance and financial summary
- ✅ Interactive charts and reports
- ✅ Spending breakdown by category
- ✅ Recent transactions dashboard

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- PostgreSQL
- Maven

### Frontend
- React 18
- React Router
- Axios
- Recharts (for visualizations)

### Database
- PostgreSQL 15

## Prerequisites

Before you begin, ensure you have the following installed:
- Java 17 or higher
- Maven 3.6+
- Node.js 16+ and npm
- Docker and Docker Compose (for database)
- PostgreSQL 15 (alternative to Docker)

## Setup Instructions

### 1. Database Setup

#### Option A: Using Docker (Recommended)

```bash
# Navigate to project root
cd finance-tracker

# Start PostgreSQL with Docker Compose
docker-compose up -d

# The database will be automatically initialized with the schema
```

#### Option B: Manual PostgreSQL Installation

1. Install PostgreSQL 15
2. Create database and run schema:

```bash
psql -U postgres
CREATE DATABASE finance_tracker;
\c finance_tracker
\i database/schema.sql
\q
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies and run
mvn clean install
mvn spring-boot:run

# Backend will start on http://localhost:8080
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Frontend will start on http://localhost:3000
```

## Project Structure

```
finance-tracker/
├── backend/                    # Spring Boot application
│   ├── src/main/java/
│   │   └── com/financetracker/
│   │       ├── controller/    # REST controllers
│   │       ├── model/         # Entity models
│   │       ├── repository/    # Data repositories
│   │       ├── service/       # Business logic
│   │       └── dto/           # Data transfer objects
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                   # React application
│   ├── public/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   └── styles/            # CSS styles
│   └── package.json
├── database/
│   └── schema.sql             # Database schema
└── docker-compose.yml          # Docker configuration
```

## API Endpoints

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `GET /api/categories/type/{type}` - Get categories by type (INCOME/EXPENSE)
- `POST /api/categories` - Create new category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/{id}` - Get transaction by ID
- `GET /api/transactions/type/{type}` - Get transactions by type
- `GET /api/transactions/date-range` - Get transactions by date range
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/{id}` - Update transaction
- `DELETE /api/transactions/{id}` - Delete transaction

### Reports
- `GET /api/reports/overall` - Get overall financial report
- `GET /api/reports/date-range` - Get report for date range

## Usage

1. **Dashboard**: View your financial summary, recent transactions, and spending breakdown
2. **Transactions**: Add, edit, or delete income and expense transactions
3. **Categories**: Manage income and expense categories
4. **Reports**: View detailed analytics and spending patterns

## Default Categories

The application comes with pre-configured categories:

**Income Categories:**
- Salary
- Freelance
- Investment
- Gift
- Other Income

**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Personal Care
- Other Expenses

## Configuration

### Backend Configuration (application.properties)

```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/finance_tracker
spring.datasource.username=postgres
spring.datasource.password=postgres

# Server
server.port=8080
```

### Frontend Configuration (src/services/api.js)

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## Troubleshooting

### Backend Issues

1. **Port 8080 already in use**
   - Change port in `application.properties`: `server.port=8081`

2. **Database connection failed**
   - Ensure PostgreSQL is running: `docker-compose ps`
   - Check credentials in `application.properties`

3. **Maven build fails**
   - Ensure Java 17+ is installed: `java -version`
   - Clear Maven cache: `mvn clean`

### Frontend Issues

1. **Port 3000 already in use**
   - Choose different port when prompted or kill process: `lsof -ti:3000 | xargs kill`

2. **CORS errors**
   - Ensure backend is running on port 8080
   - Check CORS configuration in `WebConfig.java`

3. **API calls failing**
   - Verify backend URL in `src/services/api.js`
   - Check browser console for errors

## Development

### Adding New Features

1. **Backend**: Create entity → repository → service → controller
2. **Frontend**: Create component → connect to API → add route

### Code Style

- Backend: Follow Java naming conventions
- Frontend: Use functional components with hooks
- Use meaningful variable and function names

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Multi-user support
- [ ] Budget planning and alerts
- [ ] Export data (CSV, PDF)
- [ ] Mobile responsive improvements
- [ ] Dark mode
- [ ] Recurring transactions
- [ ] Bill reminders

## License

This project is open source and available for personal and educational use.

## Support

For issues or questions, please create an issue in the repository or contact the development team.
