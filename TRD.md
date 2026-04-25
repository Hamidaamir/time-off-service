# Technical Requirement Document (TRD)

## Time-Off Microservice – ReadyOn

---

## 1. Overview

The Time-Off Microservice is designed to manage the lifecycle of employee leave requests while maintaining balance integrity with an external Human Capital Management (HCM) system such as Workday or SAP.

ReadyOn acts as the primary user-facing platform for employees and managers, while the HCM system remains the **source of truth** for employment and leave balance data.

The objective of this service is to provide:

- Fast and accurate balance visibility
- Instant feedback on time-off requests
- Strong consistency with HCM
- Defensive validation against invalid requests
- Support for both real-time and batch synchronization

---

## 2. Problem Statement

The key challenge is maintaining consistency between two systems that can both affect employee leave balances.

Examples include:

- Employee submits leave request from ReadyOn
- HCM independently updates balances
- Anniversary bonus allocations
- Yearly balance refresh
- Admin-side manual updates

This creates risks such as:

- Stale balances
- Race conditions
- Double deductions
- Insufficient balance approvals
- Inconsistent manager decisions

---

## 3. Functional Requirements

### 3.1 Balance Management

The system must:

- Store per-employee per-location balance
- Return latest available balance
- Maintain last sync timestamp
- Support balance refresh from HCM

---

### 3.2 Time-Off Request Lifecycle

The system must support:

- Create request
- Validate request balance
- Update local cached balance
- Store request status
- Approve request
- Reject request
- Cancel request

Possible statuses:

- PENDING
- APPROVED
- REJECTED
- CANCELLED

---

### 3.3 HCM Real-Time Sync

The system must integrate with HCM real-time APIs to:

- Validate leave balance
- Handle insufficient balance responses
- Handle HCM-side validation errors
- Reconcile discrepancies

---

### 3.4 HCM Batch Sync

The system must support batch synchronization where HCM sends the full corpus of balances.

This includes:

- Upsert balances
- Update stale records
- Create audit logs
- Preserve data consistency

---

## 4. Non Functional Requirements

### Performance

- API response under 300ms for local reads
- Efficient SQLite queries using unique constraints

### Consistency

- HCM remains source of truth
- Local cache used for fast access
- Eventual consistency via batch sync

### Reliability

- Defensive checks before external API calls
- Graceful error handling
- Retry-safe operations

### Scalability

- Modular NestJS architecture
- Repository-service-controller pattern
- Future migration path to PostgreSQL

### Testability

- Unit tests
- Integration tests
- End-to-end tests
- Mock HCM simulation

---

## 5. Architecture Design

### System Design

ReadyOn acts as a caching and request-processing layer.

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

**Unique Key:**

- (employee_id, location_id)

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


## Time Off APIs

POST /time-off-requests
GET /time-off-requests/:id
PATCH /time-off-requests/:id/approve
PATCH /time-off-requests/:id/reject
PATCH /time-off-requests/:id/cancel

HCM Sync APIs

POST /sync/realtime
POST /sync/batch
POST /sync/reconcile



8. Business Logic Flow

Create Request Flow

1. Validate local cached balance
2. Validate against HCM
3. Deduct from HCM (if applicable)
4. Update local cache
5. Create request record
6. Return success response


9. Defensive Strategy

The service performs double validation:

Local Validation
Check cached balance first

External Validation
Validate against HCM real-time API

This protects against:
Stale local data
Invalid dimension combinations
Unexpected HCM failures


10. Concurrency Handling

To prevent double deduction and race conditions, the service uses optimistic locking.

A version column is maintained.

Balance updates only succeed if:
WHERE version = expected_version


If version mismatch occurs:

Reject request
Retry operation
Re-fetch latest balance



11. Alternatives Considered
Alternative 1: HCM-only reads
Direct calls to HCM for every request

Rejected because:

High latency
External dependency risk
Poor UX

Alternative 2: Local DB only
Use only local database

Rejected because:

HCM updates independently
Risk of stale data
Data inconsistency
Final Decision

Hybrid approach:

HCM = source of truth
Local DB = cached projection


12. Testing Strategy
Unit Tests

Service validation logic
Balance checks
Edge cases

Integration Tests

Repository operations
Database persistence

E2E Tests

Full API lifecycle
Request creation flow

Mock HCM Tests

Success validation
Insufficient balance
External updates
Batch sync scenarios

13. Risks

Stale cache data
Race conditions
HCM downtime
Sync failures

Mitigation

Retry mechanisms
Audit logs
Batch sync reconciliation
Version-based locking

14. Future Improvements

PostgreSQL migration
Redis caching layer
Kafka-based event sync
Audit dashboard
Full approval workflow system
```
