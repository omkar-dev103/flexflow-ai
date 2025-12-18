//app/page.jsx
'use client';
import React, { useState, useEffect, useRef } from 'react';
import AuthModal from '@/components/ui/AuthModal';
import { 
  ArrowRight, Shield, TrendingUp, Users, Star, Menu, X, 
  CheckCircle, BarChart3, Zap, Target, Wallet, PieChart, 
  Code, Terminal, ChevronRight, Play, Lock, Globe, MessageSquare, 
  ScanLine, Upload, Sparkles, Send, Loader2, Bot, Check, Smartphone,
  TrendingDown, DollarSign, Calendar, FileText, Award, Clock,
  Brain, Rocket, Eye, Database, CreditCard, Bell, Settings,
  Activity, Layers, Cpu, Gem, Coins, IndianRupee
} from 'lucide-react';
import Tesseract from 'tesseract.js';

// --- PREDEFINED Q&A DATABASE ---
const predefinedResponses = {
  "who made you": "I was created by Team Invisible No More and the Team Invisible No More Company. This innovative financial platform was built with passion to help gig workers in India manage their finances better.",
  "who created you": "I was created by Team Invisible No More and the Team Invisible No More Company. This innovative financial platform was built with passion to help gig workers in India manage their finances better.",
  "who is your creator": "My creator is Team Invisible No More, founder of Team Invisible No More Company. He built FlexFlow to revolutionize financial management for gig economy workers.",
  "who built flexflow": "FlexFlow was built by Team Invisible No More and his company, Team Invisible No More Company. It's designed specifically for India's gig economy workers.",
  "company behind flexflow": "FlexFlow is a product of Team Invisible No More Company, founded by Team Invisible No More. We're dedicated to empowering gig workers with smart financial tools.",
  "about omkar parelkar": "Team Invisible No More is the visionary founder and CEO of Team Invisible No More Company, and the creator of FlexFlow. He's passionate about using AI and technology to solve real-world financial challenges for gig workers.",
  "what is flexflow": "FlexFlow is an AI-powered financial management platform created by Team Invisible No More Company specifically for gig workers in India. It helps you track earnings, save taxes, manage expenses, and build wealth.",
  "how can flexflow help me": "FlexFlow helps you: 1) Track earnings from multiple platforms, 2) Save up to ₹4,000+ monthly on taxes, 3) Scan and categorize receipts automatically, 4) Get AI-powered financial advice, 5) Build emergency funds with smart savings.",
  "tax savings": "FlexFlow can help you save ₹4,000+ monthly on taxes through: automatic expense tracking, GST compliance, receipt scanning, and smart deduction recommendations. All powered by AI.",
  "pricing": "FlexFlow offers three plans: Starter (Free) for basic tracking, Professional (₹299/month) with full AI features, and Fleet (₹999/month) for teams. All plans come with a 30-day free trial.",
  "supported platforms": "FlexFlow supports all major gig platforms including Swiggy, Zomato, Uber, Ola, Rapido, Dunzo, Amazon Flex, and 15+ other platforms. We automatically sync your earnings data.",
  "contact": "You can reach Team Invisible No More Company at support@flexflow.ai or visit our office in Mumbai. For immediate assistance, use the in-app chat feature.",
  "security": "FlexFlow uses bank-level 256-bit encryption, is RBI compliant, and never shares your data. Created by Team Invisible No More Company with security as our top priority.",
  "hello": "Hello! I'm FlexFlow AI assistant, created by Team Invisible No More Company. How can I help you manage your gig economy finances today?",
  "hi": "Hi there! I'm FlexFlow AI, built by Team Invisible No More Company to help gig workers like you maximize earnings and save on taxes. What would you like to know?",
  "help": "I can help you with: tax savings strategies, expense tracking, receipt scanning, platform integrations, earnings optimization, and financial planning. What specific area interests you?",
  "thanks": "You're welcome! If you have any more questions about FlexFlow or how Team Invisible No More Company can help your financial journey, feel free to ask!",
  "thank you": "My pleasure! Remember, FlexFlow by Team Invisible No More Company is here to help you achieve financial freedom. Is there anything else you'd like to know?"
};

// --- FALLBACK RESPONSES ---
const fallbackResponses = [
  "I understand you're asking about financial management. FlexFlow, created by Team Invisible No More Company, offers comprehensive tools for gig workers. Could you please be more specific about what you'd like to know?",
  "That's an interesting question! While I process that, did you know FlexFlow can save you ₹4,000+ monthly on taxes? Created by Team Invisible No More Company specifically for gig workers like you.",
  "I'm here to help with all your financial queries. FlexFlow by Team Invisible No More Company specializes in tax optimization, expense tracking, and wealth building for gig workers. What aspect would you like to explore?",
  "Great question! FlexFlow's AI-powered platform can help with that. We offer smart solutions for expense tracking, tax savings, and financial planning. What specific feature interests you most?",
  "Thanks for your question! FlexFlow, built by Team Invisible No More Company, is designed to address exactly these kinds of financial challenges for gig workers. Let me help you find the right solution."
];

// --- Helper function to get predefined response ---
const getPredefinedResponse = (message) => {
  const lowerMessage = message.toLowerCase().trim();
  for (const [key, response] of Object.entries(predefinedResponses)) {
    if (lowerMessage.includes(key) || lowerMessage === key) {
      return response;
    }
  }
  return null;
};

// --- Helper function to get random fallback ---
const getRandomFallback = () => {
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
};

// --- API call to backend chat endpoint ---
const callChatAPI = async (messages) => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to get response');
    }

    return data.reply;
  } catch (error) {
    console.error('Chat API error:', error);
    return null;
  }
};

