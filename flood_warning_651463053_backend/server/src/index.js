import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

// Import routes
import authRoutes from './routes/auth.js';
import deviceRoutes from './routes/devices.js';
import alertRoutes from './routes/alerts.js';
import newsRoutes from './routes/news.js';
import userRoutes from './routes/users.js';
import dashboardRoutes from './routes/dashboard.js';
import forecastRoutes from './routes/forecast.js';
import settingsRoutes from './routes/settings.js';
import cctvRoutes from './routes/cctv.js';
import aiRoutes from './routes/ai.js';
import mapRoutes from './routes/map.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:8080'],
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Flood Warning API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/forecast', forecastRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/cctv', cctvRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/map', mapRoutes);

// API Info endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'Flood Warning Backend API',
    version: '1.0.0',
    description: 'Mock API for Flood Warning System (App & Web)',
    endpoints: {
      auth: '/api/auth - Authentication (login, logout, profile)',
      devices: '/api/devices - IoT Device Management (CRUD)',
      alerts: '/api/alerts - Alert Management (CRUD, platform filter)',
      news: '/api/news - News Management (CRUD, platform filter)',
      users: '/api/users - User Management (CRUD)',
      dashboard: '/api/dashboard - Dashboard Statistics',
      forecast: '/api/forecast - AI Flood Forecast',
      settings: '/api/settings - App/Web Settings Management'
    },
    platforms: {
      app: 'Mobile Application (Flutter)',
      web: 'Website (React)',
      admin: 'Admin Dashboard (React + Vite)'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found', 
    message: `Route ${req.method} ${req.path} not found` 
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`
🌊 Flood Warning Backend Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on: http://localhost:${PORT}
📚 API Base URL: http://localhost:${PORT}/api
🔧 Environment: ${process.env.NODE_ENV || 'development'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📱 Mobile App API: /api/*?platform=app
🌐 Website API: /api/*?platform=web
🔧 Admin Dashboard: http://localhost:5173
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
});

export default app;
