# 🚀 Nginx Proxy to Multiple Docker Services

This project demonstrates how to use **Nginx** as a reverse proxy to route traffic to multiple backend applications running in Docker containers.

Nginx sits at the front and forwards requests to one of three Node.js applications (each running in its own container). This is a common pattern for load balancing, microservices, or serving multiple apps under a single domain.

---

## 🔧 How it Works

* **Nginx container** acts as the entry point.
* Incoming HTTP requests are routed based on either:

  * **Path-based routing** (e.g. `/8001` → App 1, `/8002` → App 2, `/8003` → App 3), or
  * **Load balancing** (distributing requests across multiple services).
* **Three Node.js containers** act as backend services and return simple responses.
* All containers communicate through a Docker network.

---

## 🛠️ Tech Stack

* **Docker** – containerization
* **Nginx** – reverse proxy & routing
* **Node.js (Express)** – lightweight backend services

---

## 📂 Project Structure

```
.
├── docker-compose.yml
├── Dockerfile
├── nginx
│   └── nginx.conf
├── index.html
├── styles.css
├── images
├── package.json
├── server.js
```

---

## ▶️ Getting Started

1. Clone this repo
2. Start the services:

   ```bash
   docker-compose up --build -d
   ```
3. Access your apps in the browser:

   * [http://localhost/8001](http://localhost/8001)
   * [http://localhost/8002](http://localhost/8002)
   * [http://localhost/8003](http://localhost/8003)

---

## 🌟 Why This Matters

* Learn how to configure Nginx as a reverse proxy.
* Understand routing between multiple containers.
* A foundation for scaling into real-world microservices setups.
