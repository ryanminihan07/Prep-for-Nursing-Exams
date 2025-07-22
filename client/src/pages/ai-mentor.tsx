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

export default function AIMentor() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('general');
  const queryClient = useQueryClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
    }
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: (data: { conversationId: number; message: string; category?: string; userContext?: any }) =>
      apiRequest('POST', `/api/chat/conversations/${data.conversationId}/messages`, 
        { message: data.message, category: data.category, userContext: data.userContext }).then(res => res.json()),
    onSuccess: () => {
      setMessage('');
      queryClient.invalidateQueries({ queryKey: ['/api/chat/conversations', selectedConversation] });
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
    <div className="theme-container min-h-screen">
      <div className="container mx-auto p-4 h-screen flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold theme-text">AI Study Mentor</h1>
              <p className="theme-text-secondary">Your personal nursing exam tutor</p>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
          {/* Sidebar - Conversations */}
          <div className="lg:col-span-1">
            <Card className="theme-card h-full flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-lg">
                  <span>Conversations</span>
                  <Button
                    onClick={() => setSelectedConversation(null)}
                    size="sm"
                    className="theme-button-primary h-8 w-8 p-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ScrollArea className="h-full">
                  <div className="space-y-2">
                    {conversations.length === 0 ? (
                      <p className="theme-text-secondary text-sm text-center py-4">
                        No conversations yet. Start chatting below!
                      </p>
                    ) : (
                      conversations.map((conv: ChatConversation) => (
                        <div
                          key={conv.id}
                          className={`p-3 rounded-lg cursor-pointer transition-colors group ${
                            selectedConversation === conv.id
                              ? 'theme-card-selected'
                              : 'hover:theme-card-hover'
                          }`}
                          onClick={() => setSelectedConversation(conv.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                {categoryIcons[conv.category as keyof typeof categoryIcons]}
                                <Badge className={`text-xs ${categoryColors[conv.category as keyof typeof categoryColors]}`}>
                                  {conv.category.replace('-', ' ')}
                                </Badge>
                              </div>
                              <h3 className="font-medium theme-text text-sm truncate">
                                {conv.title}
                              </h3>
                              <p className="theme-text-secondary text-xs">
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
            <Card className="theme-card h-full flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    {selectedConversation ? conversationData?.conversation?.title : 'New Conversation'}
                  </CardTitle>
                  <Tabs value={category} onValueChange={setCategory} className="w-auto">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="general" className="text-xs">General</TabsTrigger>
                      <TabsTrigger value="study-plan" className="text-xs">Study Plan</TabsTrigger>
                      <TabsTrigger value="question-help" className="text-xs">Q&A Help</TabsTrigger>
                      <TabsTrigger value="exam-prep" className="text-xs">Exam Prep</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col min-h-0">
                {/* Messages */}
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {!selectedConversation ? (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                          <Brain className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold theme-text mb-2">Welcome to your AI Study Mentor!</h3>
                        <p className="theme-text-secondary mb-4 max-w-md mx-auto">
                          Ask me anything about nursing exams, study strategies, or specific topics you're struggling with.
                        </p>
                        <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
                          <Button
                            variant="outline"
                            onClick={() => setMessage("Help me create a study plan for NCLEX")}
                            className="h-auto p-3 text-left"
                          >
                            <Target className="h-4 w-4 mr-2" />
                            <span className="text-sm">Create Study Plan</span>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setMessage("Explain cardiac nursing concepts")}
                            className="h-auto p-3 text-left"
                          >
                            <BookOpen className="h-4 w-4 mr-2" />
                            <span className="text-sm">Learn Concepts</span>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setMessage("What should I expect on exam day?")}
                            className="h-auto p-3 text-left"
                          >
                            <GraduationCap className="h-4 w-4 mr-2" />
                            <span className="text-sm">Exam Tips</span>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setMessage("Help me understand this question")}
                            className="h-auto p-3 text-left"
                          >
                            <HelpCircle className="h-4 w-4 mr-2" />
                            <span className="text-sm">Question Help</span>
                          </Button>
                        </div>
                      </div>
                    ) : isLoadingConversation ? (
                      <div className="flex items-center justify-center py-12">
                        <Loader2 className="h-6 w-6 animate-spin theme-text" />
                        <span className="ml-2 theme-text">Loading conversation...</span>
                      </div>
                    ) : (
                      conversationData?.messages?.map((msg: ChatMessage) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          {msg.role === 'assistant' && (
                            <Avatar className="h-8 w-8 mt-1">
                              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs">
                                AI
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${msg.role === 'user' ? 'order-first' : ''}`}>
                            <div
                              className={`rounded-lg p-3 ${
                                msg.role === 'user'
                                  ? 'bg-blue-500 text-white ml-auto'
                                  : 'theme-card border'
                              }`}
                            >
                              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                            </div>
                            {msg.metadata?.suggestedActions && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {msg.metadata.suggestedActions.map((action: string, index: number) => (
                                  <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setMessage(action)}
                                    className="text-xs h-6"
                                  >
                                    {action}
                                  </Button>
                                ))}
                              </div>
                            )}
                            <p className="text-xs theme-text-secondary mt-1">
                              {new Date(msg.createdAt).toLocaleTimeString()}
                            </p>
                          </div>
                          {msg.role === 'user' && (
                            <Avatar className="h-8 w-8 mt-1">
                              <AvatarFallback className="bg-green-500 text-white text-xs">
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

                {/* Message Input */}
                <div className="flex gap-2">
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything about nursing exams..."
                    className="theme-input resize-none"
                    rows={2}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!message.trim() || quickChatMutation.isPending || sendMessageMutation.isPending}
                    className="theme-button-primary self-end"
                  >
                    {(quickChatMutation.isPending || sendMessageMutation.isPending) ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}