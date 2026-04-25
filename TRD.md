# Technical Requirement Document (TRD)

## Time-Off Microservice – ReadyOn

---

## 1. Overview

The Time-Off Microservice is designed to manage the lifecycle of employee leave requests while maintaining balance integrity with an external Human Capital Management (HCM) system such as Workday or SAP.

ReadyOn acts as the primary user-facing platform for employees and managers, while the HCM system remains the **source of truth** for employment and leave balance data.

The objective of this service is to provide:

- fast and accurate balance visibility
- instant feedback on time-off requests
- strong consistency with HCM
- defensive validation against invalid requests
- support for both real-time and batch synchronization

---

## 2. Problem Statement

The key challenge is maintaining consistency between two systems that can both affect employee leave balances.

Examples include:

- employee submits leave request from ReadyOn
- HCM independently updates balances
- anniversary bonus allocations
- yearly balance refresh
- admin-side manual updates

This creates risks such as:

- stale balances
- race conditions
- double deductions
- insufficient balance approvals
- inconsistent manager approvals

---

## 3. Functional Requirements

### 3.1 Balance Management

The system must:

- store per-employee per-location balance
- return latest available balance
- maintain last sync timestamp
- support balance refresh from HCM

---

### 3.2 Time-Off Request Lifecycle

The system must support:

- create request
- validate request balance
- update local cached balance
- store request status
- approve request
- reject request
- cancel request

Possible statuses:

- PENDING
- APPROVED
- REJECTED
- CANCELLED

---

### 3.3 HCM Real-Time Sync

The system must integrate with HCM real-time APIs to:

- validate leave balance
- deduct leave balance
- handle HCM-side validation errors
- reconcile discrepancies

---

### 3.4 HCM Batch Sync

The system must support batch synchronization endpoint where HCM sends the full corpus of balances.

This includes:

- upsert balances
- update stale records
- create audit logs
- preserve data consistency

---

## 4. Non Functional Requirements

### Performance

- API response under 300ms for local reads
- efficient SQLite queries using unique constraints

### Consistency

- HCM remains source of truth
- local cache used for fast access
- eventual consistency through batch sync

### Reliability

- defensive checks before external API calls
- graceful error handling
- retry-safe operations

### Scalability

- modular NestJS architecture
- repository-service-controller pattern
- future migration path to PostgreSQL

### Testability

- unit tests
- integration tests
- end-to-end tests
- mock HCM simulation

---

## 5. Architecture Design

### System Design

ReadyOn acts as a caching and request-processing layer.

```text
Employee / Manager
       |
       v
ReadyOn Time-Off Microservice
       |
       v
SQLite Local Cache
       |
       v
External HCM (Source of Truth)
```

---

## 6. Data Model

### balances table

| Column         | Type     |
| -------------- | -------- |
| id             | integer  |
| employee_id    | string   |
| location_id    | string   |
| available_days | integer  |
| version        | integer  |
| last_synced_at | datetime |

Unique key:

(employee_id, location_id)

---

### time_off_requests table

| Column         | Type     |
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

---

### Time Off APIs

```http
POST /time-off-requests
GET /time-off-requests/:id
PATCH /time-off-requests/:id/approve
PATCH /time-off-requests/:id/reject
PATCH /time-off-requests/:id/cancel
```

---

### HCM Sync APIs

```http
POST /sync/realtime
POST /sync/batch
POST /sync/reconcile
```

---

## 8. Business Logic Flow

### Create Request Flow

1. Validate local cached balance
2. Validate against HCM
3. Deduct from HCM
4. Update local cache
5. Create request record
6. Return success response

---

## 9. Defensive Strategy

The service performs **double validation**:

### Local Defensive Validation

Check local cached balance first.

### External Validation

Validate against HCM real-time API.

This protects against:

- stale local data
- invalid dimension combinations
- unexpected HCM failures

---

## 10. Concurrency Handling

To prevent double deduction and race conditions, the service uses **optimistic locking**.

A version column is maintained.

Balance updates only succeed if:

```sql
WHERE version = expected_version
```

If version mismatch occurs:

- reject request
- retry operation
- re-fetch latest balance

---

## 11. Alternatives Considered

### Alternative 1: HCM-only reads

Every request directly hits HCM.

Rejected because:

- slow UX
- external dependency latency
- poor employee experience

---

### Alternative 2: Local DB only

Use local DB as source of truth.

Rejected because:

- HCM updates independently
- risk of stale data
- loss of integrity

---

### Final Decision

Hybrid architecture:

- HCM = source of truth
- local DB = cached projection

This provides best balance between speed and consistency.

---

## 12. Testing Strategy

### Unit Tests

- service validation
- insufficient balance
- invalid location
- version mismatch

### Integration Tests

- database persistence
- repository operations
- transaction flow

### E2E Tests

- API endpoints
- request lifecycle
- batch sync

### Mock HCM Tests

- successful validation
- insufficient balance
- independent balance changes
- batch refresh scenarios

---

## 13. Risks

- stale balance cache
- race conditions
- HCM downtime
- sync failures

Mitigation:

- retries
- audit logs
- periodic batch sync
- version locking

---

## 14. Future Improvements

- PostgreSQL migration
- Redis caching
- Kafka event-driven sync
- audit dashboard
- request approval workflow
