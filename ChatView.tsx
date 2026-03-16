'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  MoreHorizontal, 
  Send, 
  Paperclip, 
  Image as ImageIcon, 
  Video, 
  FileText,
  Mic,
  Smile,
  Loader2,
  BadgeCheck,
  Trash2,
  Copy,
  Check
} from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  status: 'sending' | 'sent' | 'delivered';
}

interface ChatViewProps {
  user: any;
  onBack: () => void;
  isDarkMode: boolean;
  textColor: string;
  borderColor: string;
  mutedColor: string;
  bgColor: string;
  cardBg: string;
}

const CopyButton = ({ content, className = "" }: { content: string, className?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy}
      className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors text-muted hover:text-teal ${className}`}
      title="Copy"
    >
      {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
    </button>
  );
};

export default function ChatView({
  user,
  onBack,
  isDarkMode,
  textColor,
  borderColor,
  mutedColor,
  bgColor,
  cardBg
}: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: `Hello! I am **HINGA.ai**, your personal assistant. How can I help you today? \n\nYou can ask me about: \n- SocialFi trends \n- Investment tips \n- How to use TakeTalon`,
      timestamp: new Date(),
      status: 'delivered'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showUploadMenu, setShowUploadMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleDeleteMessage = (id: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
      status: 'sending'
    };

    setInputValue('');
    
    // Visual delay for user message as requested
    setTimeout(() => {
      setMessages(prev => [...prev, { ...userMessage, status: 'sent' }]);
    }, 600);

    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || '' });
      const model = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: inputValue,
        config: {
          systemInstruction: "You are HINGA.ai, a helpful AI assistant for the TakeTalon SocialFi platform. You are friendly, professional, and knowledgeable about social finance, blockchain, and the East African market (especially Burundi). Use markdown for formatting. Keep responses concise but helpful. When providing code, use code blocks."
        }
      });

      const response = await model;
      const aiResponseText = response.text || "I'm sorry, I couldn't process that.";

      // Letter writing effect
      let currentText = '';
      const aiMessageId = (Date.now() + 1).toString();
      
      setMessages(prev => [...prev, {
        id: aiMessageId,
        role: 'ai',
        content: '',
        timestamp: new Date(),
        status: 'delivered'
      }]);

      setIsTyping(false);

      const words = aiResponseText.split(' ');
      let wordIndex = 0;

      const interval = setInterval(() => {
        if (wordIndex < words.length) {
          currentText += (wordIndex === 0 ? '' : ' ') + words[wordIndex];
          setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId ? { ...msg, content: currentText } : msg
          ));
          wordIndex++;
        } else {
          clearInterval(interval);
        }
      }, 50); // Adjust speed for "letter writing" feel

    } catch (error) {
      console.error("Gemini Error:", error);
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'ai',
        content: "Sorry, I'm having trouble connecting right now. Please try again later.",
        timestamp: new Date(),
        status: 'delivered'
      }]);
    }
  };

  return (
    <div className={`flex flex-col h-full ${bgColor}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${borderColor} flex items-center justify-between sticky top-0 z-10 ${bgColor}/80 backdrop-blur-md`}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className={`${textColor} hover:text-teal transition-colors`}>
            <ArrowLeft size={22} />
          </button>
          <div className="relative">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-border/30">
              <Image src={user.avatar} alt={user.name} width={40} height={40} className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-bg" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h3 className={`text-[15px] font-black ${textColor}`}>{user.name}</h3>
              {user.isAi && <BadgeCheck size={14} className="text-teal" fill="currentColor" fillOpacity={0.2} />}
            </div>
            <p className="text-[10px] text-success font-bold uppercase tracking-widest">Online</p>
          </div>
        </div>
        <button className={mutedColor}>
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className="relative group">
                <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed break-words ${
                  msg.role === 'user' 
                    ? 'bg-teal text-black font-medium rounded-tr-none' 
                    : `${cardBg} border ${borderColor} ${textColor} rounded-tl-none`
                }`}>
                  <div className="markdown-body max-w-full overflow-hidden">
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ children }) => <div className="mb-3 last:mb-0">{children}</div>,
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          const lang = match ? match[1] : '';
                          const codeContent = String(children).replace(/\n$/, '');
                          
                          if (!inline) {
                            return (
                              <div className="my-4 rounded-xl overflow-hidden border border-white/10 bg-black/40 max-w-full">
                                <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">{lang || 'code'}</span>
                                  <CopyButton content={codeContent} />
                                </div>
                                <div className="overflow-x-auto">
                                  <pre className="p-4 text-xs leading-relaxed">
                                    <code className={className} {...props}>
                                      {children}
                                    </code>
                                  </pre>
                                </div>
                              </div>
                            );
                          }
                          return (
                            <code className={`${className} bg-white/10 px-1.5 py-0.5 rounded text-teal`} {...props}>
                              {children}
                            </code>
                          );
                        }
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
                
                {/* Message Actions */}
                <div className={`absolute top-0 ${msg.role === 'user' ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1`}>
                  <CopyButton content={msg.content} />
                  <button 
                    onClick={() => handleDeleteMessage(msg.id)}
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-muted hover:text-red-500"
                    title="Remove"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-1.5 px-1">
                <span className={`text-[10px] ${mutedColor} font-medium`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.role === 'user' && (
                  <span className={`text-[10px] ${msg.status === 'sending' ? 'text-muted' : 'text-teal'}`}>
                    {msg.status === 'sending' ? '...' : '✓✓'}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className={`${cardBg} border ${borderColor} px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2`}>
              <div className="flex gap-1">
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-teal rounded-full" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-teal rounded-full" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-teal rounded-full" />
              </div>
              <span className={`text-[12px] ${mutedColor} font-bold italic`}>HINGA is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className={`p-4 border-t ${borderColor} ${bgColor}`}>
        <div className="flex items-end gap-2">
          <div className="relative">
            <button 
              onClick={() => setShowUploadMenu(!showUploadMenu)}
              className={`p-2.5 rounded-xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${mutedColor} hover:text-teal transition-all`}
            >
              <Paperclip size={20} />
            </button>
            
            <AnimatePresence>
              {showUploadMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className={`absolute bottom-14 left-0 ${cardBg} border ${borderColor} rounded-2xl p-2 shadow-2xl z-50 min-w-[160px]`}
                >
                  {[
                    { icon: ImageIcon, label: 'Image', color: 'text-teal' },
                    { icon: Video, label: 'Video', color: 'text-violet' },
                    { icon: FileText, label: 'Document', color: 'text-orange' },
                  ].map((item, i) => (
                    <button 
                      key={i}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:${isDarkMode ? 'bg-white/5' : 'bg-black/5'} transition-all`}
                    >
                      <item.icon size={18} className={item.color} />
                      <span className={`text-xs font-bold ${textColor}`}>{item.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className={`flex-1 flex items-center ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border ${borderColor} rounded-2xl px-3 py-1.5 transition-all focus-within:border-teal/50`}>
            <button className={`${mutedColor} hover:text-teal p-1.5`}>
              <Smile size={20} />
            </button>
            <textarea
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Type a message..."
              className={`flex-1 bg-transparent border-none outline-none px-2 py-1.5 text-[14px] ${textColor} placeholder:${mutedColor} resize-none max-h-32`}
            />
            <div className="flex items-center">
              <button className={`${mutedColor} hover:text-teal p-1.5`}>
                <Mic size={20} />
              </button>
            </div>
          </div>

          <button 
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className={`p-3 rounded-xl ${inputValue.trim() ? 'bg-teal text-black shadow-lg shadow-teal/20' : `${isDarkMode ? 'bg-white/5' : 'bg-black/5'} ${mutedColor}`} transition-all active:scale-95`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
