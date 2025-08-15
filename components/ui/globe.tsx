"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import createGlobe from "cobe";

interface GlobeProps {
  className?: string;
}

export function Globe({ className }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  
  useEffect(() => {
    let phi = 0;
    let width = 0;
    let height = 0;
    let currentPhi = 0;
    let currentTheta = 0;
    const doublePi = Math.PI * 2;
    const onResize = () => {
      const { current: canvas } = canvasRef;
      if (!canvas) return;
      
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
    };
    
    window.addEventListener('resize', onResize);
    onResize();
    
    const globe = createGlobe(canvasRef.current!, {
      devicePixelRatio: 2,
      width,
      height,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 0.95,
      mapSamples: 30000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.6],
      markerColor: [0.9, 0.8, 0.8],
      glowColor: [0.1, 0.3, 0.9],
      markers: [
        // Hotels around the world
        { location: [37.7749, -122.4194], size: 0.05 }, // San Francisco
        { location: [40.7128, -74.0060], size: 0.05 }, // New York
        { location: [48.8566, 2.3522], size: 0.05 }, // Paris
        { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
        { location: [22.3193, 114.1694], size: 0.05 }, // Hong Kong
        { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
        { location: [41.9028, 12.4964], size: 0.05 }, // Rome
        { location: [-33.8688, 151.2093], size: 0.05 }, // Sydney
        { location: [55.7558, 37.6173], size: 0.05 }, // Moscow
        { location: [25.2048, 55.2708], size: 0.05 }, // Dubai
      ],
      onRender: (state) => {
        // This prevents rotation from stopping after pointer interaction
        state.phi = phi + currentPhi;
        state.theta = currentTheta;
        state.width = width;
        state.height = height;
      }
    });
    
    // Auto-rotate the globe
    const autoRotate = () => {
      // Speed of rotation
      phi += 0.003;
      if (phi > doublePi) {
        phi -= doublePi;
      }
      
      if (pointerInteracting.current !== null) {
        // When user interacts, adjust the rotation speed
        phi += pointerInteractionMovement.current / 300;
        pointerInteractionMovement.current *= 0.98;
      }
      
      requestAnimationFrame(autoRotate);
    };
    
    autoRotate();
    
    // Cleanup
    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);
  
  return (
    <div className={cn("relative w-full h-full", className)}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          contain: "layout paint size",
          cursor: "auto",
          display: "block"
        }}
      />
    </div>
  );
}