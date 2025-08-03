
"use client";

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, MessageSquare, Send, X, LoaderCircle, User, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { websiteChat } from '@/ai/flows/website-chat';
import { useToast } from '@/hooks/use-toast';
import useLocalStorage from '@/hooks/use-local-storage';

interface Message {
    sender: 'user' | 'bot';
    text: string;
    suggestedTool?: {
        name: string;
        path: string;
    };
}

interface UserInfo {
    name?: string;
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useLocalStorage<Message[]>('chat_messages', []);
    const [userInfo, setUserInfo] = useLocalStorage<UserInfo>('chat_user_info', {});
    const [inputValue, setInputValue] = useState('');
    const [isPending, startTransition] = useTransition();
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const { toast } = useToast();
    const router = useRouter();
    
    // Add initial welcome message if chat is empty
    useEffect(() => {
        if (messages.length === 0) {
            let welcomeText = "Hello! How can I help you with AB ToolKit today? Feel free to ask about our tools.";
            if (userInfo.name) {
                welcomeText = `Hey ${userInfo.name}! How can I help you with AB ToolKit today?`;
            }
            setMessages([{ sender: 'bot', text: welcomeText }]);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    const handleSendMessage = () => {
        if (inputValue.trim() === '' || isPending) return;

        const userMessage: Message = { sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        startTransition(async () => {
            try {
                const response = await websiteChat({ message: inputValue });
                
                // Check if the AI used the saveContactInfo tool
                if (response.response.includes("I have your information")) {
                   // A simple way to extract the name. In a real app, this would be more robust.
                   const nameMatch = inputValue.match(/(?:my name is|I'm|I am)\s+(\w+)/i);
                   if (nameMatch && nameMatch[1]) {
                       setUserInfo({ name: nameMatch[1] });
                   }
                }
                
                const botMessage: Message = { 
                    sender: 'bot', 
                    text: response.response,
                    suggestedTool: response.suggestedTool
                };
                setMessages(prev => [...prev, botMessage]);
            } catch (error) {
                console.error("Chatbot error:", error);
                const errorMessage: Message = { sender: 'bot', text: "I'm sorry, I'm having trouble connecting. Please try again later." };
                setMessages(prev => [...prev, errorMessage]);
                toast({
                    variant: 'destructive',
                    title: 'Chatbot Error',
                    description: 'Could not get a response from the server.',
                });
            }
        });
    };
    
    const handleToolRedirect = (path: string) => {
        setIsOpen(false);
        router.push(path);
    };

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);

    return (
        <>
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="fixed bottom-5 right-5 z-50"
            >
                <Button
                    onClick={() => setIsOpen(!isOpen)}
                    size="icon"
                    className="rounded-full w-16 h-16 shadow-lg"
                    aria-label="Toggle Chatbot"
                >
                    {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
                </Button>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-24 right-5 z-50 w-full max-w-sm"
                    >
                        <Card className="shadow-2xl">
                            <CardHeader className="flex flex-row items-center gap-3">
                                <Bot className="w-8 h-8 text-primary" />
                                <div>
                                    <h3 className="font-bold text-lg">AB ToolKit Assistant</h3>
                                    <p className="text-sm text-muted-foreground">Ask me about our tools!</p>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ScrollArea className="h-80 pr-4" ref={scrollAreaRef}>
                                    <div className="space-y-4">
                                        {messages.map((message, index) => (
                                            <div key={index} className={`flex flex-col gap-2 ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                                <div className={`flex gap-3 max-w-xs ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                                    {message.sender === 'bot' && <Bot className="w-6 h-6 text-primary flex-shrink-0" />}
                                                    <div className={`rounded-lg px-4 py-2 ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                                        <p className="text-sm">{message.text}</p>
                                                    </div>
                                                    {message.sender === 'user' && <User className="w-6 h-6 text-muted-foreground flex-shrink-0" />}
                                                </div>
                                                {message.sender === 'bot' && message.suggestedTool && (
                                                    <Button variant="outline" size="sm" className="ml-9" onClick={() => handleToolRedirect(message.suggestedTool!.path)}>
                                                        Go to {message.suggestedTool.name}
                                                        <ArrowRight className="ml-2 h-4 w-4"/>
                                                    </Button>
                                                )}
                                            </div>
                                        ))}
                                        {isPending && (
                                            <div className="flex gap-3">
                                                <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                                                <div className="rounded-lg px-4 py-2 bg-muted flex items-center">
                                                    <LoaderCircle className="w-5 h-5 animate-spin"/>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                            <CardFooter>
                                <form
                                    onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                                    className="flex w-full items-center space-x-2"
                                >
                                    <Input
                                        placeholder="Type your message..."
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        disabled={isPending}
                                    />
                                    <Button type="submit" size="icon" disabled={isPending}>
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </form>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
