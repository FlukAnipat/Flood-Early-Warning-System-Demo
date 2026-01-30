import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { users, rolePermissions } from '../data/users.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = Router();

// Get all users (admin only)
router.get('/', authMiddleware, requireRole('admin'), (req, res) => {
  const { role, isActive, search, platform, page = 1, limit = 10 } = req.query;
  
  let filteredUsers = users.map(u => ({
    id: u.id,
    username: u.username,
    email: u.email,
    name: u.name,
    role: u.role,
    avatar: u.avatar,
    phone: u.phone,
    department: u.department,
    platforms: u.platforms || ['app', 'web'], // Default platforms if not set
    createdAt: u.createdAt,
    lastLogin: u.lastLogin,
    isActive: u.isActive
  }));
  
  // Filter by role
  if (role) {
    filteredUsers = filteredUsers.filter(u => u.role === role);
  }
  
  // Filter by active status
  if (isActive !== undefined) {
    const active = isActive === 'true';
    filteredUsers = filteredUsers.filter(u => u.isActive === active);
  }
  
  // Filter by platform - FIXED: Check if user has access to specific platform
  if (platform && ['app', 'web', 'both'].includes(platform)) {
    if (platform === 'both') {
      filteredUsers = filteredUsers.filter(u => 
        u.platforms.includes('app') && u.platforms.includes('web')
      );
    } else {
      filteredUsers = filteredUsers.filter(u => 
        u.platforms.includes(platform)
      );
    }
  }
  
  // Search functionality
  if (search) {
    const searchLower = search.toLowerCase();
    filteredUsers = filteredUsers.filter(u => 
      u.name.toLowerCase().includes(searchLower) ||
      u.username.toLowerCase().includes(searchLower) ||
      u.email.toLowerCase().includes(searchLower) ||
      u.department?.toLowerCase().includes(searchLower)
    );
  }
  
  // Sort by creation date (newest first)
  filteredUsers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  // Pagination
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: paginatedUsers,
    pagination: {
      currentPage: pageNum,
      limit: limitNum,
      total: filteredUsers.length,
      totalPages: Math.ceil(filteredUsers.length / limitNum),
      hasNext: endIndex < filteredUsers.length,
      hasPrev: pageNum > 1
    },
    filters: {
      role,
      isActive,
      platform,
      search,
      applied: {
        role: !!role,
        isActive: isActive !== undefined,
        platform: !!platform,
        search: !!search
      }
    }
  });
});

// Get user by ID
router.get('/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const { password, ...userWithoutPassword } = user;
  
  res.json({
    success: true,
    data: {
      ...userWithoutPassword,
      permissions: rolePermissions[user.role] || []
    }
  });
});

// Create user (admin only)
router.post('/', authMiddleware, requireRole('admin'), (req, res) => {
  const { username, email, password, name, role, phone, department } = req.body;
  
  if (!username || !email || !password || !name) {
    return res.status(400).json({ error: 'Username, email, password, and name are required' });
  }
  
  // Check if username or email already exists
  if (users.some(u => u.username === username)) {
    return res.status(400).json({ error: 'Username already exists' });
  }
  
  if (users.some(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }
  
  const newUser = {
    id: uuidv4(),
    username,
    email,
    password,
    name,
    role: role || 'viewer',
    avatar: null,
    phone: phone || null,
    department: department || null,
    createdAt: new Date().toISOString(),
    lastLogin: null,
    isActive: true
  };
  
  users.push(newUser);
  
  const { password: _, ...userWithoutPassword } = newUser;
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: userWithoutPassword
  });
});

// Update user (admin only)
router.put('/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const { name, email, role, phone, department, isActive, password, platforms } = req.body;
  
  // Check email uniqueness
  if (email && email !== user.email && users.some(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }
  
  // Validate platforms array
  if (platforms) {
    if (!Array.isArray(platforms)) {
      return res.status(400).json({ error: 'Platforms must be an array' });
    }
    
    const validPlatforms = ['app', 'web'];
    const invalidPlatforms = platforms.filter(p => !validPlatforms.includes(p));
    
    if (invalidPlatforms.length > 0) {
      return res.status(400).json({ 
        error: `Invalid platforms: ${invalidPlatforms.join(', ')}. Valid platforms are: ${validPlatforms.join(', ')}` 
      });
    }
    
    if (platforms.length === 0) {
      return res.status(400).json({ error: 'User must have at least one platform access' });
    }
  }
  
  // Update user fields
  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  if (phone !== undefined) user.phone = phone;
  if (department !== undefined) user.department = department;
  if (isActive !== undefined) user.isActive = isActive;
  if (password) user.password = password;
  if (platforms) user.platforms = platforms;
  
  const { password: _, ...userWithoutPassword } = user;
  
  res.json({
    success: true,
    message: 'User updated successfully',
    data: {
      ...userWithoutPassword,
      platforms: user.platforms || ['app', 'web']
    }
  });
});

// Delete user (admin only)
router.delete('/:id', authMiddleware, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  
  // Prevent self-deletion
  if (id === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }
  
  const index = users.findIndex(u => u.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  users.splice(index, 1);
  
  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});

// Get available roles
router.get('/meta/roles', authMiddleware, (req, res) => {
  res.json({
    success: true,
    data: {
      roles: ['admin', 'operator', 'viewer'],
      permissions: rolePermissions
    }
  });
});

export default router;
