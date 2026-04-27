# Thriftyy – Clothing Rental Platform

> A modern, full-stack clothing rental marketplace built with the MERN stack. Rent premium outfits for weddings, parties, ethnic occasions, and designer events — without the permanent price tag.

![Thriftyy](https://img.shields.io/badge/MERN-Stack-a855f7?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge)

---

## ✨ Features

- 🔐 **JWT Authentication** — register, login, protected routes
- 👗 **Clothing Discovery** — filter by category, size, price; full-text search
- 📅 **Rental Booking** — date range picker with total price calculator
- 🚫 **Overlap Prevention** — no double bookings allowed (database-level validation)
- 📋 **Booking Management** — view active rentals, cancel bookings, history
- 👤 **User Dashboard** — profile overview, booking stats, active rentals
- 🛡️ **Admin Panel** — manage inventory, bookings, users; update booking statuses
- 📸 **Image Uploads** — built-in image upload for admin inventory (no more broken links)
- 🎬 **3D Background Carousel** — rotating 3D cylinder of featured outfits
- 🎬 **Framer Motion Animations** — page transitions, card reveals, smooth modals
- 📱 **Fully Responsive** — mobile-first design

---

## 🛠️ Tech Stack

| Layer       | Technology                              |
|-------------|----------------------------------------|
| Frontend    | React 18, Vite, React Router v6        |
| Styling     | Tailwind CSS, Framer Motion            |
| 3D          | React Three Fiber, @react-three/drei   |
| State       | Zustand (with persistence)             |
| HTTP Client | Axios                                  |
| Backend     | Node.js, Express.js                    |
| Database    | MongoDB Atlas, Mongoose                |
| Auth        | JWT, bcryptjs                          |
| Utilities   | date-fns, concurrently                 |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js **v18 or above** (check: `node -v`)
- A free MongoDB Atlas account ([cloud.mongodb.com](https://cloud.mongodb.com))
- npm

---

### Step 1: Clone the repository

```bash
git clone https://github.com/your-username/thriftyy.git
cd thriftyy
```

---

### Step 2: Install all dependencies

```bash
npm run install-all
```

This installs dependencies for the root, client, and server in one command.

---

### Step 3: Set up MongoDB Atlas

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free account and log in
3. Create a new **Cluster** (the M0 free tier is fine)
4. Go to **Database Access** → click **Add New Database User**
   - Username: `thriftyy`
   - Password: choose a strong password
   - Role: **Read and write to any database**
5. Go to **Network Access** → click **Add IP Address** → enter `0.0.0.0/0` (allows all IPs)
6. Go back to your cluster → click **Connect** → **Connect your application**
7. Copy the connection string — it looks like:
   ```
   mongodb+srv://thriftyy:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Replace `<password>` with your actual password and add `/thriftyy` before the `?`:
   ```
   mongodb+srv://thriftyy:yourpassword@cluster0.xxxxx.mongodb.net/thriftyy?retryWrites=true&w=majority
   ```

---

### Step 4: Configure environment variables

**Create `server/.env`** (copy from `server/.env.example`):

```env
PORT=5000
MONGO_URI=paste_your_mongodb_atlas_uri_here
JWT_SECRET=thriftyy_super_secret_key_2026
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**Create `client/.env`** (copy from `client/.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

> ⚠️ **Never commit your `.env` files.** They are listed in `.gitignore`.

---


### Step 5: Run the application

```bash
npm run dev
```

The app will be available at:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
- **Health check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🔑 Default Credentials (after seeding)

| Role  | Email                | Password |
|-------|----------------------|----------|
| Admin | admin@thriftyy.com   | admin123 |
| User  | user@thriftyy.com    | user123  |

---

## 📁 Project Structure

```
thriftyy/
├── client/                     ← React frontend (Vite)
│   ├── src/
│   │   ├── components/         ← Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ClothCard.jsx
│   │   │   ├── BookingModal.jsx
│   │   │   ├── index.css       ← 3D Carousel CSS
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ClothesPage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/
│   │   │   └── authStore.js    ← Zustand auth store
│   │   ├── services/
│   │   │   ├── api.js          ← Axios instance + interceptors
│   │   │   └── index.js        ← Service functions
│   │   ├── utils/
│   │   │   └── helpers.js      ← Date, currency, formatting utils
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                     ← Node.js + Express backend
│   ├── models/
│   │   ├── User.js
│   │   ├── Cloth.js
│   │   └── Booking.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── clothController.js
│   │   ├── bookingController.js
│   │   └── userController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── clothes.js
│   │   ├── bookings.js
│   │   └── users.js
│   ├── middleware/
│   │   ├── auth.js             ← JWT + admin middleware
│   │   └── errorHandler.js
│   ├── config/
│   │   └── db.js
│   ├── seed/
│   │   └── seedData.js
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── uploads/                ← Image upload storage
│
├── .gitignore
├── package.json                ← Root with concurrently scripts
└── README.md
```

---

## 🌐 API Reference

All routes are prefixed with `/api`.

### Auth
| Method | Endpoint              | Access  | Description       |
|--------|-----------------------|---------|-------------------|
| POST   | `/api/auth/register`  | Public  | Create account    |
| POST   | `/api/auth/login`     | Public  | Login             |
| GET    | `/api/auth/me`        | Private | Current user info |

### Clothes
| Method | Endpoint            | Access  | Description            |
|--------|---------------------|---------|------------------------|
| GET    | `/api/clothes`      | Public  | List all (with filters)|
| GET    | `/api/clothes/:id`  | Public  | Get single item        |
| POST   | `/api/clothes`      | Admin   | Create item            |
| PUT    | `/api/clothes/:id`  | Admin   | Update item            |
| DELETE | `/api/clothes/:id`  | Admin   | Delete item            |

### Bookings
| Method | Endpoint              | Access  | Description            |
|--------|-----------------------|---------|------------------------|
| POST   | `/api/bookings`       | Private | Create booking         |
| GET    | `/api/bookings`       | Private | Get user/all bookings  |
| GET    | `/api/bookings/:id`   | Private | Get single booking     |
| PUT    | `/api/bookings/:id`   | Private | Update status          |
| DELETE | `/api/bookings/:id`   | Admin   | Delete booking         |

### Users
| Method | Endpoint          | Access  | Description            |
|--------|-------------------|---------|------------------------|
| GET    | `/api/users/me`   | Private | Get profile            |
| PUT    | `/api/users/me`   | Private | Update profile         |
| GET    | `/api/users`      | Admin   | List all users         |
| DELETE | `/api/users/:id`  | Admin   | Delete user            |

---

## 📦 Scripts

| Command               | Description                                       |
|-----------------------|---------------------------------------------------|
| `npm run install-all` | Install all dependencies (root + client + server) |
| `npm run dev`         | Start both client and server concurrently         |
| `npm run seed`        | Seed sample data into MongoDB                     |
| `npm start`           | Start server in production mode                   |

---

## 🎨 Design System

- **Font**: Inter (sans-serif) + Fraunces (hero headings)
- **Colors**: Teal/Mint gradient palette with clean white enterprise backgrounds
- **Style**: Modern minimalist, MetaMask-inspired enterprise UI
- **Animations**: 3D CSS Carousel, Framer Motion transitions, staggered card reveals

## Video Demonstration:-
https://drive.google.com/file/d/10d09BTBRKQ3pGO9rEz4t9sEG3CPsUUxz/view?usp=sharing

## Code Demonstration:-
https://drive.google.com/drive/folders/1NwLlyh8mbJGsg5NOuuzFWtdSj0rdpLh7?usp=sharing

---

## 📝 License

MIT License — feel free to use for personal or commercial projects.

---

Made with ❤️ by the Thriftyy Team
