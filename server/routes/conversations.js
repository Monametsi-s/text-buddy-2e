const express = require('express');
const router = express.Router();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Get all conversations for a user
 */
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const result = await pool.query(
      `SELECT c.*, s.title as scenario_title
       FROM conversations c
       LEFT JOIN scenarios s ON c.scenario_id = s.id
       WHERE c.user_id = $1
       ORDER BY c.updated_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    res.json({
      conversations: result.rows,
      total: result.rowCount
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: 'Failed to retrieve conversations' });
  }
});

/**
 * Get specific conversation with messages
 */
router.get('/:conversationId', async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversationResult = await pool.query(
      'SELECT * FROM conversations WHERE id = $1',
      [conversationId]
    );

    if (conversationResult.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const messagesResult = await pool.query(
      `SELECT * FROM messages
       WHERE conversation_id = $1
       ORDER BY created_at ASC`,
      [conversationId]
    );

    res.json({
      conversation: conversationResult.rows[0],
      messages: messagesResult.rows
    });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: 'Failed to retrieve conversation' });
  }
});

/**
 * Create new conversation
 */
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      scenarioId,
      personaType = 'casual_friend',
      difficultyLevel = 'medium'
    } = req.body;

    const result = await pool.query(
      `INSERT INTO conversations (user_id, scenario_id, persona_type, difficulty_level)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, scenarioId, personaType, difficultyLevel]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create conversation error:', error);
    res.status(500).json({ error: 'Failed to create conversation' });
  }
});

/**
 * Add message to conversation
 */
router.post('/:conversationId/messages', async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { sender, content, metadata = {} } = req.body;

    if (!sender || !content) {
      return res.status(400).json({ error: 'Sender and content are required' });
    }

    const result = await pool.query(
      `INSERT INTO messages (conversation_id, sender, content, metadata)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [conversationId, sender, content, JSON.stringify(metadata)]
    );

    // Update conversation timestamp
    await pool.query(
      'UPDATE conversations SET updated_at = NOW() WHERE id = $1',
      [conversationId]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({ error: 'Failed to add message' });
  }
});

/**
 * Mark conversation as completed
 */
router.patch('/:conversationId/complete', async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { learnings = [], rating } = req.body;

    const result = await pool.query(
      `UPDATE conversations
       SET status = 'completed',
           learnings = $1,
           rating = $2,
           completed_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [JSON.stringify(learnings), rating, conversationId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Complete conversation error:', error);
    res.status(500).json({ error: 'Failed to complete conversation' });
  }
});

/**
 * Delete conversation
 */
router.delete('/:conversationId', async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Delete messages first (foreign key constraint)
    await pool.query(
      'DELETE FROM messages WHERE conversation_id = $1',
      [conversationId]
    );

    // Delete conversation
    const result = await pool.query(
      'DELETE FROM conversations WHERE id = $1 RETURNING id',
      [conversationId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    res.json({ message: 'Conversation deleted successfully' });
  } catch (error) {
    console.error('Delete conversation error:', error);
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
});

module.exports = router;
