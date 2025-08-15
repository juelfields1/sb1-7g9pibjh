"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { X, Settings, Shield, Eye, BarChart3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

const COOKIE_CONSENT_KEY = "cookie-consent";
const COOKIE_PREFERENCES_KEY = "cookie-preferences";
const CONSENT_EXPIRY_DAYS = 365;

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true, // Always true, cannot be disabled
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    // Check if user has already provided consent
    const consentStatus = getCookie(COOKIE_CONSENT_KEY);
    const savedPreferences = getCookie(COOKIE_PREFERENCES_KEY);

    if (!consentStatus) {
      setIsVisible(true);
    }

    if (savedPreferences) {
      try {
        setPreferences(JSON.parse(savedPreferences));
      } catch (error) {
        console.error("Failed to parse cookie preferences:", error);
      }
    }
  }, []);

  const setCookie = (name: string, value: string, days: number) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict;Secure`;
  };

  const getCookie = (name: string): string | null => {
    if (typeof document === "undefined") return null;
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  };

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      essential: true,
      analytics: true,
      marketing: true,
      functional: true,
    };

    setPreferences(allAccepted);
    saveConsent(allAccepted);
    initializeAnalytics(allAccepted);
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    const essentialOnly: CookiePreferences = {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false,
    };

    setPreferences(essentialOnly);
    saveConsent(essentialOnly);
    initializeAnalytics(essentialOnly);
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
    initializeAnalytics(preferences);
    setIsVisible(false);
  };

  const saveConsent = (prefs: CookiePreferences) => {
    setCookie(COOKIE_CONSENT_KEY, "true", CONSENT_EXPIRY_DAYS);
    setCookie(COOKIE_PREFERENCES_KEY, JSON.stringify(prefs), CONSENT_EXPIRY_DAYS);
    
    // Record consent timestamp for GDPR compliance
    setCookie("consent-timestamp", new Date().toISOString(), CONSENT_EXPIRY_DAYS);
    setCookie("consent-version", "1.0", CONSENT_EXPIRY_DAYS);
  };

  const initializeAnalytics = (prefs: CookiePreferences) => {
    // Initialize Google Analytics if consented
    if (prefs.analytics && typeof window !== "undefined") {
      // Load Google Analytics
      const script1 = document.createElement("script");
      script1.async = true;
      script1.src = "https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID";
      document.head.appendChild(script1);

      const script2 = document.createElement("script");
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'GA_MEASUREMENT_ID', {
          anonymize_ip: true,
          cookie_flags: 'SameSite=Strict;Secure'
        });
      `;
      document.head.appendChild(script2);
    }

    // Initialize marketing pixels if consented
    if (prefs.marketing && typeof window !== "undefined") {
      // Add marketing pixel implementations here
      console.log("Marketing tracking initialized");
    }

    // Initialize functional cookies if consented
    if (prefs.functional && typeof window !== "undefined") {
      // Add functional cookie implementations here
      console.log("Functional cookies initialized");
    }
  };

  const updatePreference = (key: keyof CookiePreferences, value: boolean) => {
    if (key === "essential") return; // Cannot disable essential cookies
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-[9999] p-4"
      >
        <Card className="mx-auto max-w-4xl bg-black/95 backdrop-blur-lg border-gold/20 shadow-2xl">
          <CardContent className="p-6">
            {!showDetails ? (
              // Simple consent view
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        We Value Your Privacy
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        We use cookies and similar technologies to enhance your browsing experience, 
                        analyze site traffic, and personalize content. By clicking "Accept All", 
                        you consent to our use of cookies as described in our{" "}
                        <Link 
                          href="/privacy" 
                          className="text-gold hover:underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Privacy Policy
                        </Link>.
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRejectNonEssential}
                    className="text-gray-400 hover:text-white p-1"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <Separator className="bg-gray-700" />

                <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <Link 
                      href="/privacy" 
                      className="text-gray-400 hover:text-gold underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Privacy Policy
                    </Link>
                    <span className="text-gray-600">•</span>
                    <Link 
                      href="/data-processing-agreement" 
                      className="text-gray-400 hover:text-gold underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Data Processing Agreement
                    </Link>
                    <span className="text-gray-600">•</span>
                    <button
                      onClick={() => setShowDetails(true)}
                      className="text-gray-400 hover:text-gold underline"
                    >
                      Cookie Settings
                    </button>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRejectNonEssential}
                      className="flex-1 sm:flex-initial border-gray-600 text-gray-300 hover:bg-gray-800"
                    >
                      Reject Non-Essential
                    </Button>
                    <Button
                      onClick={handleAcceptAll}
                      size="sm"
                      className="flex-1 sm:flex-initial bg-gold text-black hover:bg-gold/90 font-medium"
                    >
                      Accept All
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              // Detailed preferences view
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Cookie Preferences</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDetails(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <p className="text-sm text-gray-300">
                  Customize your cookie preferences below. You can change these settings at any time.
                </p>

                <div className="space-y-4">
                  {/* Essential Cookies */}
                  <div className="flex items-start justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-start space-x-3 flex-1">
                      <Shield className="h-5 w-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-white">Essential Cookies</h4>
                        <p className="text-xs text-gray-400 mt-1">
                          Required for the website to function properly. Cannot be disabled.
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.essential}
                      disabled
                      className="opacity-50"
                    />
                  </div>

                  {/* Analytics Cookies */}
                  <div className="flex items-start justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-start space-x-3 flex-1">
                      <BarChart3 className="h-5 w-5 text-blue-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-white">Analytics Cookies</h4>
                        <p className="text-xs text-gray-400 mt-1">
                          Help us understand how you use our website to improve user experience.
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.analytics}
                      onCheckedChange={(checked) => updatePreference("analytics", checked)}
                    />
                  </div>

                  {/* Marketing Cookies */}
                  <div className="flex items-start justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-start space-x-3 flex-1">
                      <Eye className="h-5 w-5 text-purple-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-white">Marketing Cookies</h4>
                        <p className="text-xs text-gray-400 mt-1">
                          Used to track visitors and display personalized ads and content.
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.marketing}
                      onCheckedChange={(checked) => updatePreference("marketing", checked)}
                    />
                  </div>

                  {/* Functional Cookies */}
                  <div className="flex items-start justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-start space-x-3 flex-1">
                      <Settings className="h-5 w-5 text-orange-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-white">Functional Cookies</h4>
                        <p className="text-xs text-gray-400 mt-1">
                          Enable enhanced functionality and personalization features.
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.functional}
                      onCheckedChange={(checked) => updatePreference("functional", checked)}
                    />
                  </div>
                </div>

                <Separator className="bg-gray-700" />

                <div className="flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="text-xs text-gray-400">
                    <p>
                      For more information, read our{" "}
                      <Link 
                        href="/privacy" 
                        className="text-gold hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </Link>.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRejectNonEssential}
                      className="border-gray-600 text-gray-300 hover:bg-gray-800"
                    >
                      Reject All
                    </Button>
                    <Button
                      onClick={handleSavePreferences}
                      size="sm"
                      className="bg-gold text-black hover:bg-gold/90 font-medium"
                    >
                      Save Preferences
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

