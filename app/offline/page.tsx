"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WifiOff, RefreshCw, Home } from "lucide-react";
import { motion } from "framer-motion";
import { useOnlineStatus } from "@/hooks/use-online-status";
import { useEffect, useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function OfflinePage() {
  const { isOnline } = useOnlineStatus();
  const [showRetry, setShowRetry] = useState(false);

  useEffect(() => {
    if (isOnline) {
      setShowRetry(true);
    }
  }, [isOnline]);

  const handleRetry = () => {
    if (isOnline) {
      window.location.href = '/';
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        className="text-center max-w-md w-full glass-effect p-8 rounded-lg"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <WifiOff className="h-16 w-16 text-gray-500 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold mb-4">
          {isOnline ? "Connection Restored!" : "You're Offline"}
        </h1>
        
        <p className="text-gray-400 mb-8">
          {isOnline 
            ? "Your internet connection has been restored. Click below to continue." 
            : "Please check your internet connection and try again. Some features may not be available while offline."
          }
        </p>

        <div className="space-y-4">
          <Button 
            onClick={handleRetry}
            className={`w-full ${isOnline ? 'neon-button' : 'elegant-button'}`}
            disabled={!showRetry && !isOnline}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            {isOnline ? "Continue" : "Retry"}
          </Button>
          
          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Go to Homepage
            </Link>
          </Button>
        </div>

        {!isOnline && (
          <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-sm text-yellow-400">
              💡 <strong>Tip:</strong> Some content may be available from cache while you're offline.
            </p>
          </div>
        )}

        <div className="mt-8 text-xs text-gray-500">
          <p>Status: {isOnline ? "🟢 Online" : "🔴 Offline"}</p>
        </div>
      </motion.div>
    </div>
  );
}