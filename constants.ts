import { Transaction, Goal, ChartDataPoint } from './types';

export const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    title: 'Spotify Sub',
    date: 'Today, 10:23 AM',
    amount: 12.99,
    type: 'expense',
    category: 'Entertainment',
    icon: 'music_note',
    color: 'bg-green-100 text-green-600'
  },
  {
    id: '2',
    title: 'Grocery Store',
    date: 'Yesterday, 6:45 PM',
    amount: 84.30,
    type: 'expense',
    category: 'Groceries',
    icon: 'shopping_bag',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: '3',
    title: 'Starbucks',
    date: 'Yesterday, 2:15 PM',
    amount: 5.50,
    type: 'expense',
    category: 'Food',
    icon: 'restaurant',
    color: 'bg-purple-100 text-purple-600'
  }
];

export const ACTIVE_GOALS: Goal[] = [
  {
    id: '1',
    title: 'Dream Car',
    subtitle: 'Auto Savings',
    targetAmount: 25000,
    currentAmount: 12500,
    icon: 'directions_car',
    color: 'text-primary bg-indigo-50',
    status: 'active',
    category: 'Vehicle'
  },
  {
    id: '2',
    title: 'House Saving',
    subtitle: 'Target 2025',
    targetAmount: 150000,
    currentAmount: 45000,
    icon: 'home',
    color: 'text-emerald-600 bg-emerald-50',
    status: 'active',
    category: 'Housing'
  },
  {
    id: '3',
    title: 'New Laptop',
    subtitle: 'Almost there',
    targetAmount: 3000,
    currentAmount: 2850,
    icon: 'laptop_mac',
    color: 'text-amber-600 bg-amber-50',
    status: 'active',
    category: 'Electronics'
  },
  {
    id: '4',
    title: 'Europe Trip',
    subtitle: 'Paused',
    targetAmount: 5000,
    currentAmount: 800,
    icon: 'flight_takeoff',
    color: 'text-rose-600 bg-rose-50',
    status: 'paused',
    category: 'Travel'
  }
];

export const REVENUE_DATA: ChartDataPoint[] = [
  { name: '01', value: 45, value2: 30 },
  { name: '02', value: 60, value2: 45 },
  { name: '03', value: 40, value2: 30 },
  { name: '04', value: 55, value2: 40 },
  { name: '05', value: 70, value2: 50 },
  { name: '06', value: 80, value2: 60 },
  { name: '07', value: 50, value2: 75 },
];

export const DAILY_EXPENSE_DATA = [
  { name: '01', transport: 15, shopping: 20, grocery: 10, food: 30 },
  { name: '02', transport: 10, shopping: 15, grocery: 25, food: 20 },
  { name: '03', transport: 20, shopping: 10, grocery: 15, food: 25 },
  { name: '04', transport: 15, shopping: 25, grocery: 10, food: 30 },
  { name: '05', transport: 25, shopping: 15, grocery: 20, food: 15 },
  { name: '06', transport: 20, shopping: 20, grocery: 15, food: 25 },
  { name: '07', transport: 15, shopping: 25, grocery: 20, food: 10 },
];

export const PORTFOLIO_DATA = [
  { name: 'Stocks', value: 60, color: '#6366f1' },
  { name: 'Crypto', value: 25, color: '#fbbf24' },
  { name: 'Cash', value: 15, color: '#10b981' },
];