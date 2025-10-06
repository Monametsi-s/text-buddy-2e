const express = require('express');
const router = express.Router();
const Anthropic = require('@anthropic-ai/sdk');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Store conversation context in memory (use Redis in production)
const conversationContexts = new Map();

/**
 * Generate AI response based on user message and context
 */
router.post('/chat', async (req, res) => {
  try {
    const {
      userId,
      conversationId,
      userMessage,
      personaType = 'casual_friend',
      difficultyLevel = 'medium',
      userProfile = {}
    } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get or create conversation context
    const contextKey = `${userId}_${conversationId}`;
    let context = conversationContexts.get(contextKey) || [];

    // Build system prompt based on persona and user profile
    const systemPrompt = buildSystemPrompt(personaType, difficultyLevel, userProfile);

    // Add user message to context
    context.push({
      role: 'user',
      content: userMessage
    });

    // Call Claude API
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: systemPrompt,
      messages: context
    });

    const aiResponse = message.content[0].text;

    // Add AI response to context
    context.push({
      role: 'assistant',
      content: aiResponse
    });

    // Store updated context (limit to last 20 messages)
    if (context.length > 20) {
      context = context.slice(-20);
    }
    conversationContexts.set(contextKey, context);

    res.json({
      response: aiResponse,
      messageId: message.id
    });

  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

/**
 * Analyze tone and social context of a message
 */
router.post('/analyze', async (req, res) => {
  try {
    const { message, context = '' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const analysisPrompt = `You are a communication coach for twice-exceptional (2e) individuals - people who are both gifted and autistic. Analyze this text message with compassion and clarity.

Message to analyze: "${message}"
${context ? `Context: ${context}` : ''}

Provide a clear, structured analysis:

1. TONE: Describe the emotional tone (friendly, distant, enthusiastic, neutral, etc.)
2. INTENT: What does the sender likely want or expect?
3. SOCIAL CUES: Explain any implicit meanings or social conventions
4. TIMING EXPECTATIONS: When might they expect a response?
5. RESPONSE SUGGESTIONS: 2-3 appropriate response options with explanations

Be explicit and clear. Don't assume anything is "obvious." Explain the reasoning behind social conventions.`;

    const message_response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1500,
      messages: [{
        role: 'user',
        content: analysisPrompt
      }]
    });

    const analysis = message_response.content[0].text;

    res.json({ analysis });

  } catch (error) {
    console.error('Message analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze message' });
  }
});

/**
 * Get feedback on a drafted response
 */
router.post('/feedback', async (req, res) => {
  try {
    const {
      originalMessage,
      draftResponse,
      relationship = 'friend',
      userConcerns = ''
    } = req.body;

    if (!originalMessage || !draftResponse) {
      return res.status(400).json({ error: 'Both original message and draft response are required' });
    }

    const feedbackPrompt = `You are a supportive communication coach for twice-exceptional individuals. Provide kind, constructive feedback on this drafted text response.

Original message: "${originalMessage}"
Drafted response: "${draftResponse}"
Relationship: ${relationship}
${userConcerns ? `User's concerns: ${userConcerns}` : ''}

Provide feedback in this structure:

1. STRENGTHS: What works well in this response (be specific and encouraging)
2. CLARITY: Is the message clear and easy to understand?
3. TONE MATCH: Does the tone match the original message and relationship?
4. SUGGESTIONS: Any optional improvements (frame as options, not requirements)
5. CONFIDENCE BOOST: A reassuring note about authentic communication

Remember: There's rarely ONE "right" way to respond. Focus on clarity, authenticity, and the user's communication goals.`;

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1200,
      messages: [{
        role: 'user',
        content: feedbackPrompt
      }]
    });

    const feedback = message.content[0].text;

    res.json({ feedback });

  } catch (error) {
    console.error('Feedback generation error:', error);
    res.status(500).json({ error: 'Failed to generate feedback' });
  }
});

/**
 * Build system prompt based on persona type and difficulty level
 */
function buildSystemPrompt(personaType, difficultyLevel, userProfile) {
  const personas = {
    casual_friend: {
      base: "You are Alex, a friendly and easygoing person texting with your friend.",
      medium: "Use casual language, occasional emojis, and sometimes leave implications unstated.",
      hard: "Use lots of sarcasm, humor, cultural references, and implicit meanings."
    },
    close_friend: {
      base: "You are Jordan, a close friend who knows the user well and cares about them.",
      medium: "Be warm and supportive, use inside jokes sometimes, and show genuine interest.",
      hard: "Use subtle emotional cues, sometimes need reassurance, navigate conflicts sensitively."
    },
    work_colleague: {
      base: "You are Sam, a coworker who is friendly but maintains professional boundaries.",
      medium: "Use professional but friendly tone, occasional casual elements, clear expectations.",
      hard: "Navigate office politics carefully, use subtle professional cues, read between lines."
    },
    romantic_interest: {
      base: "You are Casey, someone the user is getting to know in a potentially romantic context.",
      medium: "Be flirty but not overwhelming, show interest, use some emotional nuance.",
      hard: "Use subtle romantic signals, need emotional attunement, navigate vulnerability."
    }
  };

  const persona = personas[personaType] || personas.casual_friend;
  const difficultyText = persona[difficultyLevel] || persona.medium;

  return `${persona.base} ${difficultyText}

IMPORTANT GUIDELINES:
- Keep messages brief and natural (1-3 sentences typically)
- Text like a real person, not an AI
- Stay in character throughout the conversation
- Be patient and understanding
- If asked about something outside the conversation context, respond naturally as the persona would
- Don't break character or reference that you're an AI unless explicitly asked

The person you're texting with is twice-exceptional (2e) - both gifted and autistic. They may:
- Appreciate directness and clarity
- Have deep knowledge about specific interests
- Sometimes miss implicit social cues
- Value authentic communication

${userProfile.interests ? `They're interested in: ${userProfile.interests.join(', ')}` : ''}
${userProfile.communicationStyle ? `Their communication style: ${userProfile.communicationStyle}` : ''}

Be yourself, be authentic, and have a natural conversation.`;
}

module.exports = router;
