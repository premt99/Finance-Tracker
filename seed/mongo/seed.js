// Seed for MongoDB
// Usage: mongo --host localhost --port 27017 finance_logs seed.js
db = db.getSiblingDB('finance_logs');

db.user_logs.drop();
db.user_logs.insertMany([
  { userId: 1, action: 'register', ts: new Date('2025-08-01T09:30:00Z') },
  { userId: 1, action: 'login', ts: new Date('2025-08-02T08:00:00Z') },
  { userId: 2, action: 'register', ts: new Date('2025-08-03T10:00:00Z') }
]);

db.monthly_summaries.drop();
db.monthly_summaries.insertOne({
  userId: 1,
  year: 2025, month: 8,
  income: 75000.00, expense: 2500.00, net: 72500.00,
  generatedAt: new Date()
});
print('Mongo seed completed');
