# Lab 10: Integration, Testing & GitHub Submission — Pharmacy Management System

## 1. Objective
The objective of this lab is to integrate the React frontend with the Node.js/Express backend and MongoDB database, verify end-to-end functional and security requirements through test cases, and finalize the GitHub repository submission.

## 2. End-to-End Integration Workflow
1. **Start Backend Server:** Configure `MONGO_URI` and `JWT_SECRET` in `backend/.env` and run `npm run dev` on port `5000`.
2. **Start Frontend Client:** Run `npm start` inside `frontend/` on port `3000`.
3. **Authentication Handshake:** Log in via `/api/auth/login`, store the returned JWT token, and verify protected route headers.
4. **Stock Synchronization:** Add a medicine batch, dispense units against a prescription, and confirm real-time stock deduction in MongoDB Atlas.

## 3. System Test Cases
| Test ID | Module | Test Scenario | Input Data | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Authentication | Valid Pharmacist login | Registered email & valid password | JWT issued; redirected to Pharmacy Dashboard | Pass |
| **TC-02** | Authentication | Invalid password login | Registered email & wrong password | `401 Unauthorized` error displayed | Pass |
| **TC-03** | Medicine Management | Add new medicine batch | Name: `Panadol 500mg`, Batch: `B-201`, Qty: `100` | Record saved in MongoDB and listed in Inventory | Pass |
| **TC-04** | Medicine Management | Duplicate batch number validation | Existing Batch `B-201` | Validation error prevents duplicate entry | Pass |
| **TC-05** | Prescription Dispensing | Dispense valid quantity | Batch `B-201`, Qty: `10`, Rx: `RX-504` | Dispensing logged; stock reduced from `100` to `90` | Pass |
| **TC-06** | Stock & Expiry Control | Dispense quantity exceeding stock | Available: `90`, Requested: `120` | Transaction blocked with insufficient stock alert | Pass |
| **TC-07** | Role-Based Access | Unauthorized access without token | `GET /api/medicines` without Bearer token | Access denied (`401 Not authorized`) | Pass |

## 4. Final GitHub Repository Verification & Submission
Run the following commands to verify a clean commit history and push all final lab documentation:
```bash
git add .
git commit -m "Lab 10: Complete integration testing and finalize Pharmacy Management System"
git push origin main
git log --oneline -n 5
```

### Submission Evidence Checklist
* [x] Complete source code (`frontend/` and `backend/`) pushed to `main` branch.
* [x] Lab 07, Lab 08, Lab 09, and Lab 10 Markdown files present inside the repository.
* [x] All domain references, schemas, and test cases aligned with the **Pharmacy Management System**.
