# Lab 07: GitHub Repository Setup — Pharmacy Management System

## 1. Objective
The objective of this lab is to initialize a Git repository for the **Pharmacy Management System**, organize the project folder structure, configure `.gitignore` and `README.md`, and push the initial project baseline to GitHub.

## 2. Project Technology Stack
* **Frontend:** React.js, CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas with Mongoose ODM
* **Security & Auth:** JSON Web Tokens (JWT), Bcrypt password hashing
* **Version Control:** Git & GitHub

## 3. Recommended Repository Folder Structure
```text
pharmacy-management-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── medicineController.js
│   │   └── dispensingController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Medicine.js
│   │   └── DispensingRecord.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── medicineRoutes.js
│   │   └── dispensingRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── MedicineForm.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Inventory.jsx
│   │   │   └── Dispensing.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── docs/
│   ├── Lab-07-GitHub-Repository.md
│   ├── Lab-08-Backend-Development.md
│   ├── Lab-09-Frontend-Development.md
│   └── Lab-10-Integration-and-Testing.md
├── .gitignore
└── README.md
```

## 4. Essential `.gitignore` Configuration
Create a `.gitignore` file in the root directory so sensitive credentials and dependencies are never committed:
```gitignore
node_modules/
.env
build/
dist/
.DS_Store
```

## 5. Git Commands to Initialize and Push to GitHub
```bash
# 1. Initialize local repository
git init

# 2. Check status and stage project files
git status
git add .

# 3. Create initial commit
git commit -m "Lab 07: Initialize Pharmacy Management System repository structure"

# 4. Link remote GitHub repository and push
git branch -M main
git remote add origin https://github.com/<your-username>/pharmacy-management-system.git
git push -u origin main
```

## 6. Lab Verification Checklist
* [x] Public/Private repository named `pharmacy-management-system` created on GitHub.
* [x] Clear `README.md` describing project overview, actors (Administrator, Pharmacist, Cashier), and setup steps.
* [x] `.env` and `node_modules` properly excluded via `.gitignore`.
