# 🏛️ Sabha Halls
### Community Hall Booking & Management System

<p align="center">
  **Discover. Check Availability. Book Smarter.**
</p>

<p align="center">
  A modern full-stack platform that simplifies community hall discovery, availability checking, and booking management with multilingual AI-powered voice assistance.
</p>

<p align="center">

  ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
  ![TypeScript](https://img.shields.io/badge/TypeScript-Enabled-3178C6?logo=typescript&logoColor=white)
  ![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white)
  ![Express](https://img.shields.io/badge/Express.js-Backend-000000?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
  ![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)

</p>

---

## 📖 About the Project

Finding a suitable community hall for weddings, celebrations, and other events can be time-consuming. Customers often need to contact multiple hall owners, manually check availability, compare facilities, and wait for responses.

**Sabha Halls** addresses this problem through a centralized digital platform that connects customers and administrators.

Customers can explore halls, view facilities, check availability, and submit booking requests. Administrators can manage halls, review booking requests, and organize maintenance schedules.

The platform also features an **AI-powered multilingual voice receptionist**, integrated using ElevenLabs Conversational AI, allowing customers to interact using Kannada, English, and Hindi.

## ✨ Key Features

### 👥 Customer Portal
- 🔐 User registration and secure login.
- 🏠 Personalized customer dashboard.
- 🔍 Browse and discover community halls.
- 🖼️ View hall details, images, and facilities.
- 📅 Check hall availability.
- 📝 Submit booking requests.
- 📋 View booking history and request status.

### 🛡️ Administrator Dashboard
- 📊 Centralized administration dashboard.
- 🏛️ Add, update, and manage community halls.
- 📥 View incoming booking requests.
- ✅ Approve or reject booking requests.
- 🔧 Schedule and manage maintenance periods.
- 📈 Monitor booking information and reports.

### 🤖 AI-Powered Multilingual Voice Receptionist

A key feature of Sabha Halls is its voice-based AI receptionist, powered by **ElevenLabs Conversational AI**.

**Supported languages:**
- 🇮🇳 Kannada
- 🇬🇧 English
- 🇮🇳 Hindi

**Capabilities:**
- 🎙️ Natural voice-based conversations.
- 💬 Answers questions about community halls.
- 🔎 Searches halls using backend API integration.
- 📅 Checks hall availability using real backend data.
- 🗣️ Provides spoken responses in supported languages.

**How the AI receptionist works:**

1. Customer asks a question through voice.
2. ElevenLabs AI processes the customer's request.
3. The agent identifies the customer's intent.
4. It invokes the appropriate configured API tool.
5. The Express backend processes the request.
6. Prisma retrieves the required information from PostgreSQL.
7. The result is returned to the AI agent.
8. The AI communicates the result through voice.

**Currently configured API tools:**
- `search_halls` – Searches for community halls.
- `check_hall_availability` – Retrieves hall availability information.

> **Note:** The AI receptionist is currently information-only. It can answer questions, search halls, and check availability. It does not submit booking requests, create bookings, or confirm reservations. Customers use the regular website booking workflow.

---

## 🔄 System Workflow

### 1. Customer Booking Workflow

The following diagram illustrates the customer journey through Sabha Halls.

```mermaid
flowchart TD
    A([Start]) --> B[Visit Sabha Halls]
    B --> C{Registered User?}
    C -->|No| D[Create Account]
    D --> E[Login]
    C -->|Yes| E
    E --> F[Customer Dashboard]
    F --> G[Explore Community Halls]
    G --> H[View Hall Details]
    H --> I[Check Availability]
    I --> J{Suitable Slot Available?}
    J -->|No| G
    J -->|Yes| K[Submit Booking Request]
    K --> L[Request Saved in Database]
    L --> M[Wait for Admin Review]
    M --> N{Admin Decision}
    N -->|Approved| O[Booking Request Approved]
    N -->|Rejected| P[Booking Request Rejected]
    O --> Q[View Updated Status]
    P --> Q
    Q --> R([End])
```

### 2. Administrator Workflow

```mermaid
flowchart TD
    A([Admin Login]) --> B[Admin Dashboard]
    B --> C{Choose Operation}
    C --> D[Manage Halls]
    C --> E[Review Booking Requests]
    C --> F[Manage Maintenance]
    C --> G[View Reports]
    D --> H[Add / Update Hall Information]
    E --> I[Review Customer Request]
    I --> J{Approve or Reject?}
    J -->|Approve| K[Update Request Status]
    J -->|Reject| K
    F --> L[Schedule Maintenance]
    G --> M[Review Booking Information]
    H --> N([Complete])
    K --> N
    L --> N
    M --> N
```

### 3. AI Voice Receptionist Workflow

```mermaid
flowchart TD
    A([Customer Speaks]) --> B[ElevenLabs AI Receptionist]
    B --> C[Understand Customer Intent]
    C --> D{Customer Request}
    D -->|Search Halls| E[search_halls API]
    D -->|Check Availability| F[check_hall_availability API]
    E --> G[Express Backend]
    F --> G
    G --> H[Prisma ORM]
    H --> I[(PostgreSQL Database)]
    I --> J[Return Information]
    J --> K[AI Generates Voice Response]
    K --> L([Customer Receives Answer])
```

### 4. Overall System Architecture

```mermaid
flowchart TB
    subgraph Users
        A[Customer]
        B[Administrator]
    end

    subgraph Frontend
        C[React + TypeScript + Vite]
    end

    subgraph Backend
        D[Node.js + Express.js]
        E[Authentication & Business Logic]
        F[Prisma ORM]
    end

    subgraph Database
        G[(PostgreSQL - Supabase)]
    end

    subgraph AI
        H[ElevenLabs Conversational AI]
        I[Configured Backend API Tools]
    end

    A --> C
    B --> C
    C <-->|HTTP / JSON| D
    D --> E
    E --> F
    F <--> G

    A <-->|Voice Interaction| H
    H --> I
    I --> D
```

---

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| UI & Animation | Lucide React, Framer Motion |
| Charts | Recharts |
| Backend | Node.js, Express.js, TypeScript |
| ORM | Prisma |
| Database | PostgreSQL |
| Database Hosting | Supabase |
| Authentication | JWT, bcryptjs |
| AI Integration | ElevenLabs Conversational AI |
| Frontend Deployment | Netlify |
| Backend Deployment | Render |

---

## 🏗️ Application Architecture

Sabha Halls follows a three-tier application architecture.

| Layer | Responsibility |
|---|---|
| Presentation Layer | Displays the user interface and handles customer/admin interactions. |
| Application Layer | Handles API requests, authentication, validation, and business logic. |
| Data Layer | Stores and retrieves application data through PostgreSQL. |

**Request-response flow:**

1. React sends an HTTP request.
2. Express receives and routes the request.
3. Backend business logic processes it.
4. Prisma communicates with PostgreSQL.
5. PostgreSQL returns the requested records.
6. Express sends an HTTP response.
7. React updates the user interface.

---

## 🗂️ Project Structure

```text
community-hall-booking-system/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── assets/
│   │   └── ...
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── ...
│   ├── prisma/
│   ├── package.json
│   └── tsconfig.json
│
├── docs/
│
├── docker-compose.yml
│
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### 📌 Prerequisites

Install the following tools:

- Node.js
- npm
- Git
- PostgreSQL or a configured Supabase database

### 1️⃣ Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd community-hall-booking-system
```

### 2️⃣ Configure the Backend

```bash
cd backend
npm install
```

Configure the environment variables required by your backend.

Example:

```env
DATABASE_URL=YOUR_DATABASE_CONNECTION_STRING
JWT_SECRET=YOUR_JWT_SECRET
```

Add other required variables from your backend environment example file, including any AI integration credentials.

Generate the Prisma Client and run the database migrations using the scripts and migration instructions provided in the backend.

Start the backend using its configured development script in `package.json`.

### 3️⃣ Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4️⃣ Access the Application

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

The URLs above assume the default local development ports are configured.

---

## 🔐 Security & Access Control

Sabha Halls incorporates security mechanisms such as:

- 🔒 Password hashing using bcryptjs.
- 🔑 JWT-based authentication.
- 👤 Role-based access control.
- 🛡️ Protected backend API routes.
- ⚙️ Environment-based configuration for sensitive credentials.

---

## 🚀 Deployment

The application uses the following deployment services:

| Service | Platform |
|---|---|
| Frontend Hosting | Netlify |
| Backend Hosting | Render |
| Database Hosting | Supabase PostgreSQL |

Deployment configuration and environment variables must be maintained separately for development and production.

---

## 🔮 Future Enhancements

Potential improvements for future versions include:

- 💳 Online payment gateway integration.
- 📧 Email and SMS notifications.
- 🤖 AI-assisted booking request submission.
- 🔐 Improved protection against simultaneous booking requests.
- 📊 Advanced analytics and reporting.
- 🌐 Additional language support.
- 📅 Calendar integration and enhanced scheduling.

---

## 🎯 Project Objectives

- Simplify community hall discovery and booking.
- Reduce manual communication between customers and hall administrators.
- Provide centralized hall and booking management.
- Improve customer accessibility through multilingual voice interaction.
- Streamline administrative operations.

---

## 👨‍💻 Project Information

| Field | Details |
|---|---|
| Project Name | Sabha Halls |
| Project Category | Full-Stack Web Application |
| Domain | Community Hall Management |
| Frontend | React + TypeScript |
| Backend | Node.js + Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| AI Integration | ElevenLabs Conversational AI |
| Deployment | Netlify, Render, Supabase |

---

## 🤝 Contributions

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 📜 License

This project is developed for educational and demonstration purposes. Add a suitable open-source license if you intend to distribute or accept external contributions under specific terms.

---

<p align="center">

  **🏛️ Sabha Halls**

  *Making Community Hall Discovery Simpler, Smarter, and More Accessible.*

</p>
