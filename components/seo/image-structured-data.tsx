"use client";

interface ImageData {
  url: string;
  alt: string;
  caption?: string;
  description?: string;
  width?: number;
  height?: number;
  license?: string;
}

interface ImageStructuredDataProps {
  images: ImageData[];
  organizationName?: string;
  organizationUrl?: string;
  logoUrl?: string;
}

export const ImageStructuredData: React.FC<ImageStructuredDataProps> = ({
  images,
  organizationName = "Exotic Creations",
  organizationUrl = "https://your-domain.com",
  logoUrl = "https://your-domain.com/logo.webp"
}) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": organizationName,
    "url": organizationUrl,
    "description": "AI automation solutions for hotels - Streamline operations, enhance experiences, and drive growth",
    "logo": {
      "@type": "ImageObject",
      "url": logoUrl,
      "width": 200,
      "height": 60
    },
    "image": images.map(img => ({
      "@type": "ImageObject",
      "url": img.url,
      "caption": img.caption || img.alt,
      "description": img.description || img.alt,
      "width": img.width,
      "height": img.height,
      "license": img.license,
      "acquireLicensePage": img.license,
      "creditText": organizationName,
      "creator": {
        "@type": "Organization",
        "name": organizationName
      }
    })),
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${organizationUrl}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData, null, 2) }}
    />
  );
};

// Page-specific structured data components
export const HotelImageStructuredData = () => {
  const hotelImages: ImageData[] = [
    {
      url: "/images/hotel-ai-dashboard-analytics.webp",
      alt: "AI-powered hotel dashboard showing real-time analytics and guest satisfaction metrics",
      caption: "Hotel AI Dashboard - Real-time Analytics",
      description: "Advanced AI dashboard displaying hotel performance metrics, guest satisfaction scores, and operational insights for hotel management.",
      width: 1200,
      height: 800,
      license: "https://your-domain.com/image-license"
    },
    {
      url: "/images/luxury-hotel-lobby-ai-concierge.webp",
      alt: "Luxury hotel lobby featuring AI concierge system with guests checking in",
      caption: "AI Concierge System in Luxury Hotel Lobby",
      description: "Modern luxury hotel lobby equipped with AI-powered concierge system providing seamless guest check-in experiences.",
      width: 1200,
      height: 800,
      license: "https://your-domain.com/image-license"
    }
  ];

  return <ImageStructuredData images={hotelImages} />;
};

export const ServicesImageStructuredData = () => {
  const servicesImages: ImageData[] = [
    {
      url: "/images/ai-voice-caller-hotel-reception.webp",
      alt: "Hotel reception staff using AI voice calling system for guest communication",
      caption: "AI Voice Caller System for Hotel Operations",
      description: "Hotel reception team utilizing advanced AI voice calling technology to enhance guest communication and streamline reservation processes.",
      width: 1200,
      height: 800
    },
    {
      url: "/images/hotel-guest-service-automation.webp",
      alt: "Hotel guest service representative using AI automation tools for customer support",
      caption: "AI-Powered Guest Service Automation",
      description: "Hotel customer service team leveraging AI automation tools to provide 24/7 guest support and personalized service experiences.",
      width: 1200,
      height: 800
    },
    {
      url: "/images/smart-hotel-check-in-system.webp",
      alt: "Modern hotel check-in process with AI-powered booking and room assignment system",
      caption: "Smart Hotel Check-in and Booking System",
      description: "Streamlined hotel check-in experience powered by AI technology for efficient room assignments and guest registration.",
      width: 1200,
      height: 800
    },
    {
      url: "/images/ai-resume-screening-hotel-hr.webp",
      alt: "Hotel HR manager using AI resume filtering system for hospitality recruitment",
      caption: "AI Resume Screening for Hotel Recruitment",
      description: "Hotel human resources team using AI-powered resume screening technology to efficiently identify qualified hospitality professionals.",
      width: 1200,
      height: 800
    }
  ];

  return <ImageStructuredData images={servicesImages} />;
};