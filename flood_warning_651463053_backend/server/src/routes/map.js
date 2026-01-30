import express from 'express';
import mapData from '../data/map-markers.js';
import aiPredictions from '../data/ai-predictions.js';

const router = express.Router();

// ==================== READ ====================

// GET /api/map - Get all map data
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: mapData
  });
});

// GET /api/map/markers - Get all markers
router.get('/markers', (req, res) => {
  res.json({
    success: true,
    data: mapData.markers,
    center: mapData.center,
    defaultZoom: mapData.defaultZoom
  });
});

// GET /api/map/markers/:id - Get single marker
router.get('/markers/:id', (req, res) => {
  const marker = mapData.markers.find(m => m.id === req.params.id);
  if (!marker) {
    return res.status(404).json({ success: false, error: 'Marker not found' });
  }
  res.json({ success: true, data: marker });
});

// GET /api/map/flow-path - Get flow path for polyline
router.get('/flow-path', (req, res) => {
  res.json({
    success: true,
    data: mapData.flowPath
  });
});

// GET /api/map/risk-zones - Get risk zones for polygons
router.get('/risk-zones', (req, res) => {
  res.json({
    success: true,
    data: mapData.riskZones
  });
});

// GET /api/map/legend - Get legend data
router.get('/legend', (req, res) => {
  res.json({
    success: true,
    data: mapData.legend
  });
});

// GET /api/map/select-location - Get map data for location selection
router.get('/select-location', (req, res) => {
  res.json({
    success: true,
    data: {
      // Map center and zoom for selection view
      center: mapData.center,
      defaultZoom: mapData.defaultZoom,
      
      // Existing markers (to show on the map)
      existingMarkers: mapData.markers.map(marker => ({
        id: marker.id,
        name: marker.name,
        position: marker.position,
        status: marker.status,
        waterLevel: marker.waterLevel
      })),
      
      // Flow path to show water flow direction
      flowPath: mapData.flowPath,
      
      // Risk zones to show dangerous areas
      riskZones: mapData.riskZones,
      
      // Map configuration for selection
      selectionConfig: {
        enableClick: true,
        showCoordinates: true,
        snapToExisting: false,
        minDistanceFromExisting: 0.5, // km
        coordinatePrecision: 6
      },
      
      // Instructions for user
      instructions: {
        title: 'เลือกตำแหน่งติดตั้งเซ็นเซอร์ใหม่',
        steps: [
          'คลิกบนแผนที่เพื่อเลือกตำแหน่ง',
          'ระบบจะแสดงพิกัด Latitude และ Longitude',
          'ตรวจสอบว่าตำแหน่งไม่ใกล้จุดติดตั้งเดิมเกินไป',
          'กรอกข้อมูลเพิ่มเติมและบันทึก'
        ]
      }
    },
    meta: {
      timestamp: new Date().toISOString(),
      mapType: 'selection',
      interactive: true
    }
  });
});

// POST /api/map/validate-location - Validate selected location
router.post('/validate-location', (req, res) => {
  const { position } = req.body;
  
  if (!position || !position.lat || !position.lng) {
    return res.status(400).json({ 
      success: false, 
      error: 'Invalid position coordinates' 
    });
  }
  
  // Validate coordinates
  if (position.lat < -90 || position.lat > 90 || 
      position.lng < -180 || position.lng > 180) {
    return res.status(400).json({ 
      success: false, 
      error: 'Coordinates out of valid range' 
    });
  }
  
  // Check distance from existing markers
  const distances = mapData.markers.map(marker => {
    const distance = calculateDistance(
      position.lat, position.lng,
      marker.position.lat, marker.position.lng
    );
    return {
      markerId: marker.id,
      markerName: marker.name,
      distance: distance,
      isTooClose: distance < 0.5 // Less than 500m
    };
  });
  
  const tooCloseMarkers = distances.filter(d => d.isTooClose);
  
  // Determine location suitability
  let suitability = 'good';
  let warnings = [];
  
  if (tooCloseMarkers.length > 0) {
    suitability = 'warning';
    warnings.push(`อยู่ใกล้จุดติดตั้งเดิม: ${tooCloseMarkers.map(m => m.markerName).join(', ')}`);
  }
  
  // Check if in risk zone
  const inRiskZone = mapData.riskZones.some(zone => 
    isPointInPolygon(position, zone.polygon)
  );
  
  if (inRiskZone) {
    suitability = 'caution';
    warnings.push('ตำแหน่งนี้อยู่ในพื้นที่เสี่ยง');
  }
  
  res.json({
    success: true,
    data: {
      position: {
        lat: parseFloat(position.lat.toFixed(6)),
        lng: parseFloat(position.lng.toFixed(6)),
        formatted: `${position.lat.toFixed(6)}, ${position.lng.toFixed(6)}`
      },
      suitability,
      warnings,
      nearbyMarkers: distances.sort((a, b) => a.distance - b.distance).slice(0, 3),
      inRiskZone,
      recommendations: getRecommendations(suitability, position)
    }
  });
});

