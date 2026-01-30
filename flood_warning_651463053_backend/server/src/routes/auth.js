import { Router } from 'express';
import { users, rolePermissions } from '../data/users.js';
import { generateToken, authMiddleware } from '../middleware/auth.js';

const router = Router();

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }
  
  if (!user.isActive) {
    return res.status(403).json({ error: 'Account is disabled' });
  }
  
  const token = generateToken(user);
  const permissions = rolePermissions[user.role] || [];
  
  // Update last login
  user.lastLogin = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        department: user.department
      },
      permissions
    }
  });
});

// Logout
router.post('/logout', authMiddleware, (req, res) => {
  // In a real app, you might invalidate the token here
  res.json({ success: true, message: 'Logged out successfully' });
});

// Get current user
router.get('/me', authMiddleware, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const permissions = rolePermissions[user.role] || [];
  
  res.json({
    success: true,
    data: {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
        department: user.department,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      },
      permissions
    }
  });
});

// Refresh token
router.post('/refresh', authMiddleware, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const token = generateToken(user);
  
  res.json({
    success: true,
    data: { token }
  });
});

// Update profile
router.put('/profile', authMiddleware, (req, res) => {
  const { name, email, phone, avatar } = req.body;
  const user = users.find(u => u.id === req.user.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Update fields
  if (name) user.name = name;
  if (email) user.email = email;
  if (phone) user.phone = phone;
  if (avatar !== undefined) user.avatar = avatar;
  
  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      phone: user.phone,
      department: user.department
    }
  });
});

// Change password
router.put('/change-password', authMiddleware, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = users.find(u => u.id === req.user.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  if (user.password !== currentPassword) {
    return res.status(400).json({ error: 'Current password is incorrect' });
  }
  
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ error: 'New password must be at least 6 characters' });
  }
  
  user.password = newPassword;
  
  res.json({
    success: true,
    message: 'Password changed successfully'
  });
});

export default router;
