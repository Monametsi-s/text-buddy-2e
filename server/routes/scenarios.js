const express = require('express');
const router = express.Router();

/**
 * Practice scenarios for different social situations
 */
const scenarios = [
  {
    id: 'making-plans',
    title: 'Making Weekend Plans',
    description: 'Practice coordinating plans with a friend',
    difficulty: 'easy',
    personaType: 'casual_friend',
    learningGoals: [
      'Responding to invitations',
      'Suggesting specific activities',
      'Coordinating logistics'
    ],
    starterMessage: 'hey! want to do something this weekend?',
    tips: [
      'It\'s okay to take time to check your schedule',
      'Suggesting specific activities helps move the conversation forward',
      'You can say no if you need downtime'
    ]
  },
  {
    id: 'declining-invitation',
    title: 'Declining an Invitation Politely',
    description: 'Practice saying no while maintaining the friendship',
    difficulty: 'medium',
    personaType: 'casual_friend',
    learningGoals: [
      'Setting boundaries',
      'Declining without over-explaining',
      'Maintaining relationships while saying no'
    ],
    starterMessage: 'there\'s a party at mike\'s on friday, you should come!',
    tips: [
      'A simple "I can\'t make it" is usually enough',
      'You don\'t have to explain your entire reasoning',
      'Suggesting an alternative hang-out is nice but not required'
    ]
  },
  {
    id: 'sharing-interest',
    title: 'Sharing Your Special Interest',
    description: 'Practice talking about something you love with balance',
    difficulty: 'medium',
    personaType: 'casual_friend',
    learningGoals: [
      'Gauging interest levels',
      'Sharing enthusiasm appropriately',
      'Reading engagement cues'
    ],
    starterMessage: 'what have you been up to lately?',
    tips: [
      'Share what excites you authentically',
      'Watch for questions as signs of interest',
      'Brief responses can lead to follow-up questions'
    ]
  },
  {
    id: 'ambiguous-message',
    title: 'Responding to Ambiguous Messages',
    description: 'Practice when the meaning isn\'t clear',
    difficulty: 'medium',
    personaType: 'casual_friend',
    learningGoals: [
      'Asking clarifying questions',
      'Making reasonable interpretations',
      'Handling uncertainty'
    ],
    starterMessage: 'that was interesting lol',
    tips: [
      'It\'s perfectly fine to ask "what do you mean?"',
      'Context from earlier conversation can help',
      'Sometimes ambiguity is unintentional on their part too'
    ]
  },
  {
    id: 'small-talk',
    title: 'Casual Small Talk',
    description: 'Practice light, casual conversation',
    difficulty: 'easy',
    personaType: 'casual_friend',
    learningGoals: [
      'Brief, friendly exchanges',
      'Asking follow-up questions',
      'Keeping conversation flowing'
    ],
    starterMessage: 'how\'s your day going?',
    tips: [
      'Small talk doesn\'t need to be deep',
      'Brief answers (1-2 sentences) + a question back works well',
      'It\'s a way to maintain connection, not solve problems'
    ]
  },
  {
    id: 'group-chat',
    title: 'Group Chat Dynamics',
    description: 'Practice navigating multi-person conversations',
    difficulty: 'hard',
    personaType: 'casual_friend',
    learningGoals: [
      'Knowing when to jump in',
      'Following rapid topic changes',
      'Contributing without interrupting flow'
    ],
    starterMessage: '[Multiple people talking about weekend plans in rapid succession]',
    tips: [
      'You don\'t have to respond to every message',
      'Replying to specific messages (quoting/tagging) adds clarity',
      'It\'s okay to just react with emojis sometimes'
    ]
  },
  {
    id: 'checking-in',
    title: 'Checking In on a Friend',
    description: 'Practice reaching out when someone seems off',
    difficulty: 'medium',
    personaType: 'close_friend',
    learningGoals: [
      'Expressing concern',
      'Offering support',
      'Respecting boundaries'
    ],
    starterMessage: '[Friend posted something that seemed sad]',
    tips: [
      'A simple "are you okay?" shows you care',
      'If they don\'t want to talk, that\'s okay',
      'Sometimes just being available is helpful'
    ]
  },
  {
    id: 'romantic-interest',
    title: 'Texting Someone You Like',
    description: 'Practice showing romantic interest',
    difficulty: 'hard',
    personaType: 'romantic_interest',
    learningGoals: [
      'Expressing interest appropriately',
      'Reading romantic signals',
      'Building connection gradually'
    ],
    starterMessage: 'hey! it was really nice talking to you yesterday',
    tips: [
      'Genuine interest and asking questions goes far',
      'You can be direct about liking someone',
      'Not everyone will be interested, and that\'s okay'
    ]
  },
  {
    id: 'misunderstanding',
    title: 'Clarifying a Misunderstanding',
    description: 'Practice addressing when communication went wrong',
    difficulty: 'hard',
    personaType: 'close_friend',
    learningGoals: [
      'Addressing conflict directly',
      'Explaining your perspective',
      'Repairing relationships'
    ],
    starterMessage: 'hey, i was kind of hurt by what you said earlier',
    tips: [
      'Acknowledge their feelings first',
      'Explain what you meant without being defensive',
      'Direct communication often resolves things faster'
    ]
  },
  {
    id: 'boundaries',
    title: 'Setting Communication Boundaries',
    description: 'Practice establishing your needs',
    difficulty: 'medium',
    personaType: 'casual_friend',
    learningGoals: [
      'Expressing needs clearly',
      'Setting limits kindly',
      'Maintaining relationships with boundaries'
    ],
    starterMessage: '[Friend texts at 11pm asking for a favor tomorrow morning]',
    tips: [
      'Your boundaries are valid',
      'You can say no to the timing without saying no to the person',
      'Clear boundaries often strengthen relationships'
    ]
  }
];

/**
 * Get all available scenarios
 */
router.get('/', (req, res) => {
  const { difficulty, personaType } = req.query;

  let filteredScenarios = scenarios;

  if (difficulty) {
    filteredScenarios = filteredScenarios.filter(s => s.difficulty === difficulty);
  }

  if (personaType) {
    filteredScenarios = filteredScenarios.filter(s => s.personaType === personaType);
  }

  res.json({
    scenarios: filteredScenarios,
    total: filteredScenarios.length
  });
});

/**
 * Get specific scenario by ID
 */
router.get('/:id', (req, res) => {
  const scenario = scenarios.find(s => s.id === req.params.id);

  if (!scenario) {
    return res.status(404).json({ error: 'Scenario not found' });
  }

  res.json(scenario);
});

/**
 * Get random scenario based on filters
 */
router.get('/random', (req, res) => {
  const { difficulty, personaType, exclude } = req.query;

  let filteredScenarios = scenarios;

  if (difficulty) {
    filteredScenarios = filteredScenarios.filter(s => s.difficulty === difficulty);
  }

  if (personaType) {
    filteredScenarios = filteredScenarios.filter(s => s.personaType === personaType);
  }

  if (exclude) {
    const excludeIds = exclude.split(',');
    filteredScenarios = filteredScenarios.filter(s => !excludeIds.includes(s.id));
  }

  if (filteredScenarios.length === 0) {
    return res.status(404).json({ error: 'No scenarios match the criteria' });
  }

  const randomScenario = filteredScenarios[Math.floor(Math.random() * filteredScenarios.length)];
  res.json(randomScenario);
});

module.exports = router;
