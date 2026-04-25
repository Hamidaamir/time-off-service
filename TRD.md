# Technical Requirement Document (TRD)

## Time-Off Microservice – ReadyOn

---

## 1. Overview

The Time-Off Microservice is designed to manage the lifecycle of employee leave requests while maintaining balance integrity with an external Human Capital Management (HCM) system such as Workday or SAP.

ReadyOn acts as the primary user-facing platform for employees and managers, while the HCM system remains the **source of truth** for employment and leave balance data.

---

## 2. Problem Statement

The system must handle consistency between:

- ReadyOn (request system)
- HCM (source of truth)

Challenges include:

- Stale balances
- Race conditions
- Double deductions
- Independent updates from HCM

---

## 3. Functional Requirements

### 3.1 Balance Management

- Store per-employee per-location balance
- Return latest balance
- Maintain sync timestamp
- Support HCM refresh

---

### 3.2 Time-Off Request Lifecycle

- Create request
- Validate balance
- Store request
- Approve / Reject / Cancel

**Statuses:**

- `PENDING`
- `APPROVED`
- `REJECTED`
- `CANCELLED`

---

### 3.3 HCM Sync

- Validate via real-time API
- Handle errors from HCM
- Reconcile mismatches

---

### 3.4 Batch Sync

- Receive full balance dataset
- Upsert records
- Maintain consistency

---

## 4. Non-Functional Requirements

- API response < 300ms (local DB)
- SQLite for lightweight storage
- Defensive validation before external calls
- Modular NestJS architecture
- Unit + integration + e2e tests

---

## 5. Architecture

```
Employee / Manager
       ↓
Time-Off Microservice (NestJS)
       ↓
SQLite Local Cache
       ↓
HCM System (Source of Truth)
```

---

## 6. Data Model

### `balances`

| Field          | Type     |
| -------------- | -------- |
| id             | integer  |
| employee_id    | string   |
| location_id    | string   |
| available_days | integer  |
| version        | integer  |
| last_synced_at | datetime |

**Unique:** `(employee_id, location_id)`

---

### `time_off_requests`

| Field          | Type     |
| -------------- | -------- |
| id             | integer  |
| employee_id    | string   |
| location_id    | string   |
| requested_days | integer  |
| status         | string   |
| created_at     | datetime |

---

## 7. API Endpoints

### Balance APIs

```http
GET /balances/:employeeId/:locationId
```

### Time-Off APIs

```http
POST   /time-off-requests
GET    /time-off-requests/:id
PATCH  /time-off-requests/:id/approve
PATCH  /time-off-requests/:id/reject
PATCH  /time-off-requests/:id/cancel
```

### HCM Sync APIs

```http
POST /sync/realtime
POST /sync/batch
POST /sync/reconcile
```

---

## 8. Business Flow

1. Validate local balance
2. Validate with HCM
3. Deduct balance
4. Store request
5. Return response

---

## 9. Defensive Strategy

1. Local validation first
2. External HCM validation second

---

## 10. Concurrency Handling

Uses **optimistic locking**:

```sql
WHERE version = expected_version
```

If mismatch:

- Reject request
- Retry with latest data

---

## 11. Alternatives Considered

**HCM-only**

- Slow
- Unreliable UX

**Local-only**

- Inconsistent with HCM

**Final — Hybrid Model**

- HCM = source of truth
- Local DB = cache

---

## 12. Testing Strategy

- Unit tests
- Integration tests
- E2E tests
- Mock HCM tests

---

## 13. Risks

| Risk            | Mitigation               |
| --------------- | ------------------------ |
| Stale cache     | Batch sync               |
| Race conditions | Optimistic lock          |
| HCM downtime    | Retry logic + audit logs |

---

## 14. Future Improvements

- PostgreSQL migration
- Redis caching
- Kafka event system
- Audit dashboard
