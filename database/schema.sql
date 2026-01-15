-- Finance Tracker Database Schema

-- Create database (run this first)
CREATE DATABASE finance_tracker;

-- Connect to the database
\c finance_tracker;

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    color VARCHAR(7),
    type VARCHAR(50) NOT NULL CHECK (type IN ('INCOME', 'EXPENSE'))
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id BIGSERIAL PRIMARY KEY,
    amount DECIMAL(19, 2) NOT NULL,
    description VARCHAR(255) NOT NULL,
    category_id BIGINT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    date TIMESTAMP NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('INCOME', 'EXPENSE')),
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_category_id ON transactions(category_id);

-- Insert default categories for expenses
INSERT INTO categories (name, color, type) VALUES
('Food & Dining', '#FF6384', 'EXPENSE'),
('Transportation', '#36A2EB', 'EXPENSE'),
('Shopping', '#FFCE56', 'EXPENSE'),
('Entertainment', '#4BC0C0', 'EXPENSE'),
('Bills & Utilities', '#9966FF', 'EXPENSE'),
('Healthcare', '#FF9F40', 'EXPENSE'),
('Education', '#FF6384', 'EXPENSE'),
('Personal Care', '#C9CBCF', 'EXPENSE'),
('Other Expenses', '#8B8B8B', 'EXPENSE');

-- Insert default categories for income
INSERT INTO categories (name, color, type) VALUES
('Salary', '#4CAF50', 'INCOME'),
('Freelance', '#8BC34A', 'INCOME'),
('Investment', '#CDDC39', 'INCOME'),
('Gift', '#FFEB3B', 'INCOME'),
('Other Income', '#FFC107', 'INCOME');

-- Insert sample transactions (optional - for testing)
INSERT INTO transactions (amount, description, category_id, date, type, notes) VALUES
(3500.00, 'Monthly Salary', 1, CURRENT_TIMESTAMP - INTERVAL '5 days', 'INCOME', 'January salary'),
(45.50, 'Grocery Shopping', 1, CURRENT_TIMESTAMP - INTERVAL '4 days', 'EXPENSE', 'Weekly groceries'),
(120.00, 'Internet Bill', 5, CURRENT_TIMESTAMP - INTERVAL '3 days', 'EXPENSE', 'Monthly internet'),
(25.00, 'Coffee and Lunch', 1, CURRENT_TIMESTAMP - INTERVAL '2 days', 'EXPENSE', 'Lunch with colleagues'),
(500.00, 'Freelance Project', 2, CURRENT_TIMESTAMP - INTERVAL '1 day', 'INCOME', 'Website design project');
