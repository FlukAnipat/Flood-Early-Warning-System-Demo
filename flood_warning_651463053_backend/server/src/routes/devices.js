import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { devices, deviceReadings, deviceHistory } from '../data/devices.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = Router();

// ========================================
// READ OPERATIONS
// ========================================

// Get all devices
router.get('/', (req, res) => {
  const { status, search, active } = req.query;
  
  let filteredDevices = [...devices];
  
  if (status) {
    filteredDevices = filteredDevices.filter(d => d.status === status);
  }
  
  if (active !== undefined) {
    const isActive = active === 'true';
    filteredDevices = filteredDevices.filter(d => d.isActive === isActive);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filteredDevices = filteredDevices.filter(d => 
      d.name.toLowerCase().includes(searchLower) ||
      d.location.toLowerCase().includes(searchLower) ||
      d.id.toLowerCase().includes(searchLower)
    );
  }
  
  res.json({
    success: true,
    data: filteredDevices,
    total: filteredDevices.length
  });
});

// Get device statistics summary
router.get('/stats/summary', (req, res) => {
  const stats = {
    total: devices.length,
    active: devices.filter(d => d.isActive).length,
    inactive: devices.filter(d => !d.isActive).length,
    byStatus: {
      normal: devices.filter(d => d.status === 'normal').length,
      warning: devices.filter(d => d.status === 'warning').length,
      critical: devices.filter(d => d.status === 'critical').length
    },
    averageWaterLevel: devices.reduce((sum, d) => sum + (d.currentReading?.waterLevel || 0), 0) / devices.length
  };
  
  res.json({ success: true, data: stats });
});

// Get device by ID
router.get('/:id', (req, res) => {
  const device = devices.find(d => d.id === req.params.id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  res.json({
    success: true,
    data: device
  });
});

// ========================================
// WATER LEVEL HISTORY (ประวัติระดับน้ำย้อนหลัง)
// ========================================

// Get device readings history (last N hours)
router.get('/:id/readings', (req, res) => {
  const { id } = req.params;
  const { hours = 24 } = req.query;
  
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  const readings = deviceReadings[id] || [];
  const limitedReadings = readings.slice(-parseInt(hours));
  
  res.json({
    success: true,
    data: {
      deviceId: id,
      deviceName: device.name,
      location: device.location,
      readings: limitedReadings,
      count: limitedReadings.length
    }
  });
});

// Get water level history (ประวัติระดับน้ำย้อนหลังแบบละเอียด)
router.get('/:id/history', (req, res) => {
  const { id } = req.params;
  const { days = 7, type = 'all' } = req.query;
  
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  // Get historical data from mock storage
  const history = deviceHistory[id] || generateMockHistory(id, parseInt(days));
  
  // Filter by type if needed
  let filteredHistory = history;
  if (type === 'waterLevel') {
    filteredHistory = history.map(h => ({ timestamp: h.timestamp, waterLevel: h.waterLevel }));
  } else if (type === 'temperature') {
    filteredHistory = history.map(h => ({ timestamp: h.timestamp, temperature: h.temperature }));
  }
  
  res.json({
    success: true,
    data: {
      deviceId: id,
      deviceName: device.name,
      location: device.location,
      period: `${days} days`,
      history: filteredHistory,
      summary: {
        maxWaterLevel: Math.max(...history.map(h => h.waterLevel)),
        minWaterLevel: Math.min(...history.map(h => h.waterLevel)),
        avgWaterLevel: history.reduce((sum, h) => sum + h.waterLevel, 0) / history.length
      }
    }
  });
});

// ========================================
// DEVICE CONTROL (ควบคุมอุปกรณ์)
// ========================================

// Toggle device active status (เปิด/ปิดอุปกรณ์)
router.put('/:id/toggle', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { id } = req.params;
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  device.isActive = !device.isActive;
  device.lastModified = new Date().toISOString();
  
  res.json({
    success: true,
    message: device.isActive ? 'อุปกรณ์เปิดใช้งานแล้ว' : 'อุปกรณ์ปิดใช้งานแล้ว',
    data: device
  });
});

// Restart device (รีสตาร์ทอุปกรณ์)
router.post('/:id/restart', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { id } = req.params;
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  // Mock restart (in reality would send command to IoT device)
  device.lastRestart = new Date().toISOString();
  device.status = 'normal';
  
  res.json({
    success: true,
    message: `กำลังรีสตาร์ทอุปกรณ์ ${device.name}`,
    data: {
      deviceId: id,
      restartTime: device.lastRestart
    }
  });
});

