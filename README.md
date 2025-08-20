# Personal Finance Tracker
Personal Finance Tracker

A cloud-native Personal Finance Tracker application to help users monitor and manage their expenses, investments, and savings. The application is designed for enterprise users and is secure, scalable, and ready for cloud deployment.

🚀 Features
User Authentication (Signup/Login)
Manage Accounts (Bank, Wallet, etc.)
Add, Edit, Delete Transactions
Expense & Income Categorization
Monthly & Yearly Reports
Dashboard with Charts & Analytics
Secure REST APIs with Spring Boot
React-based frontend with modern UI
Database integration with MySQL

Java Spring Boot + React fullstack app with MySQL (core data) and MongoDB (logs).

## Prerequisites
- Java 17+, Maven
- Node 18+
- MySQL 8+
- MongoDB 6+

## Backend (Local)
1. Create database and user:
```sql
CREATE DATABASE finance_db;
CREATE USER 'finance_user'@'%' IDENTIFIED BY 'securepassword';
GRANT ALL PRIVILEGES ON finance_db.* TO 'finance_user'@'%';
FLUSH PRIVILEGES;
```
2. Run MongoDB (default localhost:27017).
3. Seed MongoDB:
```bash
mongo --host localhost --port 27017 finance_logs seed/mongo/seed.js
```
4. Start backend:
```bash
cd backend
mvn spring-boot:run
```
5. API Docs: http://localhost:8080/swagger-ui/index.html

## Frontend (Local)
```bash
cd frontend
npm install
npm start
```
Set API base URL via `.env` in `frontend`:
```
VITE_API_URL=http://localhost:8080
```

## Deploy
- **Frontend (Vercel)**: Deploy `/frontend` folder
- **Backend**: Deploy to Render/Heroku/GCP (Vercel does not run Java). Set MySQL (PlanetScale) & MongoDB Atlas URIs in `backend/src/main/resources/application.properties`.

