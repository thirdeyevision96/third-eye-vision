import {
  Camera,
  Clapperboard,
  Plane,
  Smartphone,
} from 'lucide-react'
import allImages from '../data/allImages'

export const pricing = [
  {
    number: '01',
    title: 'Traditional Photography & Videography',
    price: '₹10,000 / Function',
    image: `${allImages.pricingImages.traditionalPhotographyVideography}`,
    icon: Camera,
    description:
      'Classic coverage to capture all the important moments of your function.',
  },

  {
    number: '02',
    title: 'Candid Photography',
    price: '₹7,000 / Function',
    image: `${allImages.pricingImages.candidPhotography}`,
    icon: Camera,
    description:
      'Natural, emotional and spontaneous moments captured beautifully.',
  },

  {
    number: '03',
    title: 'Cinematography',
    price: '₹12,000 / Function',
    image: `${allImages.pricingImages.cinematography}`,
    icon: Clapperboard,
    description:
      'Creative cinematic coverage designed to tell the story of your celebration.',
  },

  {
    number: '04',
    title: 'Candid & Cinematography',
    price: '₹15,000 / Function',
    image: `${allImages.pricingImages.candidPlusCinematography}`,
    icon: Camera,
    description:
      'A premium combination of candid photography and cinematic filmmaking.',
  },

  {
    number: '05',
    title: 'Aerial Drone Coverage',
    price: '₹3,000 / Function',
    image: `${allImages.pricingImages.aerialDroneCoverage}`,
    icon: Plane,
    description:
      'Aerial shots to add scale and perspective to your wedding film.',
  },

  {
    number: '06',
    title: 'FPV Drone Cinematography',
    price: '₹6,000 / Function',
    image: `${allImages.pricingImages.fpvDroneCinematography}`,
    icon: Plane,
    description:
      'Dynamic FPV shots for an energetic, immersive and premium cinematic look.',
  },

  {
    number: '07',
    title: 'Instant Mobile Reels',
    price: '₹5,000 / Function',
    image: `${allImages.pricingImages.instantMobileReels}`,
    icon: Smartphone,
    description:
      'Quick, trendy and engaging reels captured and delivered instantly.',
  },

  {
    number: '08',
    title: 'Pre-Wedding Shoots',
    price: '₹20,000 / Shoot',
    image: `${allImages.pricingImages.preWeddingShoots}`,
    icon: Camera,
    description:
      'Your story, your emotion, our creativity',
  },
]