// Calibrate device (ปรับเทียบอุปกรณ์)
router.post('/:id/calibrate', authMiddleware, requireRole(['admin']), (req, res) => {
  const { id } = req.params;
  const { calibrationValue } = req.body;
  
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  device.calibration = {
    value: calibrationValue || 0,
    calibratedAt: new Date().toISOString(),
    calibratedBy: req.user?.username || 'system'
  };
  
  res.json({
    success: true,
    message: `ปรับเทียบอุปกรณ์ ${device.name} เรียบร้อยแล้ว`,
    data: device.calibration
  });
});

// Set device alert threshold (ตั้งค่าเกณฑ์แจ้งเตือน)
router.put('/:id/threshold', authMiddleware, requireRole(['admin']), (req, res) => {
  const { id } = req.params;
  const { warningLevel, criticalLevel } = req.body;
  
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  device.threshold = {
    warningLevel: warningLevel || 70,
    criticalLevel: criticalLevel || 85,
    updatedAt: new Date().toISOString()
  };
  
  res.json({
    success: true,
    message: 'ตั้งค่าเกณฑ์แจ้งเตือนเรียบร้อยแล้ว',
    data: device.threshold
  });
});

// Schedule maintenance (กำหนดการบำรุงรักษา)
router.post('/:id/maintenance', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { id } = req.params;
  const { scheduledDate, notes, type } = req.body;
  
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  device.scheduledMaintenance = {
    date: scheduledDate || new Date().toISOString(),
    notes: notes || '',
    type: type || 'routine',
    scheduledBy: req.user?.username || 'system'
  };
  
  res.json({
    success: true,
    message: 'กำหนดการบำรุงรักษาเรียบร้อยแล้ว',
    data: device.scheduledMaintenance
  });
});

// Complete maintenance (บันทึกการบำรุงรักษาเสร็จสิ้น)
router.put('/:id/maintenance/complete', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { id } = req.params;
  const { notes, issues } = req.body;
  
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  device.lastMaintenance = new Date().toISOString();
  device.maintenanceHistory = device.maintenanceHistory || [];
  device.maintenanceHistory.push({
    date: device.lastMaintenance,
    notes: notes || 'Routine maintenance',
    issues: issues || [],
    completedBy: req.user?.username || 'system'
  });
  device.scheduledMaintenance = null;
  
  res.json({
    success: true,
    message: 'บันทึกการบำรุงรักษาเรียบร้อยแล้ว',
    data: {
      lastMaintenance: device.lastMaintenance,
      history: device.maintenanceHistory
    }
  });
});

// Bulk control devices (ควบคุมหลายอุปกรณ์พร้อมกัน)
router.post('/bulk/control', authMiddleware, requireRole(['admin']), (req, res) => {
  const { deviceIds, action } = req.body;
  
  if (!deviceIds || !Array.isArray(deviceIds) || deviceIds.length === 0) {
    return res.status(400).json({ error: 'Device IDs array is required' });
  }
  
  if (!['activate', 'deactivate', 'restart'].includes(action)) {
    return res.status(400).json({ error: 'Action must be activate, deactivate, or restart' });
  }
  
  const results = deviceIds.map(id => {
    const device = devices.find(d => d.id === id);
    if (!device) {
      return { id, success: false, error: 'Device not found' };
    }
    
    switch (action) {
      case 'activate':
        device.isActive = true;
        break;
      case 'deactivate':
        device.isActive = false;
        break;
      case 'restart':
        device.lastRestart = new Date().toISOString();
        break;
    }
    
    device.lastModified = new Date().toISOString();
    return { id, success: true, device };
  });
  
  const successCount = results.filter(r => r.success).length;
  
  res.json({
    success: true,
    message: `ดำเนินการ ${action} สำเร็จ ${successCount}/${deviceIds.length} อุปกรณ์`,
    data: results
  });
});

// ========================================
// CRUD OPERATIONS
// ========================================

