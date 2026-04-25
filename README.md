# Time-Off Microservice – ReadyOn

A production-grade NestJS microservice for managing employee time-off requests with balance synchronization against an external HCM system.

---

## Tech Stack

- NestJS
- TypeORM
- SQLite
- Jest
- Supertest

---

## Project Structure

```text
src/
├── common/
├── config/
├── modules/
│   ├── balance/
│   ├── time-off-request/
│   └── hcm-sync/
```

---

## Features

- time-off request creation
- balance validation
- local cache management
- HCM real-time sync
- batch sync endpoint
- optimistic locking
- defensive balance checks
- unit + integration + e2e tests

---

## Installation

```bash
npm install
```

---

## Run Project

```bash
npm run start:dev
```

Server runs on:

```text
http://localhost:3000
```

---

## Run Tests

```bash
npm run test
npm run test:e2e
npm run test:cov
```

---

## Main Endpoints

### Create Request

```http
POST /time-off-requests
```

Payload:

```json
{
  "employeeId": "EMP001",
  "locationId": "LOC001",
  "requestedDays": 2
}
```

---

### Get Balance

```http
GET /balances/:employeeId/:locationId
```

---

### Batch Sync

```http
POST /sync/batch
```

---

## Design Decisions

- HCM is source of truth
- SQLite used as local cache
- defensive validation before HCM calls
- optimistic locking for concurrency protection

---

## Testing Coverage

The project includes:

- unit tests
- integration tests
- e2e tests
- mock HCM test endpoints

---

## Documentation

Detailed technical design available in:

```text
docs/TRD.md
```

---

## Future Improvements

- PostgreSQL support
- Redis caching
- message queue sync
- audit trail UI