// Utility function to check if user has consented to specific cookie types
export const hasConsentFor = (cookieType: keyof CookiePreferences): boolean => {
  if (typeof document === "undefined") return false;
  
  const getCookie = (name: string): string | null => {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  };

  const preferences = getCookie("cookie-preferences");
  if (!preferences) return false;

  try {
    const parsedPrefs: CookiePreferences = JSON.parse(preferences);
    return parsedPrefs[cookieType] || false;
  } catch {
    return false;
  }
};

// Hook for managing cookie consent in components
export const useCookieConsent = () => {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    if (typeof document !== "undefined") {
      const getCookie = (name: string): string | null => {
        const nameEQ = name + "=";
        const ca = document.cookie.split(";");
        for (let i = 0; i < ca.length; i++) {
          let c = ca[i];
          while (c.charAt(0) === " ") c = c.substring(1, c.length);
          if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
      };

      const savedPreferences = getCookie("cookie-preferences");
      if (savedPreferences) {
        try {
          setPreferences(JSON.parse(savedPreferences));
        } catch (error) {
          console.error("Failed to parse cookie preferences:", error);
        }
      }
    }
  }, []);

  return {
    preferences,
    hasConsent: (type: keyof CookiePreferences) => preferences[type],
    hasConsentFor,
  };
};