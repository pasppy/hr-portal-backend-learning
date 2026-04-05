# 🏢 HR Portal Backend — Secure REST API with RBAC

A production-oriented backend system for an HR portal, designed with a strong focus on **security, modular architecture, and scalable API design**.
This project demonstrates real-world backend engineering practices including authentication, authorization, and attack mitigation.

---

## 🚀 Overview

This backend powers an HR management system by providing:

* Secure user authentication
* Role-based access control (RBAC)
* Protected API endpoints
* Robust middleware-driven architecture

Built to simulate **enterprise-level backend design patterns** used in real-world applications.

---

## ✨ Features

### 🔐 Authentication & Security

* JWT-based authentication
* Password hashing using secure algorithms
* Session protection and token validation

### 🛡 Authorization (RBAC)

* Role-based access control (Admin / User / etc.)
* Route-level permission handling
* Secure resource access enforcement

### ⚙️ Middleware Architecture

* Modular Express middleware design
* Input validation layer
* Centralized error handling
* Authorization middleware

### 🚫 Attack Protection

* Rate limiting to prevent abuse
* Failed login attempt tracking
* Protection against brute-force attacks

---

## 🧠 Key Concepts Implemented

* Stateless authentication using JWT
* Secure password storage (hashing + salting)
* Middleware chaining for clean architecture
* Separation of concerns (routes, controllers, services)
* Defensive backend programming

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Authentication:** JWT (JSON Web Tokens)
* **Security:** bcrypt (password hashing), rate limiting
* **Database:** MongoDB

---

## 🏗 Architecture Overview

```text
Client Request
      ↓
Route Handler
      ↓
Middleware Layer
  - Validation
  - Authentication
  - Authorization
      ↓
Controller Logic
      ↓
Database Interaction
      ↓
Response Sent
```

---

## 📂 Project Structure

```bash
/src
  /routes        → API route definitions
  /controllers   → Business logic
  /middleware    → Auth, validation, error handling
  /models        → Database schemas
  /utils         → Helper functions
```

---

## ⚙️ Environment Setup

Create a `.env` file:

```env
PORT=5001
MONGO_URI=database-url
JWT_SECRET=your-secret
```

---

## 🧪 Run Locally

```bash
npm install
npm start
```

---

## 🔐 Security Highlights

* Passwords are never stored in plain text
* JWT ensures stateless and secure sessions
* Rate limiting prevents API abuse
* Login attempt tracking reduces attack surface

---

## 📈 Future Improvements

* Refresh token mechanism
* OAuth (Google / GitHub login)
* Audit logs for admin actions
* API documentation (Swagger)
* Role hierarchy & permissions dashboard

---

## 💡 Key Learnings

* Designing secure authentication systems
* Implementing RBAC in real applications
* Building scalable middleware architecture
* Handling real-world security threats

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Make changes
4. Submit a pull request

---

## 📄 License

MIT License

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!

---

## 👨‍💻 Author

Built with focus on **backend engineering, security, and real-world system design**.

---
