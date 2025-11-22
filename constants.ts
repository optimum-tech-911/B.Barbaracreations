import { Product, MarketEvent, SalesData } from './types';
import productOne from './src/Gemini_Generated_Image_npre3mnpre3mnpre.png';
import productTwo from './src/Gemini_Generated_Image_npre3mnpre3mnpre (1).png';
import productThree from './src/Gemini_Generated_Image_npre3mnpre3mnpre (2).png';
import productFour from './src/Gemini_Generated_Image_s28qnrs28qnrs28q.png';
import productFive from './src/Gemini_Generated_Image_s28qnrs28qnrs28q (1).png';
import productSix from './src/Gemini_Generated_Image_s28qnrs28qnrs28q (2).png';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Pendentif "Cœur de Forêt"',
    description: 'Resin pendant with embedded real fern and gold leaf flakes. Stainless steel chain.',
    price: 45,
    category: 'Resin',
    imageUrl: productOne,
    isNew: true
  },
  {
    id: '2',
    title: 'Boucles d\'oreilles "Plume d\'Or"',
    description: 'Delicate lightweight resin earrings with ethically sourced feathers and gold dust.',
    price: 32,
    category: 'Feathers',
    imageUrl: productTwo
  },
  {
    id: '3',
    title: 'Bracelet "Jardin Secret"',
    description: 'Adjustable bangle with dried lavender and rose petals encapsulated in crystal clear resin.',
    price: 38,
    category: 'Flowers',
    imageUrl: productThree
  },
  {
    id: '4',
    title: 'Bague "Lumière"',
    description: 'Gold leaf geometric ring. Hypoallergenic stainless steel base.',
    price: 28,
    category: 'Gold Leaf',
    imageUrl: productFour
  },
  {
    id: '5',
    title: 'Sautoir "Océan"',
    description: 'Long necklace featuring blue-tinted resin inspired by the Occitanie coast.',
    price: 55,
    category: 'Resin',
    imageUrl: productFive
  },
  {
    id: '6',
    title: 'Collection Dentelle',
    description: 'Special edition for Floralies de Balaruc-les-Bains. Lace encased in resin.',
    price: 60,
    category: 'Resin',
    imageUrl: productSix,
    isNew: true
  }
];

export const MARKET_EVENTS: MarketEvent[] = [
  {
    id: '1',
    name: 'Floralies de Balaruc-les-Bains',
    location: 'Balaruc-les-Bains, France',
    date: '2024-05-15',
    lat: 43.44,
    lng: 3.67
  },
  {
    id: '2',
    name: 'Marché de Noël Artisanal',
    location: 'Montpellier, Occitanie',
    date: '2024-12-10',
    lat: 43.61,
    lng: 3.87
  },
  {
    id: '3',
    name: 'Abbaye de Valmagne Boutique',
    location: 'Villeveyrac',
    date: 'Permanent Collection',
    lat: 43.48,
    lng: 3.56
  }
];

export const ANALYTICS_DATA: SalesData[] = [
  { name: 'Resin', value: 400 },
  { name: 'Gold Leaf', value: 300 },
  { name: 'Flowers', value: 300 },
  { name: 'Feathers', value: 200 },
];

export const MONTHLY_SALES = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 2000 },
  { name: 'Apr', sales: 2780 },
  { name: 'May', sales: 1890 },
  { name: 'Jun', sales: 2390 },
];