// Helper functions
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function isPointInPolygon(point, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].lat, yi = polygon[i].lng;
    const xj = polygon[j].lat, yj = polygon[j].lng;
    
    const intersect = ((yi > point.lng) !== (yj > point.lng))
        && (point.lat < (xj - xi) * (point.lng - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function getRecommendations(suitability, position) {
  switch(suitability) {
    case 'good':
      return ['ตำแหน่งเหมาะสมสำหรับติดตั้งเซ็นเซอร์', 'สามารถติดตั้งได้ทันที'];
    case 'warning':
      return ['ควรพิจารณาตำแหน่งอื่นที่อยู่ห่างจากจุดติดตั้งเดิม', 'หรือปรับเปลี่ยนตำแหน่งเล็กน้อย'];
    case 'caution':
      return ['ตำแหน่งนี้มีความเสี่ยงสูง', 'ควรเลือกตำแหน่งที่ปลอดภัยกว่า'];
router.get('/flow-time/:fromDevice/:toDevice', (req, res) => {
  const { fromDevice, toDevice } = req.params;
  
  // Find AI prediction for this route
  const prediction = aiPredictions.flowPredictions.find(p => 
    (p.fromDevice === fromDevice && p.toDevice === toDevice) ||
    (p.fromDevice === toDevice && p.toDevice === fromDevice)
  );
  
  if (!prediction) {
    return res.status(404).json({ 
      success: false, 
      error: 'Flow prediction not found for this route' 
    });
  }
  
  // Calculate based on current conditions
  const fromMarker = mapData.markers.find(m => m.id === fromDevice);
  const toMarker = mapData.markers.find(m => m.id === toDevice);
  
  if (!fromMarker || !toMarker) {
    return res.status(404).json({ 
      success: false, 
      error: 'Device not found' 
    });
  }
  
  // Enhanced AI calculation with multiple factors
  const aiCalculation = calculateEnhancedAIFlowTime(fromMarker, toMarker, prediction);
  
  res.json({
    success: true,
    data: {
      fromDevice,
      toDevice,
      fromName: fromMarker.name,
      toName: toMarker.name,
      distanceKm: prediction.distanceKm,
      
      // AI Predicted Results
      aiPredictedTime: aiCalculation.predictedTime,
      aiPredictedMinutes: aiCalculation.predictedMinutes,
      confidence: aiCalculation.confidence,
      
      // AI Analysis Factors
      aiFactors: aiCalculation.factors,
      
      // Risk Assessment
      riskAssessment: {
        level: aiCalculation.riskLevel,
        recommendations: aiCalculation.recommendations,
        urgency: aiCalculation.urgency
      },
      
      // Historical Data
      historical: {
        averageTime: prediction.estimatedTimeMinutes,
        variance: Math.abs(aiCalculation.predictedMinutes - prediction.estimatedTimeMinutes),
        trend: aiCalculation.predictedMinutes > prediction.estimatedTimeMinutes ? 'slower' : 'faster'
      },
      
      lastUpdated: new Date().toISOString(),
      modelVersion: 'AI-Flow-v2.1'
    }
  });
});

// Enhanced AI Flow Time Calculation
function calculateEnhancedAIFlowTime(fromMarker, toMarker, basePrediction) {
  // Current conditions factors
  const currentWaterLevel = fromMarker.waterLevel;
  const currentFlowSpeed = fromMarker.flowSpeed.metersPerSecond;
  const waterLevelStatus = fromMarker.status;
  
  // Environmental factors (simulated)
  const rainfallFactor = 1.0 + (Math.random() * 0.3); // 0-30% rain impact
  const temperatureFactor = 1.0 + (Math.random() * 0.1); // 0-10% temp impact
  const windFactor = 1.0 + (Math.random() * 0.05); // 0-5% wind impact
  
  // Water level impact on flow speed
  let waterLevelMultiplier = 1.0;
  if (currentWaterLevel > 80) waterLevelMultiplier = 1.4; // High water = much faster
  else if (currentWaterLevel > 60) waterLevelMultiplier = 1.2; // Moderate = slightly faster
  else if (currentWaterLevel < 20) waterLevelMultiplier = 0.8; // Low = slower
  
  // Flow speed adjustment
  const flowSpeedRatio = currentFlowSpeed / basePrediction.currentFlowSpeed;
  const adjustedFlowSpeed = basePrediction.currentFlowSpeed * flowSpeedRatio * waterLevelMultiplier;
  
  // Calculate time with all factors
  const baseTime = basePrediction.estimatedTimeMinutes;
  const environmentalMultiplier = rainfallFactor * temperatureFactor * windFactor;
  const adjustedTime = baseTime / (flowSpeedRatio * waterLevelMultiplier) * environmentalMultiplier;
  
  // Confidence calculation based on conditions
  let confidence = basePrediction.confidence;
  
  // Adjust confidence based on conditions
  if (waterLevelStatus === 'critical') confidence -= 10;
  if (waterLevelStatus === 'very_high') confidence -= 5;
  if (currentFlowSpeed > 4.0) confidence -= 5; // Very fast flow = less predictable
  if (Math.abs(flowSpeedRatio - 1.0) > 0.3) confidence -= 10; // Unusual flow speed
  
  confidence = Math.max(60, Math.min(95, confidence)); // Clamp between 60-95%
  
  // Risk assessment
  let riskLevel = 'low';
  let urgency = 'normal';
  let recommendations = ['ติดตามสถานการณ์ตามปกติ'];
  
  if (currentWaterLevel > 85 || adjustedTime < 30) {
    riskLevel = 'critical';
    urgency = 'immediate';
    recommendations = ['เตรียมอพยพทันที', 'แจ้งเตือนประชาชนในพื้นที่เสี่ยง', 'เฝ้าระวังต่อเนื่อง'];
  } else if (currentWaterLevel > 70 || adjustedTime < 60) {
    riskLevel = 'high';
    urgency = 'urgent';
    recommendations = ['เฝ้าระวังอย่างใกล้ชิด', 'เตรียมอุปกรณ์รับมือสถานการณ์', 'แจ้งเตือนหน่วยงานที่เกี่ยวข้อง'];
  } else if (currentWaterLevel > 50) {
    riskLevel = 'medium';
    urgency = 'moderate';
    recommendations = ['ติดตามสถานการณ์', 'ตรวจสอบอุปกรณ์วัดระดับน้ำ'];
  }
  
  return {
    predictedTime: `${Math.ceil(adjustedTime / 60)} ชม.`,
    predictedMinutes: Math.round(adjustedTime),
    confidence: Math.round(confidence),
    riskLevel,
    urgency,
    recommendations,
    factors: [
      `ระดับน้ำปัจจุบัน: ${currentWaterLevel}% (${waterLevelStatus})`,
      `ความเร็วกระแส: ${currentFlowSpeed.toFixed(1)} ม./วินาที`,
      `ปัจจัยสิ่งแวดล้อม: ${(environmentalMultiplier - 1) * 100 > 0 ? '+' : ''}${((environmentalMultiplier - 1) * 100).toFixed(1)}%`,
      `ความเชื่อมั่น AI: ${Math.round(confidence)}%`,
      `ระยะทาง: ${basePrediction.distanceKm} กม.`
    ]
  };
}

// GET /api/map/stats - Get map statistics
router.get('/stats', (req, res) => {
  const markers = mapData.markers;
  
  const stats = {
    totalMarkers: markers.length,
    statusCounts: {
      very_low: markers.filter(m => m.status === 'very_low').length,
      low: markers.filter(m => m.status === 'low').length,
      moderate: markers.filter(m => m.status === 'moderate').length,
      high: markers.filter(m => m.status === 'high').length,
      very_high: markers.filter(m => m.status === 'very_high').length
    },
    averageWaterLevel: Math.round(markers.reduce((sum, m) => sum + m.waterLevel, 0) / markers.length),
    averageFlowSpeed: (markers.reduce((sum, m) => sum + m.flowSpeed.metersPerSecond, 0) / markers.length).toFixed(2),
    riskZones: mapData.riskZones.length,
    criticalZones: mapData.riskZones.filter(z => z.riskLevel === 'critical').length
  };

  res.json({ success: true, data: stats });
});

// GET /api/map/summary - Get summary for dashboard
router.get('/summary', (req, res) => {
  const markers = mapData.markers;
  const highRiskCount = markers.filter(m => ['high', 'very_high'].includes(m.status)).length;
  
  res.json({
    success: true,
    data: {
      totalStations: markers.length,
      highRiskStations: highRiskCount,
      flowDirection: mapData.flowPath.direction,
      totalFlowDistance: mapData.flowPath.totalDistance,
      criticalZones: mapData.riskZones.filter(z => z.riskLevel === 'critical').map(z => z.name)
    }
  });
});

// ==================== CREATE ====================

// POST /api/map/markers - Create new marker (Enhanced for map selection)
router.post('/markers', (req, res) => {
  const { id, name, location, position, waterLevel, status, waterColor, flowSpeed, linkedCctv, selectedFromMap } = req.body;
  
  if (!id || !name || !position) {
    return res.status(400).json({ success: false, error: 'Missing required fields: id, name, position' });
  }

  // Enhanced validation for map-selected positions
  if (selectedFromMap) {
    if (!position.lat || !position.lng || 
        typeof position.lat !== 'number' || typeof position.lng !== 'number' ||
        position.lat < -90 || position.lat > 90 || 
        position.lng < -180 || position.lng > 180) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid map-selected coordinates. Please select a valid location on the map.' 
      });
    }
  }

  // Check if ID already exists
  if (mapData.markers.find(m => m.id === id)) {
    return res.status(400).json({ success: false, error: 'Marker ID already exists' });
  }

  // Format and validate coordinates
  const formattedPosition = {
    lat: parseFloat(position.lat.toFixed(6)),
    lng: parseFloat(position.lng.toFixed(6))
  };

  // Calculate distance to nearest existing markers
  const distances = mapData.markers.map(marker => ({
    markerId: marker.id,
    markerName: marker.name,
    distance: calculateDistance(
      formattedPosition.lat, formattedPosition.lng,
      marker.position.lat, marker.position.lng
    )
  })).sort((a, b) => a.distance - b.distance);

  // Determine next station based on proximity and flow direction
  let nextStation = null;
  let timeToNext = null;
  let distanceToNext = null;

  if (distances.length > 0) {
    // Find the nearest downstream station (simplified logic)
    const nearest = distances[0];
    if (nearest.distance < 50) { // Within 50km
      nextStation = nearest.markerId;
      distanceToNext = nearest.distance;
      
      // Use AI to predict flow time
      try {
        const aiResponse = calculateAIFlowTime(id, nearest.markerId, formattedPosition);
        timeToNext = aiResponse.predictedTime;
      } catch (error) {
        // Fallback calculation
        timeToNext = `${Math.ceil(nearest.distance / 2)} ชม.`; // Simple fallback
      }
    }
  }

  const newMarker = {
    id,
    name,
    location: location || name,
    position: formattedPosition,
    waterLevel: waterLevel || 0,
    waterLevelMeters: (waterLevel || 0) * 0.12,
    status: status || 'very_low',
    waterColor: waterColor || { status: 'normal', colorCode: '#3B82F6', description: 'ปกติ', turbidity: 10 },
    flowSpeed: flowSpeed || { metersPerSecond: 0, text: 'ไม่มีข้อมูล', direction: 'unknown' },
    nextStation,
    timeToNext,
    distanceToNext,
    linkedCctv: linkedCctv || null,
    selectedFromMap: !!selectedFromMap,
    createdAt: new Date().toISOString()
  };

  mapData.markers.push(newMarker);
  
  // Sort markers by ID to maintain order
  mapData.markers.sort((a, b) => a.id.localeCompare(b.id));

  res.status(201).json({ 
    success: true, 
    data: newMarker, 
    message: 'Marker created successfully',
    coordinates: {
      latitude: newMarker.position.lat,
      longitude: newMarker.position.lng,
      formatted: `${newMarker.position.lat.toFixed(6)}, ${newMarker.position.lng.toFixed(6)}`,
      selectedFromMap: !!selectedFromMap
    },
    proximity: {
      nearestMarkers: distances.slice(0, 3),
      nextStation,
      estimatedTimeToNext: timeToNext
    }
  });
});

// AI Flow Time Calculation Helper
function calculateAIFlowTime(fromDeviceId, toDeviceId, fromPosition) {
  // Find the target device
  const toDevice = mapData.markers.find(m => m.id === toDeviceId);
  if (!toDevice) {
    throw new Error('Target device not found');
  }

  // Calculate actual distance
  const distance = calculateDistance(
    fromPosition.lat, fromPosition.lng,
    toDevice.position.lat, toDevice.position.lng
  );

  // AI-based factors for flow calculation
  const waterLevelFactor = 1.2; // Higher water level = faster flow
  const elevationFactor = 1.1;  // Elevation difference impact
  const baseFlowSpeed = 2.5;    // m/s average flow speed
  
  // Calculate estimated time in minutes
  const estimatedMinutes = (distance * 1000) / (baseFlowSpeed * 60) * waterLevelFactor * elevationFactor;
  
  // Add AI confidence and factors
  const confidence = Math.max(70, 95 - distance); // Confidence decreases with distance
  
  return {
    predictedTime: `${Math.ceil(estimatedMinutes / 60)} ชม.`,
    predictedMinutes: Math.round(estimatedMinutes),
    confidence: Math.round(confidence),
    distance: distance,
    factors: [
      `ระยะทาง: ${distance.toFixed(2)} กม.`,
      `ความเชื่อมั่น AI: ${Math.round(confidence)}%`,
      `ความเร็วกระแสโดยประมาณ: ${baseFlowSpeed} ม./วินาที`
    ]
  };
}

// POST /api/map/risk-zones - Create new risk zone
router.post('/risk-zones', (req, res) => {
  const { id, name, riskLevel, color, polygon, affectedDevices, description } = req.body;
  
  if (!id || !name || !polygon) {
    return res.status(400).json({ success: false, error: 'Missing required fields: id, name, polygon' });
  }

  if (mapData.riskZones.find(z => z.id === id)) {
    return res.status(400).json({ success: false, error: 'Risk zone ID already exists' });
  }

  const newZone = {
    id,
    name,
    riskLevel: riskLevel || 'medium',
    color: color || '#FFA500',
    polygon,
    affectedDevices: affectedDevices || [],
    description: description || ''
  };

  mapData.riskZones.push(newZone);
  res.status(201).json({ success: true, data: newZone, message: 'Risk zone created successfully' });
});

// ==================== UPDATE ====================

// PUT /api/map/markers/:id - Update marker
router.put('/markers/:id', (req, res) => {
  const index = mapData.markers.findIndex(m => m.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Marker not found' });
  }

  const updates = req.body;
  mapData.markers[index] = { 
    ...mapData.markers[index], 
    ...updates,
    updatedAt: new Date().toISOString()
  };

  res.json({ success: true, data: mapData.markers[index], message: 'Marker updated successfully' });
});

// PUT /api/map/risk-zones/:id - Update risk zone
router.put('/risk-zones/:id', (req, res) => {
  const index = mapData.riskZones.findIndex(z => z.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Risk zone not found' });
  }

  const updates = req.body;
  mapData.riskZones[index] = { ...mapData.riskZones[index], ...updates };

  res.json({ success: true, data: mapData.riskZones[index], message: 'Risk zone updated successfully' });
});

// ==================== DELETE ====================

// DELETE /api/map/markers/:id - Delete marker
router.delete('/markers/:id', (req, res) => {
  const index = mapData.markers.findIndex(m => m.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Marker not found' });
  }

  const deleted = mapData.markers.splice(index, 1)[0];
  res.json({ success: true, data: deleted, message: 'Marker deleted successfully' });
});

// DELETE /api/map/risk-zones/:id - Delete risk zone
router.delete('/risk-zones/:id', (req, res) => {
  const index = mapData.riskZones.findIndex(z => z.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Risk zone not found' });
  }

  const deleted = mapData.riskZones.splice(index, 1)[0];
  res.json({ success: true, data: deleted, message: 'Risk zone deleted successfully' });
});

export default router;

