"use client";

import { useState, useEffect, useRef, useCallback, FormEvent } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageSquare, X, Bot, User, Send } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AnimatePresence, motion } from 'framer-motion';
import { script, type Message as MessageType, type UserAction } from './conversation';
import { ChatMessage } from './message';
import { Input } from '@/components/ui/input';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [actions, setActions] = useState<UserAction[]>([]);
  const [currentStep, setCurrentStep] = useState('init');
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const processStep = useCallback((stepKey: string, userInput?: string) => {
    const stepData = script[stepKey];
    if (!stepData) return;

    setActions([]);

    if (userInput) {
      setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'JOHN', text: userInput }]);
    } else if (stepData.user) {
      setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'JOHN', text: stepData.user.message }]);
    }

    let totalDelay = 0;
    setIsTyping(true);

    stepData.agent.messages.forEach((msg, index) => {
      const messageDelay = (stepData.agent.delay || 1000) * (index + 1);
      totalDelay = messageDelay;
      
      setTimeout(() => {
        if (index === stepData.agent.messages.length - 1) {
          setIsTyping(false);
          setActions(stepData.agent.options || []);
        }

        const agentMessage: MessageType = {
          id: crypto.randomUUID(),
          sender: 'AGENT',
          text: typeof msg === 'string' ? msg : undefined,
          component: typeof msg !== 'string' ? msg.component : undefined,
          componentProps: typeof msg !== 'string' ? msg.props : undefined,
        };
        setMessages(prev => [...prev, agentMessage]);
      }, messageDelay);
    });

  }, []);

  const handleFirstMessage = () => {
     if (messages.length > 0) return;
     const firstStep = 's24_inquiry';
     setCurrentStep(firstStep);
     processStep(firstStep);
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Show initial message from agent
       const stepData = script['init'];
       if(stepData) {
        setMessages([{
          id: crypto.randomUUID(),
          sender: 'AGENT',
          text: stepData.agent.messages[0] as string
        }]);
       }
    } else if (!isOpen) {
      // Reset state when closing
      setMessages([]);
      setActions([]);
      setCurrentStep('init');
      setIsTyping(false);
      setInputValue("");
    }
  }, [isOpen]);

  const handleActionClick = (nextStep: string) => {
    setActions([]);
    setCurrentStep(nextStep);
    processStep(nextStep);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() && actions.length === 0) return;
    
    // For the very first user message, we trigger the main script flow
    if(messages.length === 1 && inputValue.toLowerCase().includes('samsung')) {
      handleFirstMessage();
      setInputValue("");
      return;
    }

    // In this scripted version, the form input is not used, but we keep the logic
    // in case we want to add more dynamic interactions later.
    // For now, it doesn't do anything if there are action buttons.
    if(actions.length > 0) return;

    const userMessage = inputValue;
    setInputValue("");
    
    // Add user message to the chat
    setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'JOHN', text: userMessage }]);
    
    // Simple logic to reply for now. We can make this smarter later.
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        sender: 'AGENT',
        text: "Thanks for your message. I'm still in training, but I'll be able to have a full conversation soon!"
      }]);
    }, 1000);
  };
  
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-20 right-4 w-[calc(100%-2rem)] max-w-md h-[70vh] z-50"
          >
            <Card className="h-full flex flex-col shadow-2xl">
              <CardHeader className="flex flex-row items-center gap-3 border-b">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground"><Bot /></AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <p className="text-sm font-semibold font-headline">Cymbal Agent</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    Online
                  </p>
                </div>
              </CardHeader>
              <CardContent ref={scrollAreaRef} className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-hidden">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                       <AvatarFallback className="bg-secondary text-secondary-foreground"><Bot size={18} /></AvatarFallback>
                    </Avatar>
                    <div className="bg-secondary text-secondary-foreground rounded-lg px-3 py-2 text-sm space-x-1">
                      <span className="animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]">.</span>
                      <span className="animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite_0.2s]">.</span>
                      <span className="animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite_0.4s]">.</span>
                    </div>
                  </div>
                )}
              </CardContent>

              <CardFooter className="p-4 border-t bg-background flex flex-col items-start gap-2">
                 {actions.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {actions.map((action, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => handleActionClick(action.next)}
                        >
                          {action.text}
                        </Button>
                      ))}
                    </div>
                  )}
                <div className="flex items-center w-full gap-2 bg-card p-2 rounded-lg shadow-sm border">
                  <form onSubmit={handleFormSubmit} className="flex w-full items-center space-x-2">
                    <Input
                      id="message"
                      placeholder={messages.length <=1 ? "e.g. I want to buy a Samsung S24..." : "Type your message..."}
                      className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      autoComplete="off"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                    />
                    <Button type="submit" size="icon" className="rounded-lg">
                      <Send className="h-4 w-4" />
                      <span className="sr-only">Send</span>
                    </Button>
                  </form>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        className="fixed bottom-4 right-4 rounded-full w-14 h-14 shadow-lg z-50 text-primary-foreground"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isOpen ? 'x' : 'msg'}
            initial={{ opacity: 0, rotate: -30, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            {isOpen ? <X /> : <MessageSquare />}
          </motion.div>
        </AnimatePresence>
      </Button>
    </>
  );
}
