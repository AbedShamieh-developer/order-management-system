# Order Management System

A well-structured TypeScript backend project demonstrating strong fundamentals in software engineering, including **SOLID principles**, clean architecture, testing, and structured logging.

This project is designed to showcase how to build a maintainable and scalable system from scratch using best practices.

---

## 🚀 Overview

The Order Management System allows you to manage orders, validate inputs, and compute business metrics such as revenue and average purchase value.

More importantly, it is built to reflect **real-world backend design patterns** used in professional environments.

---

## ✨ Key Features

* Add and remove orders
* Validate item names and price constraints
* Retrieve all orders or a specific order by ID
* Calculate total revenue
* Calculate average buy power
* Structured logging with different log levels
* Full unit test coverage using Jest

---

## 🧠 Software Engineering Principles

This project emphasizes **clean architecture and SOLID principles**:

### ✅ Single Responsibility Principle (SRP)

* Validators handle only validation logic
* Repository handles data storage
* Service layer handles business logic

### ✅ Open/Closed Principle (OCP)

* Validators are extensible without modifying existing code

### ✅ Liskov Substitution Principle (LSP)

* Validators follow a common interface and can be swapped safely

### ✅ Interface Segregation Principle (ISP)

* Small, focused interfaces for validators and services

### ✅ Dependency Inversion Principle (DIP)

* High-level modules depend on abstractions, not concrete implementations

---

## 🏗 Project Structure

```
src/
  modules/
    order/
      services/        # Business logic (OrderManagement)
      repositories/    # Data handling (in-memory storage)
      validators/      # Validation logic (price, item name, etc.)
      tests/           # Unit tests
  logger/              # Winston logging configuration
```

This modular structure ensures **scalability, maintainability, and testability**.

---

## 🧾 Example Usage

```ts
const orderService = new OrderManagement();

orderService.addOrder("chocolate", 25);
orderService.addOrder("cake", 15);

console.log(orderService.getAllOrders());
console.log(orderService.calculateRevenue());
```

---

## 📊 Logging

This project uses **Winston** for structured logging:

* `info` → successful operations
* `warn` → validation issues
* `error` → failures and exceptions

Each log includes:

* timestamp
* message
* optional metadata (e.g., stack trace)

This approach reflects **production-grade observability practices**.

---

## 🧪 Testing

The project includes comprehensive unit tests using **Jest**:

* Validator tests (input validation)
* Service tests (business logic)
* Repository tests (data handling)

Run tests with:

```bash
npm test
```

All components are tested in isolation to ensure **reliability and correctness**.

---

## ⚙️ Tech Stack

* TypeScript
* Node.js
* Jest (testing)
* Winston (logging)

---

## 📦 Scripts

* `npm run build` → Compile TypeScript into `build/`
* `npm start` → Run compiled application
* `npm run dev` → Run in development mode
* `npm test` → Execute test suite

---

## 🚀 Getting Started

```bash
npm install
npm run build
npm start
```

---

## 🔮 Future Improvements

* Add REST API layer (Express)
* Integrate database (PostgreSQL / MongoDB)
* Add request validation middleware
* Implement authentication & authorization
* Enhance logging (file transport, monitoring integration)

---

## 🎯 Purpose

This project is intentionally designed to demonstrate:

* Strong understanding of **software architecture**
* Practical application of **SOLID principles**
* Clean and maintainable code organization
* Professional use of **logging and testing tools**

It serves as a solid foundation for building **production-ready backend systems**.
