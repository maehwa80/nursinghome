// FIX: Import React to provide the React namespace for React.ReactNode.
import React from 'react';

export interface Service {
  name: string;
  description: string;
  price: number;
  icon: React.ReactNode;
}

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  service: string;
  date: string;
  time: string;
  price?: number;
}