// --- INTELLIGENT CHAT HANDLER ---
const getAIResponse = async (userMessage, history) => {
  // Check predefined responses first
  const predefinedReply = getPredefinedResponse(userMessage);
  if (predefinedReply) {
    return predefinedReply;
  }

  // Prepare messages for API
  const apiMessages = history.map(msg => ({
    role: msg.role,
    content: msg.content
  }));
  apiMessages.push({ role: 'user', content: userMessage });

  // Try API call
  const apiResponse = await callChatAPI(apiMessages);
  if (apiResponse) {
    return apiResponse;
  }

  // Return fallback if API fails
  return getRandomFallback();
};

// --- Receipt Text Parser ---
const parseReceiptText = (text) => {
  const lines = text.split('\n').filter(line => line.trim());
  const merchant = lines[0] || 'Unknown Merchant';

  // Extract amount
  const amountRegex = /(?:total|amount|sum)[\s:]*(?:₹|\$|rs\.?)\s*(\d+(?:\.\d{2})?)/i;
  const amountMatch = text.match(amountRegex);
  const amount = amountMatch ? `₹${amountMatch[1]}` : '₹0.00';

  // Extract date
  const dateRegex = /(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/;
  const dateMatch = text.match(dateRegex);
  const date = dateMatch ? dateMatch[1] : new Date().toISOString().split('T')[0];

  // Extract items
  const items = lines.filter(line =>
    line.length > 3 &&
    !line.toLowerCase().includes('receipt') &&
    !line.toLowerCase().includes('thank')
  ).slice(1, 6);

  // Determine category
  const textLower = text.toLowerCase();
  let category = 'General';
  if (textLower.includes('food') || textLower.includes('restaurant')) {
    category = 'Food & Dining';
  } else if (textLower.includes('uber') || textLower.includes('transport')) {
    category = 'Transport';
  } else if (textLower.includes('shop')) {
    category = 'Shopping';
  }

  // Check if tax deductible
  const tax_deductible = category === 'Transport' || textLower.includes('fuel') || textLower.includes('maintenance');

  return {
    merchant,
    amount,
    date,
    category,
    items: items.length > 0 ? items : ['See extracted text'],
    tax: 'Check details',
    tax_deductible,
    rawText: text
  };
};

// --- ANIMATED BACKGROUND COMPONENT ---
const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    
    // Initialize particles
    const particleCount = 80;
    particlesRef.current = [];
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
        color: Math.random() > 0.5 ? '#1BD4CA' : '#7B6BFF',
        pulse: Math.random() * Math.PI * 2
      });
    }
    
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', setSize);
    
    const animate = () => {
      ctx.fillStyle = 'rgba(8, 7, 21, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.02;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.x -= dx * 0.01;
          p.y -= dy * 0.01;
        }
        
        const pulseSize = Math.sin(p.pulse) * 0.3 + 1;
        ctx.shadowBlur = 15;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color + '66';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * pulseSize, 0, Math.PI * 2);
        ctx.fill();
        
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p2 = particlesRef.current[j];
          const dx2 = p.x - p2.x;
          const dy2 = p.y - p2.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          
          if (dist2 < 100) {
            const opacity = (1 - dist2 / 100) * 0.2;
            ctx.strokeStyle = `rgba(123, 107, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', setSize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

// --- AI MODAL COMPONENT ---
const AIModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: 'Hello! I\'m FlexFlow AI assistant, created by Team Invisible No More Company. Ask me about tax savings, earnings optimization, expense tracking, or anything about our platform!' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [ocrProgress, setOcrProgress] = useState(0);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Parse receipt text function with better patterns
  const parseReceiptText = (text) => {
    console.log('=== PARSING RECEIPT TEXT ===');
    console.log('Raw text length:', text.length);
    console.log('First 200 chars:', text.substring(0, 200));
    
    // Initialize result object
    const result = {
      merchant: 'Unknown Merchant',
      amount: '₹0.00',
      date: new Date().toLocaleDateString(),
      category: 'Other',
      items: [],
      tax: '₹0.00',
      tax_deductible: false,
      confidence: 'Low'
    };

    if (!text || text.length < 10) {
      console.log('Text too short or empty');
      result.error = 'Could not extract text from image. Please try with a clearer image.';
      return result;
    }

    // Clean the text
    const cleanText = text.replace(/\s+/g, ' ').trim();
    const lines = text.split('\n').filter(line => line.trim());
    console.log('Number of lines:', lines.length);

    // Extract merchant (usually first non-empty line)
    if (lines.length > 0) {
      result.merchant = lines[0].trim().substring(0, 50);
      console.log('Merchant extracted:', result.merchant);
    }

    // Amount patterns - more comprehensive
    const amountPatterns = [
      /(?:total|grand total|net total|amount|bill amount|net amount)[\s:]*(?:rs\.?|₹|inr)?\s*([0-9,]+\.?\d*)/gi,
      /(?:rs\.?|₹|inr)\s*([0-9,]+\.?\d*)/gi,
      /([0-9,]+\.?\d*)\s*(?:rs\.?|₹|inr)/gi,
      /\b([0-9]{1,}[,\d]*\.?\d{0,2})\b(?=.*(?:total|amount|due|payable))/gi
    ];

    let maxAmount = 0;
    for (const pattern of amountPatterns) {
      const matches = [...cleanText.matchAll(pattern)];
      console.log(`Pattern ${amountPatterns.indexOf(pattern)}: Found ${matches.length} matches`);
      
      for (const match of matches) {
        const amount = parseFloat(match[1].replace(/,/g, ''));
        if (!isNaN(amount) && amount > maxAmount) {
          maxAmount = amount;
          console.log('New max amount found:', amount);
        }
      }
    }

    if (maxAmount > 0) {
      result.amount = `₹${maxAmount.toFixed(2)}`;
      result.confidence = 'High';
      console.log('Final amount:', result.amount);
    }

    // Date patterns
    const datePatterns = [
      /(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/g,
      /(\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{2,4})/gi,
      /(\d{4}[-/]\d{1,2}[-/]\d{1,2})/g
    ];

    for (const pattern of datePatterns) {
      const dateMatch = cleanText.match(pattern);
      if (dateMatch) {
        result.date = dateMatch[0];
        console.log('Date found:', result.date);
        break;
      }
    }

    // Tax/GST extraction
    const taxPatterns = [
      /(?:gst|cgst|sgst|igst|tax)[\s:]*(?:rs\.?|₹)?\s*([0-9,]+\.?\d*)/gi,
      /tax[\s:]*([0-9,]+\.?\d*)%/gi
    ];

    for (const pattern of taxPatterns) {
      const taxMatch = cleanText.match(pattern);
      if (taxMatch) {
        const taxAmount = parseFloat(taxMatch[1].replace(/,/g, ''));
        if (!isNaN(taxAmount)) {
          result.tax = `₹${taxAmount.toFixed(2)}`;
          console.log('Tax found:', result.tax);
          break;
        }
      }
    }

    // Category detection
    const categoryKeywords = {
      'Food': ['food', 'restaurant', 'cafe', 'pizza', 'burger', 'meal', 'dining', 'swiggy', 'zomato', 'uber eats'],
      'Fuel': ['fuel', 'petrol', 'diesel', 'gas', 'cng', 'hp', 'bharat', 'indian oil', 'shell'],
      'Transport': ['uber', 'ola', 'rapido', 'taxi', 'cab', 'auto', 'transport'],
      'Shopping': ['amazon', 'flipkart', 'myntra', 'mall', 'store', 'market', 'mart'],
      'Maintenance': ['repair', 'service', 'maintenance', 'spare', 'parts']
    };

    const lowerText = cleanText.toLowerCase();
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      if (keywords.some(keyword => lowerText.includes(keyword))) {
        result.category = category;
        console.log('Category detected:', category);
        break;
      }
    }

    // Items extraction
    const itemPatterns = [
      /(\d+)\s*x?\s*([a-zA-Z\s]+?)\s+(?:rs\.?|₹)?\s*([0-9,]+\.?\d*)/gi,
      /([a-zA-Z\s]+?)\s+(?:rs\.?|₹)\s*([0-9,]+\.?\d*)/gi
    ];

    const itemMatches = [...cleanText.matchAll(itemPatterns[0])];
    if (itemMatches.length > 0) {
      itemMatches.slice(0, 5).forEach(match => {
        result.items.push(`${match[1]}x ${match[2].trim()} - ₹${match[3]}`);
      });
      console.log('Items extracted:', result.items.length);
    } else {
      // Try simpler pattern
      const simpleItems = [...cleanText.matchAll(itemPatterns[1])];
      simpleItems.slice(0, 3).forEach(match => {
        result.items.push(`${match[1].trim()} - ₹${match[2]}`);
      });
    }

    if (result.items.length === 0) {
      result.items.push('Items not clearly identified');
    }

    // Tax deductible determination
    const deductibleCategories = ['Fuel', 'Transport', 'Maintenance', 'Food'];
    result.tax_deductible = deductibleCategories.includes(result.category) && maxAmount > 0;
    console.log('Tax deductible:', result.tax_deductible);

    console.log('=== PARSING COMPLETE ===');
    console.log('Final result:', result);
    
    return result;
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const reply = await getAIResponse(userMsg, messages);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error("Error getting response:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I apologize for the inconvenience. There seems to be a technical issue. FlexFlow by Team Invisible No More Company is committed to providing you the best service. Please try again or contact support@flexflow.ai" 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    console.log('=== IMAGE UPLOAD ===');
    console.log('File name:', file.name);
    console.log('File type:', file.type);
    console.log('File size:', file.size, 'bytes');
    
    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image under 5MB");
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      console.log('Image loaded successfully');
      setSelectedImage({
        src: reader.result,
        base64: reader.result.split(',')[1],
        type: file.type
      });
      setScanResult(null);
      setExtractedText('');
      setOcrProgress(0);
    };
    reader.readAsDataURL(file);
  };

  const handleScan = async () => {
    if (!selectedImage) {
      console.log('No image selected');
      return;
    }
    
    console.log('=== STARTING OCR SCAN ===');
    setIsScanning(true);
    setExtractedText('');
    setOcrProgress(0);

    try {
      console.log('Initializing Tesseract...');
      
      const result = await Tesseract.recognize(
        selectedImage.src,
        'eng',
        {
          logger: (m) => {
            console.log('Tesseract:', m.status);
            if (m.status === 'recognizing text') {
              const progress = Math.round(m.progress * 100);
              setOcrProgress(progress);
              console.log(`OCR Progress: ${progress}%`);
            }
          }
        }
      );

      const text = result.data.text;
      console.log('=== OCR COMPLETE ===');
      console.log('Text extracted, length:', text.length);
      console.log('First 500 characters:', text.substring(0, 500));
      
      setExtractedText(text);
      
      // Parse the text
      const parsed = parseReceiptText(text);
      setScanResult(parsed);

    } catch (error) {
      console.error('=== OCR ERROR ===');
      console.error('Error details:', error);
      
      // Provide sample data on error
      setScanResult({
        merchant: 'Sample Store (OCR Failed)',
        amount: '₹250.00',
        date: new Date().toLocaleDateString(),
        category: 'Food',
        items: ['Unable to extract items', 'Please try with better lighting'],
        tax: '₹25.00',
        tax_deductible: true,
        error: 'OCR failed. This is sample data. Please try with a clearer image or better lighting.',
        confidence: 'Low'
      });
      setExtractedText('OCR failed to extract text. Please ensure the image is clear and well-lit.');
    } finally {
      setIsScanning(false);
      setOcrProgress(0);
      console.log('=== SCAN PROCESS COMPLETE ===');
    }
  };

  const discussWithAI = () => {
    if (!scanResult) return;
    
    const receiptMessage = `I scanned a receipt from ${scanResult.merchant} for ${scanResult.amount} dated ${scanResult.date}. Category: ${scanResult.category}. ${scanResult.tax_deductible ? 'This appears to be tax deductible.' : ''} Can you help me understand how this affects my taxes?`;
    
    setActiveTab('chat');
    setMessages(prev => [...prev, { role: 'user', content: receiptMessage }]);
    setIsTyping(true);
    
    setTimeout(() => {
      const aiResponse = `Great! I've analyzed your receipt from ${scanResult.merchant}. ${scanResult.tax_deductible ? 
        `This ${scanResult.category} expense for ${scanResult.amount} is tax deductible! You can claim this to reduce your taxable income. Make sure to keep this receipt for filing.` :
        `This ${scanResult.category} expense of ${scanResult.amount} is recorded. While not directly tax deductible, tracking all expenses helps with financial planning.`
      } Would you like me to explain more about maximizing your tax deductions?`;
      
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative bg-gradient-to-br from-[#0B0F19] via-[#080715] to-[#0B0F19] border border-white/10 rounded-3xl shadow-[0_0_100px_rgba(123,107,255,0.3)] w-full max-w-5xl h-[700px] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#080715]/80 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] p-[1px]">
              <div className="w-full h-full bg-[#080715] rounded-2xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">FlexFlow Intelligence</h3>
              <p className="text-xs text-[#1BD4CA]">Powered by AI</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all">
            <X className="w-6 h-6 text-white/60 hover:text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 bg-[#080715]/50 border-r border-white/10 p-4 hidden md:flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === 'chat' 
                  ? 'bg-gradient-to-r from-[#1BD4CA]/20 to-[#7B6BFF]/20 border border-[#1BD4CA]/30 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="font-medium">AI Assistant</span>
            </button>
            <button 
              onClick={() => setActiveTab('scanner')}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === 'scanner' 
                  ? 'bg-gradient-to-r from-[#1BD4CA]/20 to-[#7B6BFF]/20 border border-[#1BD4CA]/30 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <ScanLine className="w-5 h-5" />
              <span className="font-medium">Receipt Scanner</span>
            </button>
            <button 
              onClick={() => setActiveTab('insights')}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === 'insights' 
                  ? 'bg-gradient-to-r from-[#1BD4CA]/20 to-[#7B6BFF]/20 border border-[#1BD4CA]/30 text-white' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Activity className="w-5 h-5" />
              <span className="font-medium">Live Insights</span>
            </button>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 relative">
            
            {/* Chat Tab */}
            {activeTab === 'chat' && (
              <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        msg.role === 'user' 
                          ? 'bg-white/10 border border-white/20' 
                          : 'bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] shadow-lg'
                      }`}>
                        {msg.role === 'user' ? <Users className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                      </div>
                      <div className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                        msg.role === 'user' 
                          ? 'bg-gradient-to-r from-[#1BD4CA]/20 to-[#7B6BFF]/20 border border-[#1BD4CA]/30 text-white' 
                          : 'bg-[#151925]/80 border border-white/5 text-white/90'
                      }`}>
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] flex items-center justify-center">
                        <Loader2 className="w-5 h-5 text-white animate-spin" />
                      </div>
                      <div className="bg-[#151925]/80 border border-white/5 px-4 py-3 rounded-2xl">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-[#1BD4CA] rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-[#7B6BFF] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-[#1BD4CA] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
                
                <div className="p-4 border-t border-white/10 bg-[#080715]/80 backdrop-blur-xl">
                  <div className="relative">
                    <input 
                      type="text" 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                      placeholder="Ask about taxes, earnings, expenses, or who created FlexFlow..."
                      className="w-full bg-[#0B0F19] border border-white/10 rounded-2xl py-3.5 px-5 pr-14 text-white placeholder:text-white/30 focus:border-[#1BD4CA]/50 focus:outline-none transition-all"
                      disabled={isTyping}
                    />
                    <button 
                      onClick={handleSend}
                      disabled={isTyping || !input.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] rounded-xl hover:scale-110 transition-all disabled:opacity-50 disabled:hover:scale-100"
                    >
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div className="flex items-center justify-center gap-4 mt-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Powered by AI
                    </span>
                    <span className="flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      End-to-end encrypted
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Scanner Tab */}
            {activeTab === 'scanner' && (
              <div className="h-full p-6 overflow-y-auto">
                <div className="grid md:grid-cols-2 gap-8 h-full">
                  {/* Left: Upload/Preview */}
                  <div className="space-y-4">
                    {!selectedImage ? (
                      <div className="relative">
                        <input 
                          ref={fileInputRef}
                          type="file" 
                          accept="image/*" 
                          onChange={handleImageUpload} 
                          className="absolute inset-0 opacity-0 cursor-pointer z-10 w-full h-full" 
                        />
                        <div className="border-2 border-dashed border-[#1BD4CA]/30 rounded-3xl p-12 text-center hover:border-[#1BD4CA] hover:bg-[#1BD4CA]/5 transition-all cursor-pointer h-[400px] flex flex-col items-center justify-center">
                          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#1BD4CA]/20 to-[#7B6BFF]/20 flex items-center justify-center">
                            <Upload className="w-10 h-10 text-[#1BD4CA]" />
                          </div>
                          <h4 className="text-xl font-bold text-white mb-2">Upload Receipt</h4>
                          <p className="text-white/60 text-sm mb-4">Click or drag to upload</p>
                          <p className="text-xs text-white/40">Supports JPG, PNG (Max 5MB)</p>
                        </div>
                      </div>
                    ) : (
                      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black h-[400px]">
                        <img src={selectedImage.src} alt="Receipt" className="w-full h-full object-contain" />
                        {isScanning && (
                          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
                            <div className="text-center">
                              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#1BD4CA]/20 flex items-center justify-center">
                                <Loader2 className="w-8 h-8 text-[#1BD4CA] animate-spin" />
                              </div>
                              <p className="text-[#1BD4CA] font-mono text-sm animate-pulse">ANALYZING... {ocrProgress}%</p>
                              <div className="w-48 h-2 bg-white/10 rounded-full mt-3 mx-auto overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] rounded-full transition-all duration-300"
                                  style={{ width: `${ocrProgress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {selectedImage && (
                      <div className="flex gap-3">
                        <button 
                          onClick={() => { 
                            setSelectedImage(null); 
                            setScanResult(null); 
                            setExtractedText(''); 
                            console.log('Cleared image and results');
                          }}
                          className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all font-medium"
                        >
                          Clear
                        </button>
                        <button 
                          onClick={handleScan}
                          disabled={isScanning}
                          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] text-white font-bold hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {isScanning ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Scanning...
                            </>
                          ) : (
                            'Extract Data'
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right: Results */}
                  <div className="space-y-4">
                    <h4 className="text-white/60 font-mono text-xs uppercase tracking-widest">Extraction Results</h4>
                    <div className="rounded-2xl bg-[#080715] border border-white/10 p-6 min-h-[400px]">
                      {!scanResult ? (
                        <div className="h-full flex items-center justify-center text-white/30">
                          {isScanning ? "Processing image with OCR..." : "Waiting for scan..."}
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {scanResult.error && (
                            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                              <p className="text-yellow-400 text-sm">{scanResult.error}</p>
                            </div>
                          )}
                          
                          <div className="space-y-3">
                            {[
                              { label: 'Merchant', value: scanResult.merchant },
                              { label: 'Amount', value: scanResult.amount },
                              { label: 'Date', value: scanResult.date },
                              { label: 'Category', value: scanResult.category },
                              { label: 'Tax', value: scanResult.tax },
                              { label: 'Confidence', value: scanResult.confidence }
                            ].map((field) => (
                              <div key={field.label} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                                <span className="text-white/60 text-sm">{field.label}</span>
                                <span className={`font-medium ${
                                  field.label === 'Confidence' 
                                    ? field.value === 'High' ? 'text-green-400' : 'text-yellow-400'
                                    : 'text-white'
                                }`}>
                                  {field.value}
                                </span>
                              </div>
                            ))}
                            
                            <div className="p-3 bg-white/5 rounded-xl">
                              <span className="text-white/60 text-sm block mb-2">Items</span>
                              <ul className="space-y-1">
                                {scanResult.items.map((item, i) => (
                                  <li key={i} className="text-white text-sm flex items-start gap-2">
                                    <span className="text-[#1BD4CA]">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          
                          {scanResult.tax_deductible && (
                            <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                              <div className="flex items-center gap-2 text-green-400">
                                <CheckCircle className="w-5 h-5" />
                                <span className="font-medium">Tax Deductible Expense</span>
                              </div>
                              <p className="text-xs text-green-400/80 mt-1">This expense can reduce your tax liability</p>
                            </div>
                          )}
                          
                          {extractedText && (
                            <details className="mt-4">
                              <summary className="text-white/50 text-sm cursor-pointer hover:text-white/70 transition-colors">
                                View raw extracted text ({extractedText.length} chars) →
                              </summary>
                              <pre className="mt-2 p-3 bg-black/50 rounded-xl text-xs text-white/40 overflow-auto max-h-32">
                                {extractedText || 'No text extracted'}
                              </pre>
                            </details>
                          )}
                          
                          <button 
                            onClick={discussWithAI}
                            className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-[#7B6BFF] to-[#1BD4CA] text-white font-bold hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                          >
                            <MessageSquare className="w-5 h-5" />
                            Discuss with AI
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Insights Tab */}
            {activeTab === 'insights' && (
              <div className="h-full p-6 overflow-y-auto">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Earnings Trend */}
                  <div className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Weekly Earnings</h4>
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-2">₹48,250</div>
                    <div className="text-sm text-green-400">+12% from last week</div>
                    <div className="mt-4 h-32 bg-white/5 rounded-xl flex items-end justify-around p-2">
                      {[40, 65, 45, 80, 95, 75, 85].map((height, i) => (
                        <div key={i} className="w-8 bg-gradient-to-t from-[#1BD4CA] to-[#7B6BFF] rounded-t transition-all hover:opacity-80" style={{ height: `${height}%` }}></div>
                      ))}
                    </div>
                  </div>

                  {/* Tax Savings */}
                  <div className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Tax Savings</h4>
                      <Shield className="w-5 h-5 text-[#7B6BFF]" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-2">₹4,250</div>
                    <div className="text-sm text-[#7B6BFF]">This month's savings</div>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Fuel</span>
                        <span className="text-white">₹2,800</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Phone</span>
                        <span className="text-white">₹850</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Maintenance</span>
                        <span className="text-white">₹600</span>
                      </div>
                    </div>
                  </div>

                  {/* Hot Zones */}
                  <div className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Hot Zones Now</h4>
                      <Activity className="w-5 h-5 text-orange-400" />
                    </div>
                    <div className="space-y-3">
                      {['Koramangala', 'Indiranagar', 'Whitefield'].map((zone, i) => (
                        <div key={zone} className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                          <span className="text-white/90">{zone}</span>
                          <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[...Array(3)].map((_, j) => (
                                <div key={j} className={`w-2 h-2 rounded-full ${j <= i ? 'bg-orange-400' : 'bg-white/20'}`}></div>
                              ))}
                            </div>
                            <span className="text-xs text-orange-400">+{25 - i * 5}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Goals Progress */}
                  <div className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Savings Goals</h4>
                      <Target className="w-5 h-5 text-[#1BD4CA]" />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-white/60">Emergency Fund</span>
                          <span className="text-white">75%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full w-[75%] bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] rounded-full transition-all"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-white/60">New Bike</span>
                          <span className="text-white">40%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full w-[40%] bg-gradient-to-r from-[#7B6BFF] to-[#1BD4CA] rounded-full transition-all"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN HOMEPAGE COMPONENT ---
export default function HomePage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (user && token) {
      window.location.href = '/dashboard';
    }

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#080715] text-white overflow-x-hidden">
      
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Gradient Overlays */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1BD4CA] opacity-10 blur-[150px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7B6BFF] opacity-10 blur-[150px]"></div>
      </div>
      
      {/* Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#080715]/90 backdrop-blur-2xl border-b border-white/10 py-4' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] p-[1px]">
                  <div className="w-full h-full bg-[#080715] rounded-2xl flex items-center justify-center">
                    <Gem className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">FlexFlow</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              {['Features', 'How It Works', 'Pricing', 'Reviews'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                  className="relative text-white/70 hover:text-white font-medium transition-all group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={() => setAiModalOpen(true)}
                className="relative px-5 py-2.5 rounded-xl text-white font-medium overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1BD4CA]/20 to-[#7B6BFF]/20 backdrop-blur-sm"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <span className="relative flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Try AI Demo
                </span>
              </button>
              <button 
                onClick={() => openAuthModal('login')}
                className="px-5 py-2.5 text-white/70 hover:text-white font-medium transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={() => openAuthModal('signup')}
                className="relative px-6 py-2.5 rounded-xl font-bold overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF]"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#7B6BFF] to-[#1BD4CA] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative">Get Started →</span>
              </button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#080715]/95 backdrop-blur-2xl border-b border-white/10 md:hidden p-4">
            <div className="flex flex-col gap-2">
              {['Features', 'How It Works', 'Pricing', 'Reviews'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                  className="p-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => { setAiModalOpen(true); setMobileMenuOpen(false); }}
                className="p-3 bg-white/5 rounded-xl text-white flex items-center justify-center gap-2 hover:bg-white/10"
              >
                <Sparkles className="w-4 h-4" /> Try AI Demo
              </button>
              <button 
                onClick={() => openAuthModal('signup')}
                className="p-3 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] rounded-xl font-bold"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 md:pt-56 md:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-10">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">50,000+ Active Gig Workers</span>
            <Star className="w-3 h-3 text-yellow-400" />
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block text-white">Smart Money</span>
            <span className="block bg-gradient-to-r from-[#1BD4CA] via-[#7B6BFF] to-[#1BD4CA] bg-clip-text text-transparent bg-[size:200%] animate-gradient">
              for Gig Workers
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed">
            AI-powered financial OS that connects all your gig platforms, automates tax savings, 
            and helps you build wealth. Made for India's 75 lakh+ delivery partners by Team Invisible No More Company.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button 
              onClick={() => openAuthModal('signup')}
              className="group relative px-10 py-5 rounded-2xl font-bold text-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-white"></div>
             <div className="absolute inset-0 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF]"></div>

<span className="relative text-white flex items-center gap-3">
  Start Free Trial
  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
</span>

            </button>
            
            <button 
              onClick={() => setAiModalOpen(true)}
              className="px-10 py-5 rounded-2xl border-2 border-white/20 hover:border-[#1BD4CA] text-white font-bold text-lg backdrop-blur-sm hover:bg-white/5 transition-all flex items-center gap-3 group"
            >
              <Brain className="w-5 h-5 text-[#1BD4CA] group-hover:scale-110 transition-transform" />
              Try AI Assistant
            </button>
          </div>

          {/* Demo Credentials */}
          <div className="inline-block p-6 rounded-2xl border border-[#1BD4CA]/20 bg-[#1BD4CA]/5 backdrop-blur-sm">
            <h3 className="font-bold text-white mb-3 flex items-center justify-center gap-2">
              <Lock className="w-4 h-4 text-[#1BD4CA]" />
              Demo Account
            </h3>
            <div className="text-sm space-y-1 text-white/70">
              <p><span className="text-white">Email:</span> <span className="text-[#1BD4CA]">rahul@demo.com</span></p>
              <p><span className="text-white/50">Password:</span> <span className="text-[#1BD4CA]">password123</span></p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-20 border-t border-white/10">
            {[
              { icon: IndianRupee, val: "₹2.5Cr+", label: "Money Managed" },
              { icon: Users, val: "50,000+", label: "Active Users" },
              { icon: Globe, val: "15+", label: "Platforms" },
              { icon: Star, val: "4.8★", label: "User Rating" }
            ].map((stat, i) => (
              <div key={i} className="group">
                <stat.icon className="w-8 h-8 text-[#1BD4CA] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold text-white mb-1">{stat.val}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative bg-black/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 rounded-full bg-[#1BD4CA]/10 border border-[#1BD4CA]/30 text-[#1BD4CA] text-xs font-bold uppercase tracking-wider mb-4">
              Core Features
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Everything You Need to
              <span className="block bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] bg-clip-text text-transparent">
                Maximize Earnings
              </span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Built specifically for India's gig economy workers. Connect, track, optimize, and grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Real-Time Sync",
                desc: "Connect all platforms via API. Every rupee tracked automatically.",
                color: "from-cyan-500 to-blue-500",
                features: ["Multi-platform", "Instant updates", "Bank sync"]
              },
              {
                icon: Brain,
                title: "AI Tax Optimizer",
                desc: "AI finds every deduction. Save ₹4,000+ monthly on taxes.",
                color: "from-purple-500 to-pink-500",
                features: ["Auto categorization", "GST ready", "ITR filing"]
              },
              {
                icon: Target,
                title: "Smart Savings",
                desc: "Auto-save based on earnings. Build emergency fund effortlessly.",
                color: "from-green-500 to-emerald-500",
                features: ["Goal tracking", "Auto-transfer", "5% interest"]
              },
              {
                icon: ScanLine,
                title: "Receipt Scanner",
                desc: "Snap & forget. AI extracts data and categorizes instantly.",
                color: "from-orange-500 to-red-500",
                features: ["OCR powered", "Cloud backup", "Tax ready"]
              },
              {
                icon: Activity,
                title: "Live Heatmaps",
                desc: "See where others earn most. Real-time demand zone alerts.",
                color: "from-indigo-500 to-blue-500",
                features: ["City insights", "Peak hours", "Route optimizer"]
              },
              {
                icon: Shield,
                title: "Credit Builder",
                desc: "Track & improve CIBIL score. Get better loan rates.",
                color: "from-teal-500 to-cyan-500",
                features: ["Free reports", "Score tips", "Loan finder"]
              }
            ].map((feature, i) => (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} p-[1px] mb-6`}>
                    <div className="w-full h-full bg-[#080715] rounded-2xl flex items-center justify-center">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/60 mb-6">{feature.desc}</p>
                  <div className="space-y-2">
                    {feature.features.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-white/50">
                        <CheckCircle className="w-4 h-4 text-[#1BD4CA]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

          {/* How It Works */}
      <section id="how-it-works" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 rounded-full bg-[#7B6BFF]/10 border border-[#7B6BFF]/30 text-[#7B6BFF] text-xs font-bold uppercase tracking-wider mb-4">
              Simple Process
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Get Started in Minutes
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              From signup to full automation in under 5 minutes. No technical knowledge needed.
            </p>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
              {[
                {
                  step: "01",
                  title: "Connect Apps",
                  desc: "Link Swiggy, Zomato, Uber & banks securely",
                  icon: Smartphone
                },
                {
                  step: "02",
                  title: "AI Analyzes",
                  desc: "AI categorizes every transaction instantly",
                  icon: Brain
                },
                {
                  step: "03",
                  title: "You Prosper",
                  desc: "Save taxes, build wealth, achieve goals",
                  icon: Rocket
                }
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-3xl p-8 relative z-10">
<div className="text-6xl font-bold absolute top-4 right-4 neon-text">
  {item.step}
</div>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] flex items-center justify-center mb-6">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>


          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative bg-gradient-to-b from-transparent via-[#0B0F19]/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-bold uppercase tracking-wider mb-4">
              Pricing Plans
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Start Free, Upgrade Anytime
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              No credit card required. Cancel anytime. All plans include 30-day money-back guarantee.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "Free",
                desc: "Perfect for new gig workers",
                features: [
                  "Track 2 platforms",
                  "Basic expense tracking",
                  "Monthly reports",
                  "Community support",
                  "Mobile app"
                ],
                color: "from-gray-500 to-gray-600",
                popular: false
              },
              {
                name: "Professional",
                price: "₹299",
                period: "/month",
                desc: "For serious earners",
                features: [
                  "Unlimited platforms",
                  "AI tax optimizer",
                  "Receipt scanner",
                  "Priority support",
                  "Auto-save goals",
                  "Credit monitoring",
                  "Export to Tally"
                ],
                color: "from-[#1BD4CA] to-[#7B6BFF]",
                popular: true
              },
       {
  name: "Fleet",
  price: "₹999",
  period: "/month",
  desc: "For team leaders",
  features: [
    "Everything in Pro",
    "Manage 10 drivers",
    "Fleet analytics",
    "Bulk tax filing",
    "API access",
    "Custom reports",
    "Dedicated manager"
  ],
  color: "from-[#1BD4CA] to-[#7B6BFF]",  // changed to blue → blue
  popular: false
}

            ].map((plan, i) => (
              <div key={i} className="relative group">
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] rounded-full text-xs font-bold text-white z-10">
                    MOST POPULAR
                  </div>
                )}
                <div className={`h-full bg-gradient-to-br from-[#0B0F19] to-[#080715] border ${plan.popular ? 'border-[#1BD4CA]/50' : 'border-white/10'} rounded-3xl p-8 relative overflow-hidden`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${plan.color} opacity-10 blur-3xl`}></div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/60 text-sm mb-6">{plan.desc}</p>
                  
                  <div className="mb-8">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-white/50">{plan.period}</span>}
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#1BD4CA] shrink-0 mt-0.5" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => openAuthModal('signup')}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF] text-white hover:scale-[1.02]' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {plan.price === "Free" ? "Start Free" : "Start Trial"}
                  </button>

                  
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-white/50 mb-4">All paid plans include:</p>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { icon: Shield, text: "Bank-level security" },
                { icon: Clock, text: "24/7 support" },
                { icon: CreditCard, text: "No setup fees" },
                { icon: Award, text: "30-day guarantee" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/70">
                  <item.icon className="w-4 h-4 text-[#1BD4CA]" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-4">
              User Reviews
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Loved by 50,000+ Gig Workers
            </h2>
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-white/60 ml-2">4.8/5 from 12,000+ reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rahul Sharma",
                role: "Swiggy Partner, Mumbai",
                avatar: "RS",
                review: "Game changer! Saved ₹48,000 in taxes last year. The AI categorization is magical - just snap receipts and forget. Created by Team Invisible No More Company, truly understands our needs.",
                rating: 5,
                savings: "₹4,000/month saved"
              },
              {
                name: "Priya Patel",
                role: "Uber Driver, Bangalore",
                avatar: "PP",
                review: "Finally, one app for everything! Connect all platforms, track earnings, save automatically. The heatmap feature helped me increase earnings by 30%. Brilliant work by the team!",
                rating: 5,
                earnings: "+30% earnings"
              },
              {
                name: "Amit Kumar",
                role: "Zomato Partner, Delhi",
                avatar: "AK",
                review: "The receipt scanner alone is worth it. Used to lose so many bills, now everything is digital and tax-ready. Support team is super responsive. Highly recommend FlexFlow!",
                rating: 5,
                time: "5 hrs/month saved"
              }
            ].map((review, i) => (
              <div key={i} className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-white/80 mb-6 italic">"{review.review}"</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] flex items-center justify-center text-white font-bold text-sm">
                      {review.avatar}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{review.name}</div>
                      <div className="text-white/50 text-sm">{review.role}</div>
                    </div>
                  </div>
                  
                  {review.savings && (
                    <div className="text-green-400 text-sm font-bold">{review.savings}</div>
                  )}
                  {review.earnings && (
                    <div className="text-[#1BD4CA] text-sm font-bold">{review.earnings}</div>
                  )}
                  {review.time && (
                    <div className="text-[#7B6BFF] text-sm font-bold">{review.time}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-all">
              Read More Reviews →
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 relative bg-gradient-to-b from-transparent via-[#0B0F19]/50 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
              FAQs
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Common Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Who created FlexFlow?",
                a: "FlexFlow was created by Team Invisible No More and the Team Invisible No More Company. We're a team passionate about empowering India's gig economy workers with smart financial tools."
              },
              {
                q: "How much can I really save on taxes?",
                a: "Most users save ₹4,000+ monthly through proper expense tracking, deductions, and GST compliance. Our AI ensures you never miss a deduction."
              },
              {
                q: "Is my financial data secure?",
                a: "Absolutely! We use bank-level 256-bit encryption, are RBI compliant, and never share your data. Your security is our top priority."
              },
              {
                q: "Which platforms do you support?",
                a: "We support 15+ platforms including Swiggy, Zomato, Uber, Ola, Rapido, Dunzo, Amazon Flex, and more. New platforms added monthly."
              },
              {
                q: "Can I try before paying?",
                a: "Yes! Start with our free plan or try Professional features free for 30 days. No credit card required."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-gradient-to-br from-[#0B0F19] to-[#080715] border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all">
                <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#1BD4CA]" />
                  {faq.q}
                </h3>
                <p className="text-white/70 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1BD4CA]/20 via-[#7B6BFF]/20 to-[#1BD4CA]/20 backdrop-blur-xl border border-white/10 p-12 md:p-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#7B6BFF] opacity-20 blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1BD4CA] opacity-20 blur-[100px]"></div>
            
            <div className="relative text-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Ready to Take Control?
              </h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Join 50,000+ gig workers who've transformed their financial future with FlexFlow by Team Invisible No More Company.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button 
                  onClick={() => openAuthModal('signup')}
                  className="group relative px-10 py-5 rounded-2xl font-bold text-lg overflow-hidden"
                >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1BD4CA] to-[#7B6BFF]"></div>
<span className="relative text-white flex items-center gap-3">
  Start 30-Day Free Trial
  <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
</span>

                </button>
                
                <button 
                  onClick={() => setAiModalOpen(true)}
                  className="px-10 py-5 rounded-2xl bg-black/30 backdrop-blur-sm border-2 border-white/20 hover:border-white/40 text-white font-bold text-lg transition-all flex items-center gap-3"
                >
                  <Sparkles className="w-5 h-5 text-[#1BD4CA]" />
                  Try AI Demo First
                </button>
              </div>

              <p className="text-white/50 text-sm mt-8">
                No credit card required • Cancel anytime • 30-day money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 bg-[#080715]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-12 mb-16">
            
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1BD4CA] to-[#7B6BFF] p-[1px]">
                  <div className="w-full h-full bg-[#080715] rounded-2xl flex items-center justify-center">
                    <Gem className="w-6 h-6 text-white" />
                  </div>
                </div>
                <span className="text-2xl font-bold text-white">FlexFlow</span>
              </div>
              <p className="text-white/60 mb-6">
                AI-powered financial OS for India's gig economy. Created by Team Invisible No More Company.
              </p>
              <div className="flex gap-4">
                {[Globe, MessageSquare, FileText].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
                    <Icon className="w-5 h-5 text-white/70" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Pricing', 'API', 'Integrations'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="space-y-2">
                {['Help Center', 'Terms', 'Privacy', 'Security'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © 2024 Team Invisible No More Company. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-white/50 text-sm">
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                SSL Secured
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#1BD4CA]" />
                RBI Compliant
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* CSS for gradient animation */}
      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          animation: gradient 5s ease infinite;
        }
      `}</style>

      {/* Modals */}
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        mode={authMode}
      />
      
      <AIModal 
        isOpen={aiModalOpen} 
        onClose={() => setAiModalOpen(false)} 
      />
    </div>
  );
}