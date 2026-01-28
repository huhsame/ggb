import { useState, useEffect, useCallback } from 'react';
import type { Transaction } from '../types';
import { storage } from '../utils/storage';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    setTransactions(storage.getTransactions());
  }, []);

  const addTransaction = useCallback((
    data: Omit<Transaction, 'id' | 'createdAt'>
  ) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setTransactions(storage.addTransaction(newTransaction));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(storage.deleteTransaction(id));
  }, []);

  const balance = transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    balance,
    totalIncome,
    totalExpense,
  };
}
