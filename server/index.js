const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Generate intelligent response based on user message
function generateResponse(userMessage, conversationHistory = []) {
  const message = userMessage.toLowerCase().trim();
  const originalMessage = userMessage.trim();
  
  // Check conversation context for follow-up questions
  const lastUserMessage = conversationHistory
    .filter(m => m.role === 'user')
    .slice(-1)[0]?.content?.toLowerCase() || '';
  
  // Math questions - improved handling
  const multiplicationMatch = message.match(/(\d+)\s*[*x×]\s*(\d+)/);
  if (multiplicationMatch) {
    const a = parseInt(multiplicationMatch[1]);
    const b = parseInt(multiplicationMatch[2]);
    const result = a * b;
    return `${a} × ${b} = ${result}`;
  }
  
  const additionMatch = message.match(/(\d+)\s*\+\s*(\d+)/);
  if (additionMatch) {
    const a = parseInt(additionMatch[1]);
    const b = parseInt(additionMatch[2]);
    return `${a} + ${b} = ${a + b}`;
  }
  
  const subtractionMatch = message.match(/(\d+)\s*-\s*(\d+)/);
  if (subtractionMatch) {
    const a = parseInt(subtractionMatch[1]);
    const b = parseInt(subtractionMatch[2]);
    return `${a} - ${b} = ${a - b}`;
  }
  
  const divisionMatch = message.match(/(\d+)\s*[÷/]\s*(\d+)/);
  if (divisionMatch) {
    const a = parseInt(divisionMatch[1]);
    const b = parseInt(divisionMatch[2]);
    if (b === 0) return "Division by zero is undefined.";
    return `${a} ÷ ${b} = ${a / b}`;
  }
  
  // Greetings with context awareness
  if (message.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/)) {
    if (conversationHistory.length > 0) {
      return `Hello again! How can I continue helping you?`;
    }
    return `Hello! I'm ChatGPT, an AI assistant. I can help you with a wide variety of tasks including answering questions, solving problems, writing code, creative writing, analysis, and more. What would you like to explore today?`;
  }
  
  // Questions about the assistant
  if (message.includes('who are you') || message.includes('what are you') || message.includes('what is chatgpt')) {
    return `I'm ChatGPT, an AI language model designed to assist with a wide range of tasks. I can help with:\n\n• Answering questions and explaining concepts\n• Writing and editing text\n• Programming and code assistance\n• Problem-solving and analysis\n• Creative tasks like writing stories or poems\n• And much more!\n\nHow can I assist you today?`;
  }
  
  // Coding questions - more specific
  if (message.includes('javascript') || message.includes('js ')) {
    return `JavaScript is a versatile programming language used for web development. It's great for:\n\n• Frontend development (React, Vue, Angular)\n• Backend development (Node.js)\n• Mobile apps (React Native)\n• And much more!\n\nWhat specific JavaScript topic would you like help with?`;
  }
  
  if (message.includes('python')) {
    return `Python is a powerful, easy-to-learn programming language. It's excellent for:\n\n• Data science and machine learning\n• Web development (Django, Flask)\n• Automation and scripting\n• Scientific computing\n\nWhat would you like to do with Python?`;
  }
  
  if (message.includes('code') || message.includes('programming') || message.includes('function') || message.includes('variable')) {
    return `I'd be happy to help with programming! I can assist with:\n\n• Writing and debugging code\n• Explaining programming concepts\n• Code reviews and optimization\n• Learning different languages\n\nWhat programming language or topic are you working with?`;
  }
  
  // Time and date questions
  if (message.includes('what time') || message.includes('what date') || message.includes('what day')) {
    const now = new Date();
    return `The current date and time is ${now.toLocaleString()}.`;
  }
  
  // Weather (simulated)
  if (message.includes('weather')) {
    return `I don't have access to real-time weather data, but I'd recommend checking a weather service like Weather.com or your local weather app for accurate, up-to-date forecasts. Is there anything else I can help you with?`;
  }
  
  // Definition requests
  if (message.match(/^(what is|what's|define|definition of)\s+/)) {
    const term = originalMessage.replace(/^(what is|what's|define|definition of)\s+/i, '').trim();
    if (term.length > 0 && term.length < 50) {
      return `"${term}" refers to ${getDefinition(term)}. Would you like me to explain it in more detail or provide examples?`;
    }
  }
  
  // How-to questions
  if (message.match(/^(how to|how do|how can)/)) {
    const topic = originalMessage.replace(/^(how to|how do|how can)\s+/i, '').trim();
    return `To ${topic}, here's a general approach:\n\n1. Start by understanding the basics\n2. Gather necessary resources or tools\n3. Follow step-by-step instructions\n4. Practice and refine your approach\n\nWould you like more specific guidance on "${topic}"?`;
  }
  
  // Why questions
  if (message.match(/^why\s+/)) {
    return `That's a great question! The answer depends on several factors. Could you provide a bit more context so I can give you a more specific and helpful explanation?`;
  }
  
  // Creative requests
  if (message.includes('write') && (message.includes('story') || message.includes('poem') || message.includes('essay'))) {
    return `I'd love to help you write! I can create stories, poems, essays, and more. What genre or style are you interested in? For example:\n\n• Short story\n• Poem (haiku, sonnet, free verse)\n• Essay or article\n• Creative writing prompt\n\nWhat would you like me to write?`;
  }
  
  // Thank you responses
  if (message.match(/^(thanks|thank you|thx|appreciate)/)) {
    return `You're welcome! I'm glad I could help. Is there anything else you'd like to know or discuss?`;
  }
  
  // Yes/No responses
  if (message.match(/^(yes|yeah|yep|sure|ok|okay)/)) {
    return `Great! How can I help you further?`;
  }
  
  // Goodbye
  if (message.match(/^(bye|goodbye|see you|farewell)/)) {
    return `Goodbye! Feel free to come back anytime if you have more questions. Have a great day!`;
  }
  
  // Contextual follow-up based on conversation history
  if (conversationHistory.length > 0) {
    const lastAssistantMessage = conversationHistory
      .filter(m => m.role === 'assistant')
      .slice(-1)[0]?.content || '';
    
    if (lastAssistantMessage.includes('code') || lastAssistantMessage.includes('programming')) {
      return `I'd be happy to continue helping with your coding question! Could you provide more details about what you're trying to accomplish?`;
    }
    
    if (lastAssistantMessage.includes('explain')) {
      return `Let me expand on that. ${getContextualResponse(originalMessage)}`;
    }
  }
  
  // Default intelligent response
  return getContextualResponse(originalMessage);
}

// Helper function for definitions
function getDefinition(term) {
  const definitions = {
    'ai': 'Artificial Intelligence - computer systems that can perform tasks typically requiring human intelligence',
    'api': 'Application Programming Interface - a set of protocols and tools for building software',
    'html': 'HyperText Markup Language - the standard language for creating web pages',
    'css': 'Cascading Style Sheets - used for styling and formatting web pages',
    'javascript': 'a programming language used to make web pages interactive',
  };
  
  return definitions[term.toLowerCase()] || `a concept or term that I can help explain further`;
}

// Helper function for contextual responses
function getContextualResponse(message) {
  const length = message.length;
  const wordCount = message.split(/\s+/).length;
  
  if (wordCount === 1) {
    return `You mentioned "${message}". That's an interesting topic! Could you tell me more about what specifically you'd like to know or discuss regarding this?`;
  }
  
  if (wordCount <= 5) {
    return `I understand you're asking about "${message}". Let me help you with that. Could you provide a bit more context so I can give you a more detailed and helpful response?`;
  }
  
  // For longer messages, provide more thoughtful responses
  const responses = [
    `That's a thoughtful question about "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}". Let me help you understand this better. Could you clarify what specific aspect you'd like me to focus on?`,
    `I see you're interested in discussing "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}". This is a great topic! What particular information or assistance are you looking for?`,
    `Thanks for your detailed message! I can help you with that. To provide the most useful response, could you let me know what specific outcome or information you're hoping to get?`,
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    // Simulate thinking time
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    
    const response = generateResponse(message, conversationHistory || []);
    
    res.json({ 
      response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

