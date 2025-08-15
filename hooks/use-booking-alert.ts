"use client";

import { useState, useCallback } from "react";
import { BookingAlertConfig } from "@/components/ui/booking-alert";

interface UseBookingAlertProps {
  defaultConfig?: Partial<BookingAlertConfig>;
}

export function useBookingAlert({ defaultConfig }: UseBookingAlertProps = {}) {
  const [alerts, setAlerts] = useState<BookingAlertConfig[]>([]);
  const [bookingCount, setBookingCount] = useState(0);
  const [config, setConfig] = useState<BookingAlertConfig>({
    message: "🎉 New Appointment Booked!",
    frequency: 1,
    sound: false,
    duration: 5000,
    animation: "slide",
    ...defaultConfig,
  });

  const showAlert = useCallback(
    (message?: string) => {
      const newCount = bookingCount + 1;
      setBookingCount(newCount);

      if (newCount % config.frequency === 0) {
        const alertConfig = {
          ...config,
          message: message || config.message,
        };

        setAlerts((current) => [...current, alertConfig]);

        if (config.randomInterval) {
          const { min, max } = config.randomInterval;
          const delay = Math.random() * (max - min) + min;
          setTimeout(() => {
            setAlerts((current) => current.slice(1));
          }, delay);
        }
      }
    },
    [bookingCount, config]
  );

  const updateConfig = useCallback((newConfig: Partial<BookingAlertConfig>) => {
    setConfig((current) => ({ ...current, ...newConfig }));
  }, []);

  const dismissAlert = useCallback((index: number) => {
    setAlerts((current) => current.filter((_, i) => i !== index));
  }, []);

  const setFrequency = useCallback((frequency: number) => {
    setConfig((current) => ({ ...current, frequency }));
  }, []);

  const setRandomInterval = useCallback((min: number, max: number) => {
    setConfig((current) => ({ 
      ...current, 
      randomInterval: { min: min * 60000, max: max * 60000 } 
    }));
  }, []);

  const setAnimation = useCallback((animation: BookingAlertConfig["animation"]) => {
    setConfig((current) => ({ ...current, animation }));
  }, []);

  const toggleSound = useCallback(() => {
    setConfig((current) => ({ ...current, sound: !current.sound }));
  }, []);

  return {
    alerts,
    showAlert,
    updateConfig,
    dismissAlert,
    setFrequency,
    setRandomInterval,
    setAnimation,
    toggleSound,
  };
}