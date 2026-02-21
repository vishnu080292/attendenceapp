# Attendance Management System

A full-stack Attendance Management System built with **PHP 8.4**, **MySQL 8**, **Docker**, and **Kubernetes (Minikube)**.

This project demonstrates REST API design, containerization, persistent storage, and Kubernetes deployment.

---

## 🚀 Tech Stack

- **Backend:** PHP 8.4 (Apache)
- **Database:** MySQL 8
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Containerization:** Docker
- **Orchestration:** Kubernetes (Minikube)
- **Version Control:** Git + GitHub

---

## 📌 Features

- Add Employees
- Mark Attendance (Present / Absent)
- View Attendance by Date
- Delete Attendance Records
- Persistent Database (PVC)
- REST-style Routing using Apache Rewrite
- Kubernetes Deployment + Services

---

## 🏗 Architecture Overview
Browser
↓
Kubernetes Service (NodePort)
↓
PHP 8.4 + Apache Pod
↓
MySQL Pod (Persistent Volume Claim)


---

## 📂 Project Structure


attendance-app/
│
├── Dockerfile
├── index.php
├── db.php
├── home.html
├── script.js
├── style.css
│
└── minikube/
├── mysql-pvc.yaml
├── mysql-deployment.yaml
├── mysql-service.yaml
├── app-deployment.yaml
└── app-service.yaml


---

## ⚙️ Database Schema

### Employees Table

```sql
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Attendance Table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    status ENUM('Present','Absent') NOT NULL,
    attendance_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);
🐳 Run Locally with Minikube
1️⃣ Start Minikube
minikube start
2️⃣ Use Minikube Docker
eval $(minikube docker-env)
3️⃣ Build Docker Image
docker build -t attendance-app:latest .
4️⃣ Deploy to Kubernetes
kubectl apply -f minikube/mysql-pvc.yaml
kubectl apply -f minikube/mysql-deployment.yaml
kubectl apply -f minikube/mysql-service.yaml
kubectl apply -f minikube/app-deployment.yaml
kubectl apply -f minikube/app-service.yaml
5️⃣ Access the Application
kubectl port-forward service/attendance-service 8080:80

Open:

http://localhost:8080
🔍 API Endpoints
Method	Endpoint	Description
GET	/employees	List all employees
POST	/employees	Add employee
GET	/attendance?date=YYYY-MM-DD	Get attendance for date
POST	/attendance	Mark attendance
DELETE	/attendance/{id}	Delete attendance record
🛠 Troubleshooting

If service not reachable → run port-forward

If image not updating → rebuild with --no-cache

If DB not persisting → check PVC status

If routes fail → ensure Apache rewrite enabled
