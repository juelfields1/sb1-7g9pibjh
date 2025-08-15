"use client";

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  lazy?: boolean;
  className?: string;
  quality?: number;
  sizes?: string;
  fill?: boolean;
}

// Blur data URL for placeholder
const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#333" offset="20%" />
      <stop stop-color="#222" offset="50%" />
      <stop stop-color="#333" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#333" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`;

const toBase64 = (str: string) =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width = 800,
  height = 600,
  priority = false,
  lazy = true,
  className = '',
  quality = 85,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  fill = false,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(!lazy);
  const imgRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || priority) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '50px 0px' // Start loading 50px before entering viewport
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, priority]);

  return (
    <div
      ref={imgRef}
      className={cn(
        'relative overflow-hidden',
        fill && 'w-full h-full',
        className
      )}
      style={!fill ? { width, height } : undefined}
    >
      {isInView ? (
        <Image
          src={src}
          alt={alt}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          fill={fill}
          priority={priority}
          quality={quality}
          sizes={sizes}
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmer(width, height))}`}
          onLoad={() => setIsLoaded(true)}
          className={cn(
            'transition-opacity duration-500 ease-in-out',
            isLoaded ? 'opacity-100' : 'opacity-0',
            fill && 'object-cover'
          )}
          style={!fill ? {
            objectFit: 'cover',
            objectPosition: 'center',
          } : undefined}
          {...props}
        />
      ) : (
        <div 
          className="w-full h-full bg-gray-800 animate-pulse flex items-center justify-center"
          style={{ width, height }}
        >
          <div className="text-gray-600 text-sm">Loading...</div>
        </div>
      )}
    </div>
  );
};

// Specialized components for different use cases
export const HeroImage: React.FC<Omit<OptimizedImageProps, 'priority' | 'lazy'>> = (props) => (
  <OptimizedImage {...props} priority={true} lazy={false} />
);

export const LazyImage: React.FC<Omit<OptimizedImageProps, 'lazy'>> = (props) => (
  <OptimizedImage {...props} lazy={true} />
);

// WebP with fallback component
interface WebPImageProps extends OptimizedImageProps {
  webpSrc?: string;
  fallbackSrc?: string;
}

export const WebPImage: React.FC<WebPImageProps> = ({ 
  webpSrc, 
  fallbackSrc, 
  src, 
  ...props 
}) => {
  const webpSource = webpSrc || src.replace(/\.(jpe?g|png)$/i, '.webp');
  const fallbackSource = fallbackSrc || src;

  return (
    <picture>
      <source srcSet={webpSource} type="image/webp" />
      <source srcSet={fallbackSource} type="image/jpeg" />
      <OptimizedImage src={fallbackSource} {...props} />
    </picture>
  );
};