import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { apiRequest } from '@/lib/queryClient';
import { Brain, Send, MessageSquare, Plus, Trash2, BookOpen, Target, HelpCircle, GraduationCap, Loader2 } from 'lucide-react';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  metadata?: any;
  createdAt: string;
}

interface ChatConversation {
  id: number;
  title: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

interface StudyPlan {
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
}

export default function AIMentor() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('general');
  const [showCommands, setShowCommands] = useState(false);
  const [createdStudyPlan, setCreatedStudyPlan] = useState<StudyPlan | null>(null);
  const queryClient = useQueryClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Command system
  const commands = [
    { command: '/help', description: 'Show all available commands' },
    { command: '/study-plan', description: 'Create a personalized study plan' },
    { command: '/nclex', description: 'Get NCLEX exam help and tips' },
    { command: '/teas', description: 'TEAS 7 preparation guidance' },
    { command: '/hesi', description: 'HESI A2 study assistance' },
    { command: '/pharmacology', description: 'Pharmacology concepts and questions' },
    { command: '/anatomy', description: 'Anatomy and physiology help' },
    { command: '/math', description: 'Nursing math problems and calculations' },
    { command: '/quiz', description: 'Start a practice quiz session' },
    { command: '/schedule', description: 'Create a 30-day study schedule' },
    { command: '/clear', description: 'Start a new conversation' }
  ];

  const handleCommand = (cmd: string) => {
    const commandMap: { [key: string]: string } = {
      '/help': 'Show me all available commands and what they do',
      '/study-plan': 'Help me create a comprehensive study plan for nursing exams',
      '/nclex': 'I need help preparing for the NCLEX exam. What should I focus on?',
      '/teas': 'What are the key concepts I should study for the TEAS 7 exam?',
      '/hesi': 'How should I prepare for the HESI A2 entrance exam?',
      '/pharmacology': 'Can you help me with nursing pharmacology concepts and calculations?',
      '/anatomy': 'I need help understanding anatomy and physiology for nursing',
      '/math': 'Help me with nursing math problems and dosage calculations',
      '/quiz': 'Can you quiz me on nursing concepts to test my knowledge?',
      '/schedule': 'Create a detailed 30-day study schedule for my nursing exams',
      '/clear': 'Let\'s start fresh with a new conversation'
    };
    
    if (cmd === '/clear') {
      setSelectedConversation(null);
      setMessage('');
      return;
    }
    
    const messageText = commandMap[cmd] || cmd;
    setMessage(messageText);
    setShowCommands(false);
  };

  // Handle study plan creation
  const handleStudyPlanCreated = (studyPlan: StudyPlan) => {
    setCreatedStudyPlan(studyPlan);
  };

