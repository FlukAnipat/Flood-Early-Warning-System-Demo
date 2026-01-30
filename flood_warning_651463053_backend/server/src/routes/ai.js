import express from 'express';
import aiData from '../data/ai-predictions.js';

const router = express.Router();

// ==================== READ ====================

// GET /api/ai/flow-predictions - Get flow time predictions
router.get('/flow-predictions', (req, res) => {
  res.json({
    success: true,
    data: aiData.flowPredictions
  });
});

// GET /api/ai/flood-predictions - Get flood predictions
router.get('/flood-predictions', (req, res) => {
  const { risk } = req.query;
  let predictions = aiData.floodPredictions;
  
  if (risk) {
    predictions = predictions.filter(p => p.floodRisk === risk);
  }
  
  res.json({
    success: true,
    data: predictions
  });
});

// GET /api/ai/flood-predictions/:deviceId - Get prediction for specific device
router.get('/flood-predictions/:deviceId', (req, res) => {
  const prediction = aiData.floodPredictions.find(p => p.deviceId === req.params.deviceId);
  if (!prediction) {
    return res.status(404).json({ success: false, error: 'Prediction not found' });
  }
  res.json({ success: true, data: prediction });
});

// GET /api/ai/risk-zones - Get risk zones for map
router.get('/risk-zones', (req, res) => {
  res.json({
    success: true,
    data: aiData.riskZones
  });
});

// GET /api/ai/summary - Get AI analysis summary
router.get('/summary', (req, res) => {
  const predictions = aiData.floodPredictions;
  
  const summary = {
    totalDevices: predictions.length,
    riskLevels: {
      low: predictions.filter(p => p.floodRisk === 'low').length,
      medium: predictions.filter(p => p.floodRisk === 'medium').length,
      high: predictions.filter(p => p.floodRisk === 'high').length,
      critical: predictions.filter(p => p.floodRisk === 'critical').length
    },
    highestRisk: predictions.reduce((max, p) => 
      p.floodProbability > max.floodProbability ? p : max
    ),
    averageConfidence: Math.round(
      predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length
    ),
    riskZones: aiData.riskZones.length
  };

  res.json({ success: true, data: summary });
});

// ==================== CREATE ====================

// POST /api/ai/flow-predictions - Create flow prediction
router.post('/flow-predictions', (req, res) => {
  const { id, fromDevice, toDevice, distanceKm, flowSpeedMs, estimatedTimeMinutes } = req.body;
  
  if (!id || !fromDevice || !toDevice) {
    return res.status(400).json({ success: false, error: 'Missing required fields: id, fromDevice, toDevice' });
  }

  if (aiData.flowPredictions.find(p => p.id === id)) {
    return res.status(400).json({ success: false, error: 'Flow prediction ID already exists' });
  }

  const newPrediction = {
    id,
    fromDevice,
    toDevice,
    distanceKm: distanceKm || 0,
    flowSpeedMs: flowSpeedMs || 0,
    estimatedTimeMinutes: estimatedTimeMinutes || 0,
    createdAt: new Date().toISOString()
  };

  aiData.flowPredictions.push(newPrediction);
  res.status(201).json({ success: true, data: newPrediction, message: 'Flow prediction created successfully' });
});

// POST /api/ai/flood-predictions - Create flood prediction
router.post('/flood-predictions', (req, res) => {
  const { id, deviceId, deviceName, currentLevel, floodRisk, floodProbability, confidence, factors } = req.body;
  
  if (!id || !deviceId || !deviceName) {
    return res.status(400).json({ success: false, error: 'Missing required fields: id, deviceId, deviceName' });
  }

  if (aiData.floodPredictions.find(p => p.id === id)) {
    return res.status(400).json({ success: false, error: 'Flood prediction ID already exists' });
  }

  const newPrediction = {
    id,
    deviceId,
    deviceName,
    currentLevel: currentLevel || 0,
    predicted1Hour: currentLevel || 0,
    predicted3Hours: currentLevel || 0,
    predicted6Hours: currentLevel || 0,
    floodRisk: floodRisk || 'low',
    floodProbability: floodProbability || 0,
    confidence: confidence || 0,
    factors: factors || [],
    lastUpdated: new Date().toISOString()
  };

  aiData.floodPredictions.push(newPrediction);
  res.status(201).json({ success: true, data: newPrediction, message: 'Flood prediction created successfully' });
});

// POST /api/ai/predict - Trigger new prediction (mock)
router.post('/predict', (req, res) => {
  res.json({
    success: true,
    message: 'Prediction triggered',
    nextUpdate: new Date(Date.now() + 5 * 60 * 1000).toISOString()
  });
});

// ==================== UPDATE ====================

// PUT /api/ai/flow-predictions/:id - Update flow prediction
router.put('/flow-predictions/:id', (req, res) => {
  const index = aiData.flowPredictions.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Flow prediction not found' });
  }

  const updates = req.body;
  aiData.flowPredictions[index] = { 
    ...aiData.flowPredictions[index], 
    ...updates,
    updatedAt: new Date().toISOString()
  };

  res.json({ success: true, data: aiData.flowPredictions[index], message: 'Flow prediction updated successfully' });
});

// PUT /api/ai/flood-predictions/:deviceId - Update flood prediction
router.put('/flood-predictions/:deviceId', (req, res) => {
  const index = aiData.floodPredictions.findIndex(p => p.deviceId === req.params.deviceId);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Flood prediction not found' });
  }

  const updates = req.body;
  aiData.floodPredictions[index] = { 
    ...aiData.floodPredictions[index], 
    ...updates,
    lastUpdated: new Date().toISOString()
  };

  res.json({ success: true, data: aiData.floodPredictions[index], message: 'Flood prediction updated successfully' });
});

// ==================== DELETE ====================

// DELETE /api/ai/flow-predictions/:id - Delete flow prediction
router.delete('/flow-predictions/:id', (req, res) => {
  const index = aiData.flowPredictions.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Flow prediction not found' });
  }

  const deleted = aiData.flowPredictions.splice(index, 1)[0];
  res.json({ success: true, data: deleted, message: 'Flow prediction deleted successfully' });
});

// DELETE /api/ai/flood-predictions/:deviceId - Delete flood prediction
router.delete('/flood-predictions/:deviceId', (req, res) => {
  const index = aiData.floodPredictions.findIndex(p => p.deviceId === req.params.deviceId);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Flood prediction not found' });
  }

  const deleted = aiData.floodPredictions.splice(index, 1)[0];
  res.json({ success: true, data: deleted, message: 'Flood prediction deleted successfully' });
});

export default router;

