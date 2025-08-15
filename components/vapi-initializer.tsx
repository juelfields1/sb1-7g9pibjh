"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import Vapi from '@vapi-ai/web';

interface VapiContextType {
  start: () => void;
  stop: () => void;
  isCallActive: boolean;
  isLoading: boolean;
}

const VapiContext = createContext<VapiContextType | null>(null);

export const useVapiContext = () => {
  const context = useContext(VapiContext);
  if (!context) {
    throw new Error('useVapiContext must be used within VapiInitializer');
  }
  return context;
};

interface VapiInitializerProps {
  children: React.ReactNode;
}

export function VapiInitializer({ children }: VapiInitializerProps) {
  const [vapi, setVapi] = useState<any>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize Vapi instance directly from npm package
    const vapiInstance = new Vapi("64e87e0b-0d3b-4906-8a06-9a50ba9035ad");
    setVapi(vapiInstance);

    // Set up event listeners
    vapiInstance.on("call-start", () => {
      console.log("Call started");
      setIsCallActive(true);
      setIsLoading(false);
    });

    vapiInstance.on("call-end", () => {
      console.log("Call ended");
      setIsCallActive(false);
      setIsLoading(false);
    });

    vapiInstance.on("speech-start", () => {
      console.log("Speech has started");
    });

    vapiInstance.on("speech-end", () => {
      console.log("Speech has ended");
    });

    vapiInstance.on("message", (message: any) => {
      console.log("Vapi message:", message);
    });

    vapiInstance.on("error", (error: any) => {
      console.error("Vapi error:", error);
      setIsLoading(false);
      setIsCallActive(false);
    });
  }, []);

  const start = async () => {
    if (!vapi || isCallActive || isLoading) {
      console.log("Cannot start call:", { vapi: !!vapi, isCallActive, isLoading });
      return;
    }

    try {
      setIsLoading(true);
      console.log("Starting call with assistant:", "5e1dffe4-5c0b-447a-bbf0-31574a377656");
      
      await vapi.start("5e1dffe4-5c0b-447a-bbf0-31574a377656");
    } catch (error) {
      console.error("Failed to start call:", error);
      setIsLoading(false);
      setIsCallActive(false);
    }
  };

  const stop = () => {
    if (vapi && isCallActive) {
      console.log("Stopping call");
      vapi.stop();
    }
  };

  const contextValue: VapiContextType = {
    start,
    stop,
    isCallActive,
    isLoading,
  };

  return (
    <VapiContext.Provider value={contextValue}>
      {children}
    </VapiContext.Provider>
  );
}