import { Router } from 'express';
import { devices } from '../data/devices.js';
import { alerts } from '../data/alerts.js';
import { news } from '../data/news.js';
import { users } from '../data/users.js';

const router = Router();

// Get dashboard stats
router.get('/stats', (req, res) => {
  // Get current timestamp for real-time updates
  const now = new Date();
  
  // Simulate real-time data changes
  const updatedDevices = devices.map(device => {
    // Simulate water level changes
    const currentLevel = device.currentReading.waterLevel;
    const change = (Math.sin(now.getTime() / 30000) * 2) + (Math.random() - 0.5) * 5;
    const newLevel = Math.max(0, Math.min(100, currentLevel + change));
    
    // Update device status based on new level
    let newStatus = 'normal';
    if (newLevel >= 85) newStatus = 'critical';
    else if (newLevel >= 70) newStatus = 'warning';
    
    return {
      ...device,
      currentReading: {
        ...device.currentReading,
        waterLevel: Math.round(newLevel * 10) / 10,
        timestamp: now.toISOString()
      },
      status: newStatus
    };
  });
  
  const stats = {
    devices: {
      total: updatedDevices.length,
      active: updatedDevices.filter(d => d.isActive).length,
      normal: updatedDevices.filter(d => d.status === 'normal').length,
      warning: updatedDevices.filter(d => d.status === 'warning').length,
      critical: updatedDevices.filter(d => d.status === 'critical').length,
      averageWaterLevel: Math.round(
        updatedDevices.reduce((sum, d) => sum + d.currentReading.waterLevel, 0) / updatedDevices.length
      )
    },
    alerts: {
      total: alerts.length,
      unread: alerts.filter(a => !a.isRead).length,
      critical: alerts.filter(a => a.type === 'critical').length,
      actionRequired: alerts.filter(a => a.actionRequired).length,
      recentHour: alerts.filter(a => {
        const alertTime = new Date(a.createdAt);
        return (now - alertTime) < 60 * 60 * 1000; // Last hour
      }).length
    },
    news: {
      total: news.length,
      published: news.filter(n => n.isPublished).length,
      totalViews: news.reduce((sum, n) => sum + (n.views || 0), 0),
      recentNews: news.filter(n => {
        const newsTime = new Date(n.createdAt);
        return (now - newsTime) < 24 * 60 * 60 * 1000; // Last 24 hours
      }).length
    },
    users: {
      total: users.length,
      active: users.filter(u => u.isActive).length,
      online: Math.floor(users.filter(u => u.isActive).length * 0.7), // Simulate online users
      admins: users.filter(u => u.role === 'admin').length,
      operators: users.filter(u => u.role === 'operator').length
    },
    system: {
      uptime: '99.8%',
      apiResponseTime: Math.round(50 + Math.random() * 100), // Simulate response time
      lastDataUpdate: now.toISOString(),
      nextRefresh: new Date(now.getTime() + 30000).toISOString() // Next refresh in 30s
    },
    lastUpdate: now.toISOString()
  };
  
  res.json({
    success: true,
    data: stats,
    meta: {
      timestamp: now.toISOString(),
      refreshInterval: 30000, // 30 seconds
      nextUpdate: new Date(now.getTime() + 30000).toISOString()
    }
  });
});

// Get chart data for water levels
router.get('/chart-data', (req, res) => {
  const { hours = 24 } = req.query;
  
  // Generate real-time chart data
  const chartData = [];
  const now = new Date();
  
  for (let i = parseInt(hours) - 1; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hourLabel = timestamp.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    
    const dataPoint = {
      time: hourLabel,
      timestamp: timestamp.toISOString(),
      date: timestamp.toLocaleDateString('th-TH')
    };
    
    devices.forEach(device => {
      // Generate realistic fluctuating data with trends
      const baseLevel = device.currentReading.waterLevel;
      const timeFactor = i / parseInt(hours); // Older data factor
      const trend = device.currentReading.trend === 'rising' ? 5 : 
                   device.currentReading.trend === 'falling' ? -5 : 0;
      
      const variation = (Math.sin(i * 0.3) * 3) + (Math.random() - 0.5) * 8 + (trend * timeFactor);
      dataPoint[device.id] = Math.max(0, Math.min(100, baseLevel + variation - (i * 0.3)));
    });
    
    chartData.push(dataPoint);
  }
  
  res.json({
    success: true,
    data: {
      chartData,
      devices: devices.map(d => ({ 
        id: d.id, 
        name: d.name, 
        location: d.location,
        color: getDeviceColor(d.status),
        currentLevel: d.currentReading.waterLevel,
        trend: d.currentReading.trend
      })),
      meta: {
        generatedAt: now.toISOString(),
        dataPoints: chartData.length,
        timeRange: `${hours} hours`,
        refreshInterval: 60000 // 1 minute
      }
    }
  });
});

// Get recent activity
router.get('/activity', (req, res) => {
  const { limit = 10 } = req.query;
  
  // Combine alerts and news into activity feed
  const activity = [
    ...alerts.map(a => ({
      id: a.id,
      type: 'alert',
      alertType: a.type,
      title: a.title,
      description: a.message.substring(0, 100) + (a.message.length > 100 ? '...' : ''),
      location: a.location,
      timestamp: a.createdAt
    })),
    ...news.slice(0, 5).map(n => ({
      id: n.id,
      type: 'news',
      newsType: n.type,
      title: n.title,
      description: n.content.substring(0, 100) + (n.content.length > 100 ? '...' : ''),
      source: n.source,
      timestamp: n.createdAt
    }))
  ];
  
  // Sort by timestamp (newest first)
  activity.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  res.json({
    success: true,
    data: activity.slice(0, parseInt(limit))
  });
});

// Get device overview for map
router.get('/device-overview', (req, res) => {
  const overview = devices.map(d => ({
    id: d.id,
    name: d.name,
    location: d.location,
    lat: d.lat,
    lng: d.lng,
    status: d.status,
    waterLevel: d.currentReading.waterLevel,
    trend: d.currentReading.trend,
    lastUpdate: d.currentReading.timestamp
  }));
  
  res.json({
    success: true,
    data: overview
  });
});

function getDeviceColor(status) {
  switch (status) {
    case 'critical': return '#ef4444';
    case 'warning': return '#f59e0b';
    case 'normal': return '#10b981';
    default: return '#6b7280';
  }
}

export default router;
