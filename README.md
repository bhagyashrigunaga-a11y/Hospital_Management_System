# Hospital Management System

A full-stack web application designed to simplify and manage hospital operations through a centralized platform. The system provides dedicated modules for administrators, doctors, and patients to manage hospital activities efficiently.

## Features

- **Admin Dashboard:** Centralized dashboard to monitor hospital activities.
- **Doctor Management:** Manage doctor information and profiles.
- **Patient Management:** Maintain and manage patient records.
- **Appointment Management:** Organize and manage patient appointments.
- **Billing Management:** Handle hospital billing information.
- **Inventory Management:** Manage hospital inventory and stock.
- **Laboratory Management:** Organize laboratory-related activities.
- **Pharmacy Management:** Manage medicines and pharmacy records.
- **Prescription Management:** Create and manage prescriptions.
- **Authentication:** Login interface for accessing the application.
- **User Profiles:** Manage user profile information.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Axios
- Chart.js

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Git and GitHub
- npm

## Project Structure

```text
Hospital_Management_System/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   ├── Appointments.jsx
│   │   │   ├── Billing.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Patients.jsx
│   │   │   ├── Inventory.jsx
│   │   │   ├── Laboratory.jsx
│   │   │   ├── Pharmacy.jsx
│   │   │   ├── Prescriptions.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Profile.jsx
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/bhagyashrigunaga-a11y/Hospital_Management_System.git
```

### 2. Navigate to the Project Folder

```bash
cd Hospital_Management_System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server directory and configure your database connection and required environment variables.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Keep your environment variables private. Never upload your `.env` file to GitHub.

### 5. Run the Application

Start the development environment using:

```bash
npm run dev
```

If the root development script is unavailable, start the client and server separately using their respective npm scripts.

## Application Modules

| Module | Description |
|---|---|
| Admin Dashboard | Hospital administration |
| Doctors | Doctor information management |
| Patients | Patient record management |
| Appointments | Appointment management |
| Billing | Billing operations |
| Inventory | Stock management |
| Laboratory | Laboratory operations |
| Pharmacy | Medicine management |
| Prescriptions | Prescription records |
| Profile | User profile management |

## Future Enhancements

- Online appointment booking.
- Improved reporting and analytics.
- Enhanced authentication and role-based access.
- Better patient record management.
- Improved application security.
- Deployment to a cloud platform.

## Author

**Bhagyashri Gunaga**

B.Tech, Computer Science and Engineering

## GitHub Repository

[Hospital Management System](https://github.com/bhagyashrigunaga-a11y/Hospital_Management_System)

---

**Note:** This project is developed for learning and academic purposes.
