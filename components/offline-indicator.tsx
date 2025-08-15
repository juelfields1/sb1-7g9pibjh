"use client";

import { useOnlineStatus } from '@/hooks/use-online-status';
import { WifiOff, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

export function OfflineIndicator() {
  const { isOnline, wasOffline } = useOnlineStatus();
  const { toast } = useToast();

  useEffect(() => {
    if (wasOffline && isOnline) {
      toast({
        title: "Connection Restored",
        description: "You're back online!",
        duration: 3000,
      });
    } else if (!isOnline) {
      toast({
        title: "No Internet Connection",
        description: "Some features may not work properly.",
        variant: "destructive",
        duration: 5000,
      });
    }
  }, [isOnline, wasOffline, toast]);

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2">
            <WifiOff className="h-4 w-4" />
            <span className="text-sm">No internet connection</span>
          </div>
        </motion.div>
      )}
      
      {wasOffline && isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          onAnimationComplete={() => {
            setTimeout(() => {
              // Auto-hide after 3 seconds
            }, 3000);
          }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2">
            <Wifi className="h-4 w-4" />
            <span className="text-sm">Connection restored</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}