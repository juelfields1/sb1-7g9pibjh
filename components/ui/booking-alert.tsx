"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface BookingAlertConfig {
  message: string;
  frequency: number;
  sound?: boolean;
  duration: number;
  animation: "slide" | "fade" | "bounce";
  randomInterval?: {
    min: number;
    max: number;
  };
}

interface BookingAlertProps {
  config: BookingAlertConfig;
  onClose: () => void;
}

export function BookingAlert({ config, onClose }: BookingAlertProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (config.duration) {
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 300);
      }, config.duration);
      return () => clearTimeout(timer);
    }
  }, [config.duration, onClose]);

  const getAnimationClass = () => {
    switch (config.animation) {
      case "slide":
        return visible ? "translate-x-0" : "translate-x-full";
      case "fade":
        return visible ? "opacity-100" : "opacity-0";
      case "bounce":
        return visible ? "scale-100" : "scale-95";
      default:
        return visible ? "translate-x-0" : "translate-x-full";
    }
  };

  return (
    <div 
      className={cn(
        "fixed bottom-4 right-4 z-50 bg-black/80 text-white p-4 rounded-lg shadow-lg border border-neon-blue/30 max-w-sm transition-all duration-300 ease-in-out",
        getAnimationClass()
      )}
    >
      <div className="flex justify-between items-center">
        <span>{config.message}</span>
        <button 
          onClick={() => {
            setVisible(false);
            setTimeout(onClose, 300);
          }} 
          className="ml-4 text-gray-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}