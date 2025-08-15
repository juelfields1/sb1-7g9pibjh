"use client";

import React, { useState, useEffect } from 'react';
import { Button } from './button';
import { Phone, PhoneOff, Mic, MicOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types for Vapi
interface VapiMessage {
  type: string;
  role?: string;
  transcript?: string;
  functionCall?: {
    name: string;
    parameters: any;
  };
}

interface VapiInstance {
  start: (assistantId: string) => void;
  stop: () => void;
  on: (event: string, callback: (data?: any) => void) => void;
  send: (message: any) => void;
}

declare global {
  interface Window {
    Vapi: new (apiKey: string) => VapiInstance;
  }
}

interface VapiWidgetProps {
  apiKey: string;
  assistantId: string;
  buttonText?: string;
  className?: string;
}

export const VapiWidget: React.FC<VapiWidgetProps> = ({ 
  apiKey, 
  assistantId, 
  buttonText = "Test Demo Agent",
  className = ""
}) => {
  const [vapi, setVapi] = useState<VapiInstance | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<Array<{role: string, text: string}>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    // Load Vapi SDK dynamically
    const loadVapi = async () => {
      if (typeof window !== 'undefined' && !window.Vapi) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@vapi-ai/web@latest/dist/index.umd.js';
        script.async = true;
        
        script.onload = () => {
          if (window.Vapi) {
            initializeVapi();
          }
        };
        
        document.head.appendChild(script);
      } else if (window.Vapi) {
        initializeVapi();
      }
    };

    const initializeVapi = () => {
      try {
        const vapiInstance = new window.Vapi(apiKey);
        setVapi(vapiInstance);

        // Event listeners
        vapiInstance.on('call-start', () => {
          console.log('Call started');
          setIsConnected(true);
          setIsLoading(false);
        });

        vapiInstance.on('call-end', () => {
          console.log('Call ended');
          setIsConnected(false);
          setIsSpeaking(false);
          setIsUserSpeaking(false);
          setIsLoading(false);
        });

        vapiInstance.on('speech-start', () => {
          console.log('Assistant started speaking');
          setIsSpeaking(true);
        });

        vapiInstance.on('speech-end', () => {
          console.log('Assistant stopped speaking');
          setIsSpeaking(false);
        });

        vapiInstance.on('user-speech-start', () => {
          console.log('User started speaking');
          setIsUserSpeaking(true);
        });

        vapiInstance.on('user-speech-end', () => {
          console.log('User stopped speaking');
          setIsUserSpeaking(false);
        });

        vapiInstance.on('message', (message: VapiMessage) => {
          if (message.type === 'transcript' && message.transcript) {
            setTranscript(prev => [...prev, {
              role: message.role || 'assistant',
              text: message.transcript!
            }]);
          }
        });

        vapiInstance.on('error', (error: any) => {
          console.error('Vapi error:', error);
          setIsLoading(false);
          setIsConnected(false);
        });
      } catch (error) {
        console.error('Error initializing Vapi:', error);
        setIsLoading(false);
      }
    };

    loadVapi();

    return () => {
      if (vapi) {
        vapi.stop();
      }
    };
  }, [apiKey]);

  const startCall = () => {
    if (vapi) {
      setIsLoading(true);
      setTranscript([]);
      vapi.start(assistantId);
    }
  };

  const endCall = () => {
    if (vapi) {
      vapi.stop();
    }
  };

  if (!isConnected && !isLoading) {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={className}
      >
        <Button
          onClick={startCall}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
          size="lg"
        >
          <Phone className="mr-2 h-4 w-4" />
          {buttonText}
        </Button>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50"
      >
        {isLoading && (
          <div className="glass-effect p-6 rounded-xl border border-gold/20 bg-black/80 backdrop-blur-lg">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gold"></div>
              <span className="text-white">Connecting to AI Agent...</span>
            </div>
          </div>
        )}

        {isConnected && (
          <div className="glass-effect p-6 rounded-xl border border-gold/20 bg-black/80 backdrop-blur-lg min-w-[320px] max-w-[400px]">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ 
                    scale: isSpeaking ? [1, 1.2, 1] : 1,
                    backgroundColor: isSpeaking ? ['#10B981', '#34D399', '#10B981'] : '#10B981'
                  }}
                  transition={{ 
                    duration: isSpeaking ? 0.8 : 0,
                    repeat: isSpeaking ? Infinity : 0 
                  }}
                  className="w-3 h-3 rounded-full bg-green-500"
                />
                <span className="text-white font-medium">
                  {isSpeaking ? 'AI Speaking...' : isUserSpeaking ? 'Listening...' : 'Connected'}
                </span>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  onClick={() => setShowTranscript(!showTranscript)}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/10"
                >
                  {isUserSpeaking ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                </Button>
                <Button
                  onClick={endCall}
                  variant="destructive"
                  size="sm"
                  className="bg-red-500 hover:bg-red-600"
                >
                  <PhoneOff className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Status */}
            <div className="mb-4 p-3 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-300 text-center">
                {isSpeaking ? (
                  "🤖 AI is speaking..."
                ) : isUserSpeaking ? (
                  "🎤 You're speaking..."
                ) : (
                  "💬 Start speaking to interact with the AI"
                )}
              </p>
            </div>

            {/* Transcript */}
            <AnimatePresence>
              {showTranscript && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4"
                >
                  <div className="bg-white/5 rounded-lg p-3 max-h-32 overflow-y-auto">
                    <div className="text-xs text-gray-400 mb-2">Conversation:</div>
                    {transcript.length === 0 ? (
                      <p className="text-sm text-gray-500">
                        Conversation will appear here...
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {transcript.slice(-3).map((msg, i) => (
                          <div
                            key={i}
                            className={`text-sm ${
                              msg.role === 'user' ? 'text-blue-300' : 'text-green-300'
                            }`}
                          >
                            <span className="font-medium">
                              {msg.role === 'user' ? 'You: ' : 'AI: '}
                            </span>
                            {msg.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Instructions */}
            <div className="text-xs text-gray-400 text-center">
              Speak naturally - the AI can hear you!
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default VapiWidget;