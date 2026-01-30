import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { news } from '../data/news.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = Router();

// Get news statistics by platform - MUST BE BEFORE /:id routes
router.get('/stats/summary', (req, res) => {
  const stats = {
    total: news.length,
    byPlatform: {
      app: news.filter(n => n.platform === 'app').length,
      web: news.filter(n => n.platform === 'web').length,
      both: news.filter(n => n.platform === 'both').length
    },
    byType: {
      emergency: news.filter(n => n.type === 'emergency').length,
      warning: news.filter(n => n.type === 'warning').length,
      announcement: news.filter(n => n.type === 'announcement').length
    },
    published: news.filter(n => n.isPublished).length,
    pinned: news.filter(n => n.isPinned).length,
    totalViews: news.reduce((sum, n) => sum + (n.views || 0), 0)
  };
  
  res.json({ success: true, data: stats });
});

// Get all news (with optional platform filter)
router.get('/', (req, res) => {
  const { platform, type, published, limit = 50 } = req.query;
  
  let filteredNews = [...news];
  
  // Filter by platform
  if (platform && platform !== 'all') {
    filteredNews = filteredNews.filter(n => n.platform === platform || n.platform === 'both');
  }
  
  // Filter by type
  if (type) {
    filteredNews = filteredNews.filter(n => n.type === type);
  }
  
  // Filter by published status
  if (published !== undefined) {
    const isPublished = published === 'true';
    filteredNews = filteredNews.filter(n => n.isPublished === isPublished);
  }
  
  // Sort by pinned first, then by date
  filteredNews.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
  
  // Limit results
  filteredNews = filteredNews.slice(0, parseInt(limit));
  
  res.json({
    success: true,
    data: filteredNews,
    meta: {
      total: filteredNews.length,
      platform: platform || 'all'
    }
  });
});

// Get news by ID
router.get('/:id', (req, res) => {
  const newsItem = news.find(n => n.id === req.params.id);
  
  if (!newsItem) {
    return res.status(404).json({ error: 'News not found' });
  }
  
  // Increment view count
  newsItem.views = (newsItem.views || 0) + 1;
  
  res.json({ success: true, data: newsItem });
});

// Create news (requires auth)
router.post('/', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const { platform, type, title, content, summary, source, imageUrl, isPublished = false } = req.body;
  
  if (!platform || !title || !content) {
    return res.status(400).json({ error: 'Platform, title and content are required' });
  }
  
  if (!['app', 'web', 'both'].includes(platform)) {
    return res.status(400).json({ error: 'Platform must be app, web, or both' });
  }
  
  const newNews = {
    id: `${platform}-news-${uuidv4().slice(0, 8)}`,
    platform,
    type: type || 'info',
    title,
    content,
    summary: summary || content.substring(0, 100),
    source: source || 'ศูนย์เตือนภัยพิบัติ CRRU',
    imageUrl: imageUrl || null,
    isPinned: false,
    isPublished,
    views: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  news.unshift(newNews);
  
  res.status(201).json({
    success: true,
    message: 'News created successfully',
    data: newNews
  });
});

// Update news
router.put('/:id', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const index = news.findIndex(n => n.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'News not found' });
  }
  
  const { platform, type, title, content, summary, source, imageUrl, isPublished } = req.body;
  
  // Validate platform if changing
  if (platform && !['app', 'web', 'both'].includes(platform)) {
    return res.status(400).json({ error: 'Platform must be app, web, or both' });
  }
  
  // Update fields
  if (platform) news[index].platform = platform;
  if (type) news[index].type = type;
  if (title) news[index].title = title;
  if (content) news[index].content = content;
  if (summary) news[index].summary = summary;
  if (source) news[index].source = source;
  if (imageUrl !== undefined) news[index].imageUrl = imageUrl;
  if (isPublished !== undefined) news[index].isPublished = isPublished;
  news[index].updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'News updated successfully',
    data: news[index]
  });
});

// Toggle pin status
router.put('/:id/pin', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const newsItem = news.find(n => n.id === req.params.id);
  
  if (!newsItem) {
    return res.status(404).json({ error: 'News not found' });
  }
  
  newsItem.isPinned = !newsItem.isPinned;
  newsItem.updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: newsItem.isPinned ? 'News pinned' : 'News unpinned',
    data: newsItem
  });
});

// Toggle publish status
router.put('/:id/publish', authMiddleware, requireRole(['admin', 'operator']), (req, res) => {
  const newsItem = news.find(n => n.id === req.params.id);
  
  if (!newsItem) {
    return res.status(404).json({ error: 'News not found' });
  }
  
  newsItem.isPublished = !newsItem.isPublished;
  newsItem.updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: newsItem.isPublished ? 'News published' : 'News unpublished',
    data: newsItem
  });
});

// Delete news
router.delete('/:id', authMiddleware, requireRole(['admin']), (req, res) => {
  const index = news.findIndex(n => n.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'News not found' });
  }
  
  const deleted = news.splice(index, 1)[0];
  
  res.json({
    success: true,
    message: 'News deleted successfully',
    data: deleted
  });
});

export default router;

