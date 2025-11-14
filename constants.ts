
import React from 'react';
import type { Service } from './types';
import { UserGroupIcon, ShoppingCartIcon, SmartphoneIcon } from './components/icons/ServiceIcons';

export const SERVICES: Service[] = [
  {
    name: 'Elderly Care',
    description: 'Comprehensive support for seniors, including daily activities, medication management, and companionship.',
    price: 150,
    // FIX: Replaced JSX with React.createElement because .ts files do not support JSX syntax.
    icon: React.createElement(UserGroupIcon, { className: "h-10 w-10 text-cyan-600" }),
  },
  {
    name: 'Accompany & Transport',
    description: 'Personal assistance for errands like banking, shopping, and groceries, including safe and reliable transportation.',
    price: 120,
    // FIX: Replaced JSX with React.createElement because .ts files do not support JSX syntax.
    icon: React.createElement(ShoppingCartIcon, { className: "h-10 w-10 text-cyan-600" }),
  },
  {
    name: 'Digital Literacy Support',
    description: 'Friendly, patient guidance to help seniors learn how to use smartphones, tablets, and stay connected with loved ones.',
    price: 90,
    // FIX: Replaced JSX with React.createElement because .ts files do not support JSX syntax.
    icon: React.createElement(SmartphoneIcon, { className: "h-10 w-10 text-cyan-600" }),
  },
];
