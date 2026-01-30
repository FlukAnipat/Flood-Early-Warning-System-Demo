import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { alerts, getAlertStats } from '../data/alerts.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = Router();

// Get all alerts (with optional platform filter)
router.get('/', (req, res) => {
  const { platform, type, unread, limit = 50 } = req.query;
  
  let filteredAlerts = [...alerts];
  
  // Filter by platform
  if (platform && platform !== 'all') {
    filteredAlerts = filteredAlerts.filter(a => a.platform === platform || a.platform === 'both');
  }
  
  // Filter by type
  if (type) {
    filteredAlerts = filteredAlerts.filter(a => a.type === type);
  }
  
  // Filter by unread
  if (unread === 'true') {
    filteredAlerts = filteredAlerts.filter(a => !a.isRead);
  }
  
  // Sort by date (newest first)
  filteredAlerts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  // Limit results
  filteredAlerts = filteredAlerts.slice(0, parseInt(limit));
  
  res.json({
    success: true,
    data: filteredAlerts,
    meta: {
      total: filteredAlerts.length,
      platform: platform || 'all'
    }
  });
});

// Get unread alerts count
router.get('/unread', (req, res) => {
  const { platform } = req.query;
  
  let filteredAlerts = [...alerts];
  if (platform && platform !== 'all') {
    filteredAlerts = filteredAlerts.filter(a => a.platform === platform || a.platform === 'both');
  }
  
  const unreadAlerts = filteredAlerts.filter(a => !a.isRead);
  
  res.json({
    success: true,
    data: {
      count: unreadAlerts.length,
      alerts: unreadAlerts.slice(0, 5)
    }
  });
});

// Get alert statistics
router.get('/stats', (req, res) => {
  const { platform } = req.query;
  
  let filteredAlerts = [...alerts];
  if (platform && platform !== 'all') {
    filteredAlerts = filteredAlerts.filter(a => a.platform === platform || a.platform === 'both');
  }
  
  const stats = {
    total: filteredAlerts.length,
    unread: filteredAlerts.filter(a => !a.isRead).length,
    byPlatform: {
      app: alerts.filter(a => a.platform === 'app').length,
      web: alerts.filter(a => a.platform === 'web').length,
      both: alerts.filter(a => a.platform === 'both').length
    },
    byType: {
      critical: filteredAlerts.filter(a => a.type === 'critical').length,
      warning: filteredAlerts.filter(a => a.type === 'warning').length,
      info: filteredAlerts.filter(a => a.type === 'info').length,
      success: filteredAlerts.filter(a => a.type === 'success').length
    }
  };
  
  res.json({ success: true, data: stats });
});

// Create alert (requires auth)
router.post('/', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { platform, type, title, message, deviceId, location, waterLevel } = req.body;
  
  if (!platform || !type || !title || !message) {
    return res.status(400).json({ error: 'Platform, type, title and message are required' });
  }
  
  if (!['app', 'web', 'both'].includes(platform)) {
    return res.status(400).json({ error: 'Platform must be app, web, or both' });
  }
  
  const newAlert = {
    id: `${platform}-alert-${uuidv4().slice(0, 8)}`,
    platform,
    type,
    title,
    message,
    deviceId: deviceId || null,
    location: location || null,
    waterLevel: waterLevel || null,
    isRead: false,
    isPushSent: false,
    createdAt: new Date().toISOString()
  };
  
  alerts.unshift(newAlert);
  
  res.status(201).json({
    success: true,
    message: 'Alert created successfully',
    data: newAlert
  });
});

// Mark alert as read
router.put('/:id/read', authMiddleware, (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  alert.isRead = true;
  
  res.json({
    success: true,
    message: 'Alert marked as read',
    data: alert
  });
});

// Mark all alerts as read (by platform)
router.put('/read-all', authMiddleware, (req, res) => {
  const { platform } = req.query;
  
  let count = 0;
  alerts.forEach(alert => {
    if (!platform || platform === 'all' || alert.platform === platform || alert.platform === 'both') {
      if (!alert.isRead) {
        alert.isRead = true;
        count++;
      }
    }
  });
  
  res.json({
    success: true,
    message: `${count} alerts marked as read`
  });
});

// Delete alert
router.delete('/:id', authMiddleware, requireRole(['admin']), (req, res) => {
  const index = alerts.findIndex(a => a.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  const deleted = alerts.splice(index, 1)[0];
  
  res.json({
    success: true,
    message: 'Alert deleted successfully',
    data: deleted
  });
});

// Send push notification for alert
router.post('/:id/push', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  // Mock push notification
  alert.isPushSent = true;
  
  res.json({
    success: true,
    message: `Push notification sent to ${alert.platform} users`,
    data: alert
  });
});

export default router;
