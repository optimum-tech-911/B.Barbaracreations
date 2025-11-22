export enum Page {
  HOME = 'HOME',
  SHOP = 'SHOP',
  ABOUT = 'ABOUT',
  MARKETS = 'MARKETS',
  DASHBOARD = 'DASHBOARD' // For analytics demo
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'Resin' | 'Gold Leaf' | 'Flowers' | 'Feathers';
  imageUrl: string;
  isNew?: boolean;
}

export interface MarketEvent {
  id: string;
  name: string;
  location: string;
  date: string;
  lat: number;
  lng: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface SalesData {
  name: string;
  value: number;
}