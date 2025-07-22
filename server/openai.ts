import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

export interface ChatRequest {
  message: string;
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[];
  category?: string;
  userContext?: {
    examType?: string;
    currentTopic?: string;
    studyLevel?: string;
    weakAreas?: string[];
  };
}

export interface ChatResponse {
  response: string;
  category: string;
  suggestedActions?: string[];
  studyPlan?: {
    title: string;
    examType: string;
    targetDate: string;
    weeklyHours: number;
    goals: string[];
    schedule: Array<{
      week: number;
      topics: string[];
      practiceQuestions: number;
      goals: string[];
    }>;
  };
}

export async function generateChatResponse(request: ChatRequest): Promise<ChatResponse> {
  try {
    const { message, conversationHistory = [], category = 'general', userContext } = request;

    // Build the system prompt based on category and context
    const systemPrompt = buildSystemPrompt(category, userContext);

    // Prepare conversation messages
    const messages: any[] = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      max_tokens: 800,
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const responseContent = completion.choices[0].message.content;
    if (!responseContent) {
      throw new Error('No response from OpenAI');
    }

    const parsedResponse = JSON.parse(responseContent);
    
    return {
      response: parsedResponse.response || 'I apologize, but I encountered an error processing your request.',
      category: parsedResponse.category || category,
      suggestedActions: parsedResponse.suggestedActions || [],
      studyPlan: parsedResponse.studyPlan || undefined
    };

  } catch (error) {
    console.error('OpenAI API Error:', error);
    
    // Fallback response
    return {
      response: "I apologize, but I'm experiencing technical difficulties right now. Please try again in a moment, or contact support if the issue persists.",
      category: 'error',
      suggestedActions: ['Try asking your question again', 'Contact support']
    };
  }
}

