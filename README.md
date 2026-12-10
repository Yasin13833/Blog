# 🚀 Blog – Full-Stack Product Management Platform

A modern full-stack platform for showcasing and managing products, brands, and categories. Built with React, Node.js, Express, and MongoDB, featuring a multilingual public website and a dedicated admin dashboard.

---

## ✨ Features

- 🌍 Multilingual support (Persian, English, and Arabic)
- 📱 Fully responsive user interface
- 🛍️ Product catalog and detailed product pages
- 🗂️ Product categories and brand management
- 🔐 Secure authentication with JWT
- 👤 Role-based access control
- 🖼️ Image and media uploads
- 🔎 Product search and filtering
- 📄 Pagination and sorting
- ⚡ RESTful API architecture
- 📚 API documentation with Swagger
- 🛡️ Centralized error handling and request validation

---

## 🛠️ Tech Stack

### 🎨 Front-End
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

### ⚙️ Back-End
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

### 🖥️ Dashboard
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### 🔧 Tools & Libraries

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![i18next](https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white)

---

## 📁 Project Structure

```text
Blog/
│
├── Front/          # Public website
│
├── Dashboard/      # Admin dashboard
│
├── Back/           # Back-End API
│
└── README.md
```

---

## 🐳 Deploy with Docker

The project ships with Docker images, a Caddy HTTPS proxy and a GitHub Actions pipeline.

```bash
cp .env.example .env    # set domains, JWT_SECRET and the admin password
docker compose up -d --build
docker compose exec api node Scripts/seed.js
```

See [DEPLOY.md](DEPLOY.md) for the full server setup, DNS, GitHub secrets and backup steps.

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Yasin13833/Blog.git
cd Blog
```

### 2. Back-End

```bash
cd Back
npm install
npm run dev
```

### 3. Front-End

```bash
cd Front
npm install
npm run dev
```

### 4. Dashboard

```bash
cd Dashboard
npm install
npm run dev
```

---

## 🌍 Supported Languages

| Language | Code |
|---|---|
| Persian | `fa` |
| English | `en` |
| Arabic | `ar` |

---

## 👨‍💻 Author

**Yasin**

[![GitHub](https://img.shields.io/badge/GitHub-Yasin13833-181717?style=for-the-badge&logo=github)](https://github.com/Yasin13833)

---

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>
