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
      suggestedActions: parsedResponse.suggestedActions || []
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

Always respond in JSON format with this structure:
{
  "response": "Your helpful response here",
  "category": "${category}",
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