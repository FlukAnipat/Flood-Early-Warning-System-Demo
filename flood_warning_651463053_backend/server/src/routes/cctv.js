import express from 'express';
import cctvData from '../data/cctv.js';

const router = express.Router();

// ==================== READ ====================

// GET /api/cctv - Get all CCTV cameras
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: cctvData,
    total: cctvData.length
  });
});

// GET /api/cctv/stats/summary - Get CCTV stats (must be before /:id)
router.get('/stats/summary', (req, res) => {
  const online = cctvData.filter(c => c.status === 'online').length;
  const offline = cctvData.filter(c => c.status === 'offline').length;
  
  const waterStatus = {
    normal: cctvData.filter(c => c.aiAnalysis?.waterColor?.status === 'normal').length,
    muddy: cctvData.filter(c => c.aiAnalysis?.waterColor?.status === 'muddy').length,
    polluted: cctvData.filter(c => c.aiAnalysis?.waterColor?.status === 'polluted').length
  };

  res.json({
    success: true,
    data: { total: cctvData.length, online, offline, waterStatus }
  });
});

// GET /api/cctv/:id - Get single camera
router.get('/:id', (req, res) => {
  const camera = cctvData.find(c => c.id === req.params.id);
  if (!camera) {
    return res.status(404).json({ success: false, error: 'Camera not found' });
  }
  res.json({ success: true, data: camera });
});

// GET /api/cctv/:id/analysis - Get AI analysis for camera
router.get('/:id/analysis', (req, res) => {
  const camera = cctvData.find(c => c.id === req.params.id);
  if (!camera) {
    return res.status(404).json({ success: false, error: 'Camera not found' });
  }
  res.json({ 
    success: true, 
    data: {
      cameraId: camera.id,
      cameraName: camera.name,
      ...camera.aiAnalysis,
      lastCapture: camera.lastCapture
    }
  });
});

// ==================== CREATE ====================

// POST /api/cctv - Create new camera
router.post('/', (req, res) => {
  const { id, name, location, linkedDeviceId, streamUrl, status } = req.body;
  
  if (!id || !name || !location) {
    return res.status(400).json({ success: false, error: 'Missing required fields: id, name, location' });
  }

  if (cctvData.find(c => c.id === id)) {
    return res.status(400).json({ success: false, error: 'Camera ID already exists' });
  }

  const newCamera = {
    id,
    name,
    location,
    linkedDeviceId: linkedDeviceId || null,
    streamUrl: streamUrl || '',
    status: status || 'offline',
    lastCapture: new Date().toISOString(),
    aiAnalysis: {
      waterColor: { rgb: { r: 100, g: 100, b: 100 }, status: 'normal', turbidity: 10, description: 'รอวิเคราะห์' },
      waterLevel: { detected: 0, confidence: 0 },
      flowSpeed: { metersPerSecond: 0, direction: 'unknown', confidence: 0 }
    },
    createdAt: new Date().toISOString()
  };

  cctvData.push(newCamera);
  res.status(201).json({ success: true, data: newCamera, message: 'Camera created successfully' });
});

// ==================== UPDATE ====================

// PUT /api/cctv/:id - Update camera
router.put('/:id', (req, res) => {
  const index = cctvData.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Camera not found' });
  }

  const updates = req.body;
  cctvData[index] = { 
    ...cctvData[index], 
    ...updates,
    updatedAt: new Date().toISOString()
  };

  res.json({ success: true, data: cctvData[index], message: 'Camera updated successfully' });
});

// PUT /api/cctv/:id/analysis - Update AI analysis
router.put('/:id/analysis', (req, res) => {
  const index = cctvData.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Camera not found' });
  }

  const { aiAnalysis } = req.body;
  if (aiAnalysis) {
    cctvData[index].aiAnalysis = { ...cctvData[index].aiAnalysis, ...aiAnalysis };
    cctvData[index].lastCapture = new Date().toISOString();
  }

  res.json({ success: true, data: cctvData[index], message: 'AI analysis updated successfully' });
});

// ==================== DELETE ====================

// DELETE /api/cctv/:id - Delete camera
router.delete('/:id', (req, res) => {
  const index = cctvData.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Camera not found' });
  }

  const deleted = cctvData.splice(index, 1)[0];
  res.json({ success: true, data: deleted, message: 'Camera deleted successfully' });
});

export default router;

