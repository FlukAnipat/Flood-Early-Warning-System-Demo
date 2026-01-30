import { Router } from 'express';
import { appSettings, webSettings, sharedSettings } from '../data/settings.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = Router();

// Get all settings (for admin dashboard overview)
router.get('/', authMiddleware, (req, res) => {
  res.json({
    success: true,
    data: {
      app: appSettings,
      web: webSettings,
      shared: sharedSettings
    }
  });
});

// Get app settings only
router.get('/app', (req, res) => {
  res.json({
    success: true,
    data: appSettings
  });
});

// Get web settings only
router.get('/web', (req, res) => {
  res.json({
    success: true,
    data: webSettings
  });
});

// Get shared settings
router.get('/shared', (req, res) => {
  res.json({
    success: true,
    data: sharedSettings
  });
});

// Update app settings
router.put('/app', authMiddleware, requireRole(['admin']), (req, res) => {
  const updates = req.body;
  
  // Deep merge updates
  Object.keys(updates).forEach(key => {
    if (typeof updates[key] === 'object' && !Array.isArray(updates[key])) {
      appSettings[key] = { ...appSettings[key], ...updates[key] };
    } else {
      appSettings[key] = updates[key];
    }
  });
  
  appSettings.updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'App settings updated',
    data: appSettings
  });
});

// Update web settings
router.put('/web', authMiddleware, requireRole(['admin']), (req, res) => {
  const updates = req.body;
  
  // Deep merge updates
  Object.keys(updates).forEach(key => {
    if (typeof updates[key] === 'object' && !Array.isArray(updates[key])) {
      webSettings[key] = { ...webSettings[key], ...updates[key] };
    } else {
      webSettings[key] = updates[key];
    }
  });
  
  webSettings.updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'Web settings updated',
    data: webSettings
  });
});

// Update shared settings
router.put('/shared', authMiddleware, requireRole(['admin']), (req, res) => {
  const updates = req.body;
  
  Object.keys(updates).forEach(key => {
    if (typeof updates[key] === 'object' && !Array.isArray(updates[key])) {
      sharedSettings[key] = { ...sharedSettings[key], ...updates[key] };
    } else {
      sharedSettings[key] = updates[key];
    }
  });
  
  res.json({
    success: true,
    message: 'Shared settings updated',
    data: sharedSettings
  });
});

// Update alert thresholds (for both app and web)
router.put('/thresholds', authMiddleware, requireRole(['admin']), (req, res) => {
  const { thresholds } = req.body;
  
  if (!thresholds) {
    return res.status(400).json({ error: 'Thresholds are required' });
  }
  
  // Update both app and web thresholds
  appSettings.alertThresholds = thresholds;
  webSettings.alertThresholds = thresholds;
  appSettings.updatedAt = new Date().toISOString();
  webSettings.updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'Alert thresholds updated for both platforms',
    data: thresholds
  });
});

// Toggle maintenance mode
router.put('/maintenance/:platform', authMiddleware, requireRole(['admin']), (req, res) => {
  const { platform } = req.params;
  const { enabled, message } = req.body;
  
  if (platform === 'app') {
    appSettings.maintenanceMode = enabled;
    if (message) appSettings.maintenanceMessage = message;
    appSettings.updatedAt = new Date().toISOString();
    
    res.json({
      success: true,
      message: `App maintenance mode ${enabled ? 'enabled' : 'disabled'}`,
      data: appSettings
    });
  } else if (platform === 'web') {
    webSettings.maintenanceMode = enabled;
    if (message) webSettings.maintenanceMessage = message;
    webSettings.updatedAt = new Date().toISOString();
    
    res.json({
      success: true,
      message: `Web maintenance mode ${enabled ? 'enabled' : 'disabled'}`,
      data: webSettings
    });
  } else {
    res.status(400).json({ error: 'Platform must be app or web' });
  }
});

// Get radio broadcast settings
router.get('/radio', authMiddleware, (req, res) => {
  res.json({
    success: true,
    data: sharedSettings.radioBroadcast
  });
});

// Update radio broadcast settings
router.put('/radio', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { enabled, villages } = req.body;
  
  if (enabled !== undefined) {
    sharedSettings.radioBroadcast.enabled = enabled;
  }
  
  if (villages) {
    sharedSettings.radioBroadcast.villages = villages;
  }
  
  res.json({
    success: true,
    message: 'Radio broadcast settings updated',
    data: sharedSettings.radioBroadcast
  });
});

// Trigger radio broadcast (mock)
router.post('/radio/broadcast', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { villageIds, message, type } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Broadcast message is required' });
  }
  
  const targetVillages = villageIds 
    ? sharedSettings.radioBroadcast.villages.filter(v => villageIds.includes(v.id) && v.enabled)
    : sharedSettings.radioBroadcast.villages.filter(v => v.enabled);
  
  res.json({
    success: true,
    message: `Radio broadcast sent to ${targetVillages.length} villages`,
    data: {
      villages: targetVillages,
      broadcastMessage: message,
      type: type || 'announcement',
      sentAt: new Date().toISOString()
    }
  });
});

export default router;
