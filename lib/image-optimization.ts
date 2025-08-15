// Image optimization utilities and configurations

export interface ImageConfig {
  quality: number;
  format: 'webp' | 'avif' | 'jpeg' | 'png';
  sizes: string;
  priority: boolean;
  lazy: boolean;
}

// Default configurations for different image types
export const IMAGE_CONFIGS = {
  hero: {
    quality: 90,
    format: 'webp' as const,
    sizes: '100vw',
    priority: true,
    lazy: false,
  },
  gallery: {
    quality: 85,
    format: 'webp' as const,
    sizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
    priority: false,
    lazy: true,
  },
  thumbnail: {
    quality: 80,
    format: 'webp' as const,
    sizes: '(max-width: 768px) 150px, 200px',
    priority: false,
    lazy: true,
  },
  icon: {
    quality: 85,
    format: 'webp' as const,
    sizes: '48px',
    priority: false,
    lazy: true,
  },
} as const;

// Image breakpoints for responsive images
export const IMAGE_BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  large: 1280,
  xl: 1536,
} as const;

// Generate srcSet for responsive images
export const generateSrcSet = (basePath: string, breakpoints: number[] = Object.values(IMAGE_BREAKPOINTS)) => {
  return breakpoints
    .map(width => `${basePath}?w=${width}&q=85 ${width}w`)
    .join(', ');
};

// SEO-optimized file naming
export const generateSEOFilename = (
  description: string,
  category?: string,
  year?: number
): string => {
  const cleanDescription = description
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim();

  const parts = [
    category && `${category}`,
    cleanDescription,
    year && `${year}`,
  ].filter(Boolean);

  return parts.join('-');
};

// Image metadata for SEO
export interface ImageMetadata {
  src: string;
  alt: string;
  title: string;
  description: string;
  width: number;
  height: number;
  keywords: string[];
  category: string;
}

// Predefined image metadata for the website
export const SITE_IMAGES: Record<string, ImageMetadata> = {
  'hero-hotel-ai-dashboard': {
    src: '/images/hotel-ai-dashboard-analytics-2024.webp',
    alt: 'AI-powered hotel dashboard showing real-time analytics, guest satisfaction metrics, and operational insights for hotel management',
    title: 'Hotel AI Dashboard - Real-time Analytics & Performance Metrics',
    description: 'Advanced AI dashboard displaying comprehensive hotel performance metrics, guest satisfaction scores, revenue analytics, and operational insights for modern hotel management teams.',
    width: 1200,
    height: 800,
    keywords: ['hotel AI', 'dashboard analytics', 'hotel management', 'guest satisfaction', 'hotel operations'],
    category: 'dashboard',
  },
  'luxury-hotel-lobby-concierge': {
    src: '/images/luxury-hotel-lobby-ai-concierge-2024.webp',
    alt: 'Modern luxury hotel lobby equipped with AI-powered concierge system providing seamless guest experiences',
    title: 'Luxury Hotel Lobby with AI Concierge System',
    description: 'Elegant luxury hotel lobby featuring state-of-the-art AI concierge system that provides personalized guest services, automated check-in processes, and enhanced hospitality experiences.',
    width: 1200,
    height: 800,
    keywords: ['luxury hotel', 'AI concierge', 'hotel lobby', 'guest experience', 'automated check-in'],
    category: 'lobby',
  },
  'ai-voice-caller-reception': {
    src: '/images/ai-voice-caller-hotel-reception-2024.webp',
    alt: 'Hotel reception staff utilizing AI voice calling system for enhanced guest communication and reservation management',
    title: 'AI Voice Caller System for Hotel Operations',
    description: 'Professional hotel reception team using advanced AI voice calling technology to streamline guest communication, manage reservations, and provide personalized customer service.',
    width: 1200,
    height: 800,
    keywords: ['AI voice caller', 'hotel reception', 'guest communication', 'reservation management', 'hotel automation'],
    category: 'voice-system',
  },
  'guest-service-automation': {
    src: '/images/hotel-guest-service-automation-2024.webp',
    alt: 'Hotel customer service team leveraging AI automation tools for 24/7 guest support and personalized service',
    title: 'AI-Powered Guest Service Automation for Hotels',
    description: 'Dedicated hotel customer service team utilizing comprehensive AI automation tools to deliver round-the-clock guest support, personalized recommendations, and efficient problem resolution.',
    width: 1200,
    height: 800,
    keywords: ['guest service automation', 'hotel customer service', '24/7 support', 'AI tools', 'personalized service'],
    category: 'service-automation',
  },
  'smart-check-in-booking': {
    src: '/images/smart-hotel-check-in-booking-system-2024.webp',
    alt: 'Modern hotel check-in process with AI-powered booking system and automated room assignments',
    title: 'Smart Hotel Check-in & Booking Management System',
    description: 'Streamlined hotel check-in experience powered by intelligent AI booking system featuring automated room assignments, digital registration, and contactless guest services.',
    width: 1200,
    height: 800,
    keywords: ['smart check-in', 'hotel booking system', 'automated room assignment', 'contactless service', 'digital registration'],
    category: 'booking-system',
  },
  'resume-screening-recruitment': {
    src: '/images/ai-resume-screening-hotel-recruitment-2024.webp',
    alt: 'Hotel HR manager using AI resume filtering system for efficient hospitality recruitment and talent acquisition',
    title: 'AI Resume Screening System for Hotel Recruitment',
    description: 'Professional hotel HR manager utilizing advanced AI resume screening technology to efficiently identify qualified hospitality candidates, streamline recruitment processes, and improve hiring outcomes.',
    width: 1200,
    height: 800,
    keywords: ['AI resume screening', 'hotel recruitment', 'hospitality hiring', 'HR automation', 'talent acquisition'],
    category: 'recruitment',
  },
};

// Utility function to get image metadata
export const getImageMetadata = (key: string): ImageMetadata | undefined => {
  return SITE_IMAGES[key];
};

// Generate image sitemap entries
export const generateImageSitemapEntry = (url: string, images: ImageMetadata[]) => {
  return {
    url,
    images: images.map(img => ({
      loc: img.src,
      caption: img.description,
      title: img.title,
      license: 'https://your-domain.com/image-license',
    })),
  };
};

// Performance monitoring for images
export const trackImagePerformance = (imageSrc: string, loadTime: number) => {
  if (typeof window !== 'undefined' && 'performance' in window) {
    // Track image loading performance
    performance.mark(`image-load-${imageSrc}`);
    
    // Send to analytics (replace with your analytics service)
    if (typeof gtag !== 'undefined') {
      gtag('event', 'image_load', {
        image_src: imageSrc,
        load_time: loadTime,
      });
    }
  }
};

// Image optimization validation
export const validateImageOptimization = (metadata: ImageMetadata) => {
  const issues: string[] = [];

  // Check alt text quality
  if (metadata.alt.length < 10) {
    issues.push('Alt text too short (minimum 10 characters)');
  }
  if (metadata.alt.length > 125) {
    issues.push('Alt text too long (maximum 125 characters)');
  }

  // Check title length
  if (metadata.title.length > 60) {
    issues.push('Title too long (maximum 60 characters)');
  }

  // Check description
  if (metadata.description.length < 50) {
    issues.push('Description too short (minimum 50 characters)');
  }

  // Check keywords
  if (metadata.keywords.length < 3) {
    issues.push('Insufficient keywords (minimum 3)');
  }

  return issues;
};