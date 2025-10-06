const express = require('express');
const router = express.Router();
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Create user profile
 */
router.post('/profile', async (req, res) => {
  try {
    const {
      email,
      password,
      displayName,
      communicationStyle,
      interests = [],
      sensoryPreferences = {},
      communicationGoals = []
    } = req.body;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (
        email,
        password,
        display_name,
        communication_style,
        interests,
        sensory_preferences,
        communication_goals
      ) VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, email, display_name, created_at`,
      [
        email,
        hashedPassword,
        displayName,
        communicationStyle,
        JSON.stringify(interests),
        JSON.stringify(sensoryPreferences),
        JSON.stringify(communicationGoals)
      ]
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: result.rows[0].id, email: result.rows[0].email },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      user: result.rows[0],
      token
    });
  } catch (error) {
    console.error('Create profile error:', error);
    if (error.code === '23505') { // Unique constraint violation
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Failed to create profile' });
  }
});

/**
 * Login
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    // Remove password from response
    delete user.password;

    res.json({ user, token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

/**
 * Get user profile
 */
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const result = await pool.query(
      `SELECT id, email, display_name, communication_style, interests,
              sensory_preferences, communication_goals, created_at
       FROM users
       WHERE id = $1`,
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to retrieve profile' });
  }
});

/**
 * Update user profile
 */
router.patch('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const {
      displayName,
      communicationStyle,
      interests,
      sensoryPreferences,
      communicationGoals
    } = req.body;

    const updates = [];
    const values = [];
    let paramCount = 1;

    if (displayName !== undefined) {
      updates.push(`display_name = $${paramCount++}`);
      values.push(displayName);
    }
    if (communicationStyle !== undefined) {
      updates.push(`communication_style = $${paramCount++}`);
      values.push(communicationStyle);
    }
    if (interests !== undefined) {
      updates.push(`interests = $${paramCount++}`);
      values.push(JSON.stringify(interests));
    }
    if (sensoryPreferences !== undefined) {
      updates.push(`sensory_preferences = $${paramCount++}`);
      values.push(JSON.stringify(sensoryPreferences));
    }
    if (communicationGoals !== undefined) {
      updates.push(`communication_goals = $${paramCount++}`);
      values.push(JSON.stringify(communicationGoals));
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No updates provided' });
    }

    values.push(userId);

    const result = await pool.query(
      `UPDATE users
       SET ${updates.join(', ')}, updated_at = NOW()
       WHERE id = $${paramCount}
       RETURNING id, email, display_name, communication_style, interests,
                 sensory_preferences, communication_goals, updated_at`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

/**
 * Get user statistics
 */
router.get('/:userId/stats', async (req, res) => {
  try {
    const { userId } = req.params;

    const stats = await pool.query(
      `SELECT
        COUNT(*) as total_conversations,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_conversations,
        AVG(rating) as average_rating,
        COUNT(DISTINCT scenario_id) as scenarios_practiced
       FROM conversations
       WHERE user_id = $1`,
      [userId]
    );

    const recentActivity = await pool.query(
      `SELECT DATE(created_at) as date, COUNT(*) as count
       FROM conversations
       WHERE user_id = $1
         AND created_at > NOW() - INTERVAL '30 days'
       GROUP BY DATE(created_at)
       ORDER BY date DESC`,
      [userId]
    );

    res.json({
      stats: stats.rows[0],
      recentActivity: recentActivity.rows
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to retrieve statistics' });
  }
});

module.exports = router;
