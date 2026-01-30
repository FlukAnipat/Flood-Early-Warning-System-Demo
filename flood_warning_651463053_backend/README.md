# Flood Warning Backend & Admin Dashboard

ระบบ Mock Backend และ Admin Dashboard สำหรับระบบเตือนภัยน้ำท่วม

## 🏗️ โครงสร้างโปรเจค

```
flood_warning_651463053_backend/
├── server/              # Express API Backend
│   ├── src/
│   │   ├── data/        # Mock data files
│   │   ├── middleware/  # Auth middleware
│   │   ├── routes/      # API routes
│   │   └── index.js     # Server entry
│   └── package.json
│
└── admin/               # React Admin Dashboard
    ├── src/
    │   ├── components/  # UI components
    │   ├── context/     # React context
    │   ├── layouts/     # Page layouts
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   └── App.jsx      # Main app
    └── package.json
```

## 🚀 Getting Started

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Install Admin Dashboard Dependencies

```bash
cd admin
npm install
```

### 3. Run Backend Server

```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

### 4. Run Admin Dashboard

```bash
cd admin
npm run dev
# Dashboard runs on http://localhost:5173
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Devices
- `GET /api/devices` - Get all devices
- `GET /api/devices/:id` - Get device by ID
- `GET /api/devices/:id/readings` - Get device readings
- `POST /api/devices` - Create device
- `PUT /api/devices/:id` - Update device
- `DELETE /api/devices/:id` - Delete device

### Alerts
- `GET /api/alerts` - Get all alerts
- `GET /api/alerts/stats` - Get alert statistics
- `POST /api/alerts` - Create alert
- `PUT /api/alerts/:id/read` - Mark as read
- `DELETE /api/alerts/:id` - Delete alert

### News
- `GET /api/news` - Get all news
- `GET /api/news/:id` - Get news by ID
- `POST /api/news` - Create news
- `PUT /api/news/:id` - Update news
- `DELETE /api/news/:id` - Delete news

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/chart-data` - Get chart data
- `GET /api/dashboard/activity` - Get recent activity

### Forecast
- `GET /api/forecast` - Get AI forecast
- `GET /api/forecast/history` - Get forecast history

## 🔐 Test Accounts

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| Operator | operator1 | operator123 |
| Viewer | viewer1 | viewer123 |

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- JWT Authentication
- Mock JSON Data

### Admin Dashboard
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide Icons
- React Router v6

## 📝 License

MIT © CRRU
