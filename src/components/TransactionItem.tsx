import type { Transaction } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const formatMoney = (amount: number) => {
    return amount.toLocaleString('ko-KR') + '원';
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className={`transaction-item ${transaction.type}`}>
      <div className="transaction-info">
        <span className="transaction-category">{transaction.category}</span>
        <span className="transaction-description">
          {transaction.description || '-'}
        </span>
        <span className="transaction-date">{formatDate(transaction.date)}</span>
      </div>
      <div className="transaction-amount">
        <span className={transaction.type}>
          {transaction.type === 'income' ? '+' : '-'}
          {formatMoney(transaction.amount)}
        </span>
        <button
          className="delete-btn"
          onClick={() => onDelete(transaction.id)}
          aria-label="삭제"
        >
          ×
        </button>
      </div>
    </div>
  );
}
