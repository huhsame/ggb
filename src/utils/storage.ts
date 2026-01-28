import type { Transaction } from '../types';

const STORAGE_KEY = 'ggb_transactions';

export const storage = {
  getTransactions(): Transaction[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveTransactions(transactions: Transaction[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  },

  addTransaction(transaction: Transaction): Transaction[] {
    const transactions = this.getTransactions();
    transactions.unshift(transaction);
    this.saveTransactions(transactions);
    return transactions;
  },

  deleteTransaction(id: string): Transaction[] {
    const transactions = this.getTransactions().filter(t => t.id !== id);
    this.saveTransactions(transactions);
    return transactions;
  },

  updateTransaction(id: string, updates: Partial<Transaction>): Transaction[] {
    const transactions = this.getTransactions().map(t =>
      t.id === id ? { ...t, ...updates } : t
    );
    this.saveTransactions(transactions);
    return transactions;
  },
};
