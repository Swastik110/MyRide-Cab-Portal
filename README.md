# 🚖 MyRide - Cab Booking Portal

A full-stack cab booking platform inspired by modern ride-hailing applications, enabling users to book rides in real time while allowing captains (drivers) to accept, manage, and complete ride requests seamlessly.

## ✨ Features

### User Features

* User Registration & Login
* Secure JWT Authentication
* Search Pickup & Destination Locations
* Real-Time Ride Booking
* Live Ride Tracking
* Ride Fare Estimation
* Ride Status Updates
* User Profile Management

### Captain Features

* Captain Registration & Login
* Vehicle Information Management
* Real-Time Ride Requests
* Accept/Reject Rides
* Live Location Sharing
* Ride Completion Workflow
* Captain Dashboard

### Real-Time Functionality

* Socket.IO Based Communication
* Instant Ride Notifications
* Live Captain Location Updates
* Real-Time Ride Status Tracking

---

## 🛠 Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* Socket.IO Client
* React Leaflet
* GSAP Animations
* Remix Icons

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* Socket.IO
* Bcrypt
* Express Validator
* Cookie Parser

---

## 🏗 System Architecture

```text
Frontend (React + Vite)
        │
        ▼
Backend (Node.js + Express)
        │
        ▼
MongoDB Atlas Database

Real-Time Communication
Frontend ↔ Socket.IO ↔ Backend
```

---

## 📂 Project Structure

```text
MyRide-Cab-Portal
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── components
│   │   ├── context
│   │   └── assets
│   │
│   └── package.json
│
├── Backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── services
│   ├── middlewares
│   ├── db
│   ├── socket.js
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

## 🔐 Authentication

The application uses:

* JWT (JSON Web Tokens)
* Password Hashing using Bcrypt
* Protected Routes
* Token Blacklisting on Logout

---

## 🚕 Ride Flow

### User Side

1. User logs in.
2. Selects pickup and destination.
3. System calculates fare.
4. Ride request is generated.
5. Nearby captains receive ride request.
6. Captain accepts the ride.
7. User receives ride confirmation.
8. Ride is tracked in real time.
9. Ride is completed successfully.

### Captain Side

1. Captain logs in.
2. Shares live location.
3. Receives ride request.
4. Accepts ride.
5. Navigates to passenger.
6. Starts ride.
7. Completes ride.
8. Ride status is updated instantly.

---

## 🌍 Maps & Location Services

The project integrates map and location services for:

* Geocoding
* Coordinate Conversion
* Location Search
* Route Calculation
* Live Tracking

---

## ⚡ Real-Time Features

Implemented using Socket.IO:

* User-Captain Communication
* Ride Notifications
* Live Location Updates
* Ride Status Synchronization

---

## 🚀 Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/MyRide-Cab-Portal.git

cd MyRide-Cab-Portal
```

### Backend Setup

```bash
cd Backend

npm install

npm start
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔧 Environment Variables

### Backend (.env)

```env
PORT=3000

DB_CONNECT=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_MAPS_API_KEY=your_api_key
```

### Frontend (.env)

```env
VITE_BASE_URL=http://localhost:3000
```

---

## 🔮 Future Enhancements

* Online Payments Integration
* Ride History
* Ratings & Reviews
* Admin Dashboard
* Push Notifications
* Trip Analytics
* Driver Verification System
* Surge Pricing

---

## 🧪 API Endpoints

### User APIs

* POST `/users/register`
* POST `/users/login`
* GET `/users/profile`
* GET `/users/logout`

### Captain APIs

* POST `/captains/register`
* POST `/captains/login`
* GET `/captains/profile`
* GET `/captains/logout`

### Ride APIs

* Create Ride
* Confirm Ride
* Start Ride
* Complete Ride

### Maps APIs

* Get Coordinates
* Search Locations
* Calculate Distance & Time

---

## 💡 Key Learning Outcomes

* Full Stack MERN Development
* JWT Authentication
* REST API Design
* Real-Time Communication using Socket.IO
* MongoDB Database Design
* State Management in React
* Location-Based Services
* Scalable Project Architecture

---

## 👨‍💻 Author

**Swastik Ojha**

* GitHub: https://github.com/Swastik110
* LinkedIn: https://www.linkedin.com/in/swastik-ojha-84612a296/

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

## 📄 License

This project is licensed under the MIT License.

Copyright (c) 2026 Swastik Ojha

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
