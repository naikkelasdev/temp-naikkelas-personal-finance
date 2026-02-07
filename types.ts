export type TransactionType = 'expense' | 'income';

export interface Transaction {
  id: string;
  title: string;
  date: string;
  amount: number;
  type: TransactionType;
  category: string;
  icon: string;
  color: string;
}

export interface Goal {
  id: string;
  title: string;
  subtitle: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  color: string;
  status: 'active' | 'paused' | 'completed';
  deadline?: string;
  category?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number; // secondary value for stacked/grouped charts
}

export enum Tab {
  Home = 'Home',
  Budget = 'Budget', // Maps to "Stats" screen in prompt
  Add = 'Add',
  Wallet = 'Wallet', // Maps to "Goals/Management" screen in prompt
  Profile = 'Profile',
  Transactions = 'Transactions'
}

export type AddMode = 'manual' | 'category' | 'ai' | 'scan' | 'voice';