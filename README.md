# Time-Off Microservice – ReadyOn

A NestJS-based microservice for managing employee time-off requests with balance validation and synchronization concepts inspired by external HCM systems.

---

## Tech Stack

- NestJS
- TypeORM
- SQLite
- Jest
- Supertest

---

## Project Structure

src/
├── config/
├── modules/
│ ├── balance/
│ ├── time-off-request/
│ └── hcm-sync/

test/
├── e2e/
├── integration/
├── unit/

---

## Features

- Time-off request creation
- Employee balance validation
- Local balance storage using SQLite
- Mock HCM validation endpoint
- Defensive checks for insufficient balance
- Basic version tracking for balance updates
- Unit, integration, and e2e test coverage

---

## Installation

````bash
npm install
Run Project
npm run start:dev

Server runs on:

http://localhost:3000
Run Tests
npm run test
npm run test:e2e
npm run test:cov
Main Endpoints
Create Request
POST /time-off-requests

Payload:

{
  "employeeId": "EMP001",
  "locationId": "LOC001",
  "requestedDays": 2
}
Get Balance
GET /balances/:employeeId/:locationId
Seed Balance (for testing)
POST /balances/seed
Mock HCM Validation
GET /mock-hcm/validate?days=2
Design Decisions
HCM is treated as external source of truth (mocked in this project)
SQLite used as local cache for simplicity
Defensive validation before processing requests
Modular NestJS architecture (separation of concerns)
Service-layer business logic for maintainability
Testing Coverage

The project includes:

unit tests
integration tests
e2e tests
mock HCM test endpoints
Documentation

Detailed technical design available in:

docs/TRD.md
Future Improvements
PostgreSQL support
Redis caching
message queue sync
proper optimistic locking using version checks
audit trail system
Docker containerization
CI/CD pipeline using GitHub Actions

---

# 🚨 What was wrong (important learning)

You had this mistake:

```md
## Installation

```bash
npm install

Run Project
npm run start:dev


### Problem:
- You never closed the `bash` block properly
- So Markdown engine thought everything is still inside code

---

#

Always follow:

```md
```bash
command
````