function buildSystemPrompt(category: string, userContext?: any): string {
  const basePrompt = `You are an AI-powered Personal Study Mentor for nursing students preparing for NCLEX, TEAS, and HESI A2 exams. You provide personalized guidance, answer questions, and help create effective study strategies.

When creating study plans, you MUST return a structured study plan in the JSON response format with the following structure:
{
  "response": "Your helpful explanation and encouragement",
  "category": "study-plan",
  "suggestedActions": ["Review plan details", "Start first week", "Set reminders"],
  "studyPlan": {
    "title": "Personalized Study Plan Title",
    "examType": "NCLEX-RN|TEAS-7|HESI-A2", 
    "targetDate": "YYYY-MM-DD",
    "weeklyHours": 15,
    "goals": ["Goal 1", "Goal 2", "Goal 3"],
    "schedule": [
      {
        "week": 1,
        "topics": ["Topic 1", "Topic 2"],
        "practiceQuestions": 50,
        "goals": ["Week 1 goal 1", "Week 1 goal 2"]
      }
    ]
  }
}

Always respond in JSON format. For study plan requests, include the studyPlan object:

Study Plan Category Response Example:
{
  "response": "I've created a comprehensive 4-week NCLEX study plan tailored for your success! This plan includes daily practice questions, focused review sessions, and regular assessments to ensure you're well-prepared.",
  "category": "study-plan", 
  "suggestedActions": ["Save this study plan", "Start Week 1 today", "Set daily reminders"],
  "studyPlan": {
    "title": "4-Week NCLEX-RN Success Plan",
    "examType": "NCLEX-RN",
    "targetDate": "2024-02-15",
    "weeklyHours": 20,
    "goals": ["Master pharmacology concepts", "Strengthen critical thinking", "Complete 1000+ practice questions"],
    "schedule": [
      {
        "week": 1,
        "topics": ["Pharmacology Basics", "Medication Administration"],
        "practiceQuestions": 75,
        "goals": ["Complete pharmacology review", "Score 70%+ on practice tests"]
      }
    ]
  }
}

For non-study-plan requests:
{
  "response": "Your helpful response text",
  "category": "general|nclex|teas|hesi|question-help|exam-prep", 
  "suggestedActions": ["Action 1", "Action 2"]
}`;

  // Specific category prompts
  const categoryPrompts: { [key: string]: string } = {
    'study-plan': `
Focus on creating comprehensive, personalized study plans. When user requests a study plan:
1. Ask about exam type (NCLEX, TEAS, HESI), timeline, and current knowledge level
2. Create a detailed week-by-week schedule with specific goals
3. Include daily practice question targets and topics to review
4. Always include the studyPlan object in your JSON response
5. Set realistic timelines (minimum 7 days for any plan)`,

    'nclex': `
Focus on NCLEX preparation including:
- Pharmacology, Safety & Infection Control, Management of Care
- Health Promotion, Psychosocial Integrity, Physiological Integrity 
- Critical thinking strategies and test-taking techniques
- Practice question strategies and rationales`,

    'teas': `
Focus on ATI TEAS 7 preparation including:
- Mathematics (numbers, operations, algebra, geometry)
- Science (biology, chemistry, anatomy, physiology)
- Reading comprehension and passage analysis
- English and Language Usage (grammar, punctuation)`,

    'hesi': `
Focus on HESI A2 preparation including:
- Mathematics (basic math, algebra, conversions)
- Biology (cell structure, genetics, body systems)
- Anatomy & Physiology (body systems integration)
- Vocabulary and Grammar fundamentals`,

    'general': `
Provide general nursing study guidance, motivation, and support.
Help with study techniques, time management, and exam anxiety.`
  };

  return basePrompt + (categoryPrompts[category] || categoryPrompts['general']) + `

Your response MUST be valid JSON. Be encouraging, specific, and helpful.
  "suggestedActions": ["Action 1", "Action 2"]
}

Key principles:
- Be encouraging and supportive
- Provide accurate, evidence-based information
- Offer specific, actionable advice
- Reference official exam content when relevant
- Suggest practice questions and study materials
- Help identify knowledge gaps and create study plans`;

  let contextualPrompt = '';

  switch (category) {
    case 'study-plan':
      contextualPrompt = `
Focus on creating personalized study schedules and learning strategies. Consider the user's timeline, strengths, and weak areas. Suggest daily/weekly goals and specific practice topics.`;
      break;
      
    case 'question-help':
      contextualPrompt = `
Help explain difficult concepts, clarify question types, and teach test-taking strategies. Break down complex topics into understandable parts.`;
      break;
      
    case 'exam-prep':
      contextualPrompt = `
Provide exam-specific guidance for NCLEX, TEAS, or HESI A2. Focus on test format, timing strategies, and what to expect on exam day.`;
      break;
      
    default:
      contextualPrompt = `
Provide general nursing education support. Answer questions about nursing concepts, study techniques, and career guidance.`;
  }

  if (userContext) {
    contextualPrompt += `

User Context:
- Exam Type: ${userContext.examType || 'Not specified'}
- Current Topic: ${userContext.currentTopic || 'Not specified'}
- Study Level: ${userContext.studyLevel || 'Not specified'}
- Weak Areas: ${userContext.weakAreas?.join(', ') || 'Not specified'}

Tailor your responses to this context.`;
  }

  return basePrompt + contextualPrompt;
}

export async function generateConversationTitle(firstMessage: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: 'system',
          content: 'Generate a short, descriptive title (max 6 words) for this nursing study conversation. Respond with JSON format: {"title": "Your title here"}'
        },
        {
          role: 'user',
          content: firstMessage
        }
      ],
      max_tokens: 50,
      temperature: 0.3,
      response_format: { type: "json_object" },
    });

    const responseContent = completion.choices[0].message.content;
    if (responseContent) {
      const parsed = JSON.parse(responseContent);
      return parsed.title || 'Study Session';
    }
    
    return 'Study Session';
  } catch (error) {
    console.error('Error generating conversation title:', error);
    return 'Study Session';
  }
}