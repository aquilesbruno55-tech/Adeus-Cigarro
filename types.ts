
import React from 'react';

export interface UserData {
  quitDate: string;
  cigarettesPerDay: number;
  pricePerPack: number;
  packSize: number;
}

export interface Task {
  id: string;
  text: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  threshold: number; // in days
  icon: React.ElementType;
}

export interface Article {
  title: string;
  content: string;
}