// Create new device (admin only)
router.post('/', authMiddleware, requireRole(['admin']), (req, res) => {
  const { name, location, lat, lng, description } = req.body;
  
  if (!name || !location) {
    return res.status(400).json({ error: 'Name and location are required' });
  }
  
  const newDevice = {
    id: `ESP-${devices.length + 1}`,
    name,
    location,
    lat: parseFloat(lat) || 0,
    lng: parseFloat(lng) || 0,
    isActive: true,
    status: 'normal',
    installDate: new Date().toISOString(),
    lastMaintenance: null,
    description: description || '',
    threshold: {
      warningLevel: 70,
      criticalLevel: 85
    },
    currentReading: {
      waterLevel: 0,
      temperature: 25,
      humidity: 70,
      rainfall: 0,
      trend: 'stable',
      timestamp: new Date().toISOString()
    },
    waterQuality: {
      color: 'ใส',
      turbidity: 'ต่ำ',
      contamination: 'ต่ำ',
      pollutants: [],
      safetyLevel: 'ปลอดภัย',
      phLevel: 7.0,
      dissolvedOxygen: 7.0
    }
  };
  
  devices.push(newDevice);
  deviceReadings[newDevice.id] = [];
  
  res.status(201).json({
    success: true,
    message: 'Device created successfully',
    data: newDevice
  });
});

// Update device (admin only)
router.put('/:id', authMiddleware, requireRole(['admin']), (req, res) => {
  const { id } = req.params;
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  const { name, location, lat, lng, isActive, description, lastMaintenance, threshold } = req.body;
  
  if (name) device.name = name;
  if (location) device.location = location;
  if (lat !== undefined) device.lat = parseFloat(lat);
  if (lng !== undefined) device.lng = parseFloat(lng);
  if (isActive !== undefined) device.isActive = isActive;
  if (description !== undefined) device.description = description;
  if (lastMaintenance) device.lastMaintenance = lastMaintenance;
  if (threshold) device.threshold = { ...device.threshold, ...threshold };
  
  device.lastModified = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'Device updated successfully',
    data: device
  });
});

// Delete device (admin only)
router.delete('/:id', authMiddleware, requireRole(['admin']), (req, res) => {
  const { id } = req.params;
  const index = devices.findIndex(d => d.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  const deleted = devices.splice(index, 1)[0];
  delete deviceReadings[id];
  
  res.json({
    success: true,
    message: 'Device deleted successfully',
    data: deleted
  });
});

// ========================================
// IoT DATA INGESTION
// ========================================

// Simulate IoT reading (for testing)
router.post('/:id/readings', authMiddleware, (req, res) => {
  const { id } = req.params;
  const device = devices.find(d => d.id === id);
  
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  
  const { waterLevel, temperature, humidity, rainfall } = req.body;
  
  const reading = {
    waterLevel: waterLevel ?? device.currentReading.waterLevel,
    temperature: temperature ?? device.currentReading.temperature,
    humidity: humidity ?? device.currentReading.humidity,
    rainfall: rainfall ?? device.currentReading.rainfall,
    timestamp: new Date().toISOString()
  };
  
  // Determine trend
  const prevLevel = device.currentReading.waterLevel;
  if (reading.waterLevel > prevLevel + 2) {
    reading.trend = 'increasing';
  } else if (reading.waterLevel < prevLevel - 2) {
    reading.trend = 'decreasing';
  } else {
    reading.trend = 'stable';
  }
  
  // Update device status based on thresholds
  const thresholds = device.threshold || { warningLevel: 70, criticalLevel: 85 };
  if (reading.waterLevel >= thresholds.criticalLevel) {
    device.status = 'critical';
  } else if (reading.waterLevel >= thresholds.warningLevel) {
    device.status = 'warning';
  } else {
    device.status = 'normal';
  }
  
  // Update current reading
  device.currentReading = reading;
  
  // Add to history
  if (!deviceReadings[id]) {
    deviceReadings[id] = [];
  }
  deviceReadings[id].push(reading);
  
  // Keep only last 24 hours of readings
  if (deviceReadings[id].length > 24) {
    deviceReadings[id].shift();
  }
  
  res.json({
    success: true,
    message: 'Reading recorded successfully',
    data: reading
  });
});

// ========================================
// HELPER FUNCTIONS
// ========================================

// Generate mock historical data for testing
function generateMockHistory(deviceId, days) {
  const history = [];
  const now = new Date();
  
  for (let i = days * 24; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    history.push({
      timestamp: timestamp.toISOString(),
      waterLevel: Math.floor(Math.random() * 60) + 20,
      temperature: Math.floor(Math.random() * 10) + 22,
      humidity: Math.floor(Math.random() * 30) + 60,
      rainfall: Math.floor(Math.random() * 50)
    });
  }
  
  return history;
}

export default router;
