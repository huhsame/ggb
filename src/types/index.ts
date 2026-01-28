export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export const INCOME_CATEGORIES = ['급여', '용돈', '기타수입'] as const;
export const EXPENSE_CATEGORIES = ['식비', '교통', '쇼핑', '문화/여가', '공과금', '기타'] as const;

export type IncomeCategory = typeof INCOME_CATEGORIES[number];
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