  const saveStudyPlan = useMutation({
    mutationFn: async (plan: StudyPlan) => {
      const startDate = new Date();
      const duration = Math.ceil((new Date(plan.targetDate).getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      
      return apiRequest('/api/study-plans', 'POST', {
        title: plan.title,
        examType: plan.examType,
        duration: Math.max(7, duration), // Minimum 7 days
        startDate: startDate.toISOString().split('T')[0]
      });
    },
    onSuccess: () => {
      setCreatedStudyPlan(null);
      queryClient.invalidateQueries({ queryKey: ['/api/study-plans'] });
    }
  });

  // Fetch conversations
  const { data: conversations = [] } = useQuery({
    queryKey: ['/api/chat/conversations'],
    queryFn: () => apiRequest('GET', '/api/chat/conversations').then(res => res.json())
  });

  // Fetch conversation details
  const { data: conversationData, isLoading: isLoadingConversation } = useQuery({
    queryKey: ['/api/chat/conversations', selectedConversation],
    queryFn: () => apiRequest('GET', `/api/chat/conversations/${selectedConversation}`).then(res => res.json()),
    enabled: !!selectedConversation
  });

  // Quick chat mutation
  const quickChatMutation = useMutation({
    mutationFn: (data: { message: string; category: string; userContext?: any }) =>
      apiRequest('POST', '/api/chat/quick-chat', data).then(res => res.json()),
    onSuccess: (data) => {
      setSelectedConversation(data.conversationId);
      setMessage('');
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations'] });
      
      // Handle study plan creation from AI response
      if (data.studyPlan) {
        handleStudyPlanCreated(data.studyPlan);
      }
    }
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: (data: { conversationId: number; message: string; category?: string; userContext?: any }) =>
      apiRequest('POST', `/api/chat/conversations/${data.conversationId}/messages`, 
        { message: data.message, category: data.category, userContext: data.userContext }).then(res => res.json()),
    onSuccess: (data) => {
      setMessage('');
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations', selectedConversation] });
      
      // Handle study plan creation from conversation messages
      if (data.assistantMessage?.metadata?.studyPlan) {
        handleStudyPlanCreated(data.assistantMessage.metadata.studyPlan);
      }
    }
  });

  // Delete conversation mutation
  const deleteConversationMutation = useMutation({
    mutationFn: (conversationId: number) =>
      apiRequest('DELETE', `/api/chat/conversations/${conversationId}`),
    onSuccess: () => {
      setSelectedConversation(null);
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations'] });
    }
  });

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationData?.messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    if (selectedConversation) {
      sendMessageMutation.mutate({
        conversationId: selectedConversation,
        message,
        category
      });
    } else {
      quickChatMutation.mutate({
        message,
        category
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const categoryIcons = {
    general: <MessageSquare className="h-4 w-4" />,
    'study-plan': <Target className="h-4 w-4" />,
    'question-help': <HelpCircle className="h-4 w-4" />,
    'exam-prep': <GraduationCap className="h-4 w-4" />
  };

  const categoryColors = {
    general: 'bg-blue-100 text-blue-800',
    'study-plan': 'bg-green-100 text-green-800',
    'question-help': 'bg-purple-100 text-purple-800',
    'exam-prep': 'bg-orange-100 text-orange-800'
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-4 h-screen flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-lg bg-green-600 text-white">
              <Brain className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-black">AI Study Mentor</h1>
              <p className="text-black">Your personal nursing exam tutor - ask me anything!</p>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
          {/* Sidebar - Commands & Conversations */}
          <div className="lg:col-span-1 space-y-4">
            {/* Quick Commands Panel */}
            <Card className="bg-white border border-gray-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-black flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-green-600" />
                  Quick Commands
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-1">
                  {commands.slice(0, 8).map((cmd) => (
                    <Button
                      key={cmd.command}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCommand(cmd.command)}
                      className="justify-start text-left h-auto p-2 hover:bg-green-50 text-xs"
                      title={cmd.description}
                    >
                      <div className="font-mono text-green-600">{cmd.command}</div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Conversations */}
            <Card className="bg-white border border-gray-200 flex-1 flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-lg text-black">
                  <span>Conversations</span>
                  <Button
                    onClick={() => setSelectedConversation(null)}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white h-8 w-8 p-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ScrollArea className="h-full">
                  <div className="space-y-2">
                    {conversations.length === 0 ? (
                      <p className="text-black text-sm text-center py-4">
                        No conversations yet. Start chatting below!
                      </p>
                    ) : (
                      conversations.map((conv: ChatConversation) => (
                        <div
                          key={conv.id}
                          className={`p-3 rounded-lg cursor-pointer transition-colors group ${
                            selectedConversation === conv.id
                              ? 'bg-green-100 border border-green-200'
                              : 'hover:bg-gray-50'
                          }`}
                          onClick={() => setSelectedConversation(conv.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <div className="text-green-600">
                                  {categoryIcons[conv.category as keyof typeof categoryIcons]}
                                </div>
                                <Badge className="text-xs bg-green-100 text-green-800">
                                  {conv.category.replace('-', ' ')}
                                </Badge>
                              </div>
                              <h3 className="font-medium text-black text-sm truncate">
                                {conv.title}
                              </h3>
                              <p className="text-gray-600 text-xs">
                                {new Date(conv.updatedAt).toLocaleDateString()}
                              </p>
                            </div>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteConversationMutation.mutate(conv.id);
                              }}
                              variant="ghost"
                              size="sm"
                              className="opacity-0 group-hover:opacity-100 h-8 w-8 p-0 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <Card className="bg-white border border-gray-200 h-full flex flex-col">
              <CardHeader className="pb-3 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-black">
                    {selectedConversation ? conversationData?.conversation?.title : 'New Conversation'}
                  </CardTitle>
                  <Tabs value={category} onValueChange={setCategory} className="w-auto">
                    <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                      <TabsTrigger value="general" className="text-xs data-[state=active]:bg-green-600 data-[state=active]:text-white">General</TabsTrigger>
                      <TabsTrigger value="study-plan" className="text-xs data-[state=active]:bg-green-600 data-[state=active]:text-white">Study Plan</TabsTrigger>
                      <TabsTrigger value="question-help" className="text-xs data-[state=active]:bg-green-600 data-[state=active]:text-white">Q&A Help</TabsTrigger>
                      <TabsTrigger value="exam-prep" className="text-xs data-[state=active]:bg-green-600 data-[state=active]:text-white">Exam Prep</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col min-h-0">
                {/* Messages */}
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {!selectedConversation ? (
                      <div className="text-center py-16">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-600 flex items-center justify-center">
                          <Brain className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-black mb-3">Welcome to your AI Study Mentor!</h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                          Ask me anything about nursing exams, study strategies, or specific topics you're struggling with.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                          <Button
                            variant="outline"
                            onClick={(e) => {
                              e.preventDefault();
                              setMessage("Help me create a study plan for NCLEX");
                            }}
                            className="h-auto p-4 text-left border-green-200 hover:bg-green-50 hover:border-green-300"
                          >
                            <Target className="h-5 w-5 mr-3 text-green-600" />
                            <div>
                              <div className="font-medium text-black">Create Study Plan</div>
                              <div className="text-sm text-gray-600">Get a personalized study schedule</div>
                            </div>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={(e) => {
                              e.preventDefault();
                              setMessage("Explain cardiac nursing concepts");
                            }}
                            className="h-auto p-4 text-left border-green-200 hover:bg-green-50 hover:border-green-300"
                          >
                            <BookOpen className="h-5 w-5 mr-3 text-green-600" />
                            <div>
                              <div className="font-medium text-black">Learn Concepts</div>
                              <div className="text-sm text-gray-600">Understand complex nursing topics</div>
                            </div>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={(e) => {
                              e.preventDefault();
                              setMessage("What should I expect on exam day?");
                            }}
                            className="h-auto p-4 text-left border-green-200 hover:bg-green-50 hover:border-green-300"
                          >
                            <GraduationCap className="h-5 w-5 mr-3 text-green-600" />
                            <div>
                              <div className="font-medium text-black">Exam Tips</div>
                              <div className="text-sm text-gray-600">Prepare for test day success</div>
                            </div>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={(e) => {
                              e.preventDefault();
                              setMessage("Help me understand this question");
                            }}
                            className="h-auto p-4 text-left border-green-200 hover:bg-green-50 hover:border-green-300"
                          >
                            <HelpCircle className="h-5 w-5 mr-3 text-green-600" />
                            <div>
                              <div className="font-medium text-black">Question Help</div>
                              <div className="text-sm text-gray-600">Get help with specific questions</div>
                            </div>
                          </Button>
                        </div>
                      </div>
                    ) : isLoadingConversation ? (
                      <div className="flex items-center justify-center py-12">
                        <Loader2 className="h-6 w-6 animate-spin text-green-600" />
                        <span className="ml-2 text-black">Loading conversation...</span>
                      </div>
                    ) : (
                      conversationData?.messages?.map((msg: ChatMessage) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          {msg.role === 'assistant' && (
                            <Avatar className="h-10 w-10 mt-1">
                              <AvatarFallback className="bg-green-600 text-white text-sm">
                                AI
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${msg.role === 'user' ? 'order-first' : ''}`}>
                            <div
                              className={`rounded-lg p-4 ${
                                msg.role === 'user'
                                  ? 'bg-green-600 text-white ml-auto'
                                  : 'bg-gray-50 border border-gray-200 text-black'
                              }`}
                            >
                              <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                            </div>
                            {msg.metadata?.suggestedActions && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {msg.metadata.suggestedActions.map((action: string, index: number) => (
                                  <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setMessage(action)}
                                    className="text-xs h-7 border-green-200 hover:bg-green-50"
                                  >
                                    {action}
                                  </Button>
                                ))}
                              </div>
                            )}
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(msg.createdAt).toLocaleTimeString()}
                            </p>
                          </div>
                          {msg.role === 'user' && (
                            <Avatar className="h-10 w-10 mt-1">
                              <AvatarFallback className="bg-blue-600 text-white text-sm">
                                ME
                              </AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <Separator className="my-4" />

                {/* Enhanced Message Input Area */}
                <div className="space-y-3">
                  {/* Command help */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Type "/" for commands or ask any nursing question
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowCommands(!showCommands)}
                      className="text-xs border-green-200 hover:bg-green-50 text-black"
                    >
                      {showCommands ? 'Hide Commands' : 'Show Commands'}
                    </Button>
                  </div>

                  {/* Commands dropdown */}
                  {showCommands && (
                    <Card className="bg-white border border-green-200">
                      <CardContent className="p-3">
                        <h4 className="font-medium text-black mb-2">Available Commands:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {commands.map((cmd) => (
                            <Button
                              key={cmd.command}
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCommand(cmd.command)}
                              className="justify-start text-left h-auto p-2 hover:bg-green-50"
                            >
                              <div>
                                <div className="font-mono text-green-600 text-xs">{cmd.command}</div>
                                <div className="text-xs text-gray-600">{cmd.description}</div>
                              </div>
                            </Button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <Textarea
                        value={message}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMessage(val);
                          
                          // Auto-show commands when user types "/"
                          if (val.startsWith('/') && val.length > 1) {
                            setShowCommands(true);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                          
                          // Handle command selection with Tab
                          if (e.key === 'Tab' && message.startsWith('/')) {
                            e.preventDefault();
                            const matching = commands.find(cmd => 
                              cmd.command.startsWith(message.toLowerCase())
                            );
                            if (matching) {
                              handleCommand(matching.command);
                            }
                          }
                        }}
                        placeholder="Type your nursing question or use / for commands... (Press Enter to send, Shift+Enter for new line)"
                        className="resize-none border-gray-200 focus:border-green-500 focus:ring-green-500 text-black placeholder:text-gray-500"
                        rows={3}
                      />
                      
                      {/* Command suggestions */}
                      {message.startsWith('/') && message.length > 1 && !showCommands && (
                        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-10 mt-1">
                          {commands
                            .filter(cmd => cmd.command.toLowerCase().includes(message.toLowerCase()))
                            .slice(0, 5)
                            .map((cmd) => (
                              <button
                                key={cmd.command}
                                onClick={() => handleCommand(cmd.command)}
                                className="w-full text-left p-2 hover:bg-green-50 border-b last:border-b-0"
                              >
                                <div className="font-mono text-green-600 text-sm">{cmd.command}</div>
                                <div className="text-xs text-gray-600">{cmd.description}</div>
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!message.trim() || quickChatMutation.isPending || sendMessageMutation.isPending}
                      className="bg-green-600 hover:bg-green-700 text-white self-end h-12 px-6"
                    >
                      {(quickChatMutation.isPending || sendMessageMutation.isPending) ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <Send className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                  
                  {/* Quick action buttons */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        setMessage("Can you help me with NCLEX pharmacology questions?");
                      }}
                      className="text-xs border-green-200 hover:bg-green-50 text-black"
                    >
                      Pharmacology Help
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        setMessage("What are the key concepts I should focus on for TEAS science?");
                      }}
                      className="text-xs border-green-200 hover:bg-green-50 text-black"
                    >
                      TEAS Science
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        setMessage("How should I prepare for HESI A2 anatomy and physiology?");
                      }}
                      className="text-xs border-green-200 hover:bg-green-50 text-black"
                    >
                      HESI A2 Prep
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        setMessage("Can you create a 30-day study schedule for me?");
                      }}
                      className="text-xs border-green-200 hover:bg-green-50 text-black"
                    >
                      Study Schedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Study Plan Modal */}
        {createdStudyPlan && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle className="text-xl text-black flex items-center gap-2">
                  <Target className="h-6 w-6 text-green-600" />
                  Study Plan Created!
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-2">{createdStudyPlan.title}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-600">Exam Type:</span>
                        <span className="ml-2 text-black">{createdStudyPlan.examType}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Target Date:</span>
                        <span className="ml-2 text-black">{createdStudyPlan.targetDate}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Weekly Hours:</span>
                        <span className="ml-2 text-black">{createdStudyPlan.weeklyHours} hours</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Duration:</span>
                        <span className="ml-2 text-black">{createdStudyPlan.schedule.length} weeks</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-black mb-2">Study Goals:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {createdStudyPlan.goals.map((goal, index) => (
                        <li key={index} className="text-sm text-gray-700">{goal}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-black mb-3">Weekly Schedule:</h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {createdStudyPlan.schedule.map((week, index) => (
                        <div key={index} className="border border-green-200 rounded-lg p-3">
                          <h5 className="font-medium text-green-800 mb-2">Week {week.week}</h5>
                          <div className="text-sm space-y-1">
                            <div>
                              <span className="font-medium text-gray-600">Topics:</span>
                              <span className="ml-2 text-black">{week.topics.join(', ')}</span>
                            </div>
                            <div>
                              <span className="font-medium text-gray-600">Practice Questions:</span>
                              <span className="ml-2 text-black">{week.practiceQuestions}</span>
                            </div>
                            <div>
                              <span className="font-medium text-gray-600">Goals:</span>
                              <ul className="ml-4 list-disc list-inside">
                                {week.goals.map((goal, goalIndex) => (
                                  <li key={goalIndex} className="text-gray-700">{goal}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={() => saveStudyPlan.mutate(createdStudyPlan)}
                      disabled={saveStudyPlan.isPending}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      {saveStudyPlan.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Saving Plan...
                        </>
                      ) : (
                        <>
                          <Target className="h-4 w-4 mr-2" />
                          Save Study Plan
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setCreatedStudyPlan(null)}
                      className="border-gray-300 hover:bg-gray-50"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}