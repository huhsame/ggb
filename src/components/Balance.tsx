interface BalanceProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

export function Balance({ balance, totalIncome, totalExpense }: BalanceProps) {
  const formatMoney = (amount: number) => {
    return amount.toLocaleString('ko-KR') + '원';
  };

  return (
    <div className="balance-container">
      <div className="balance-main">
        <span className="balance-label">잔액</span>
        <span className={`balance-amount ${balance >= 0 ? 'positive' : 'negative'}`}>
          {formatMoney(balance)}
        </span>
      </div>
      <div className="balance-details">
        <div className="balance-item income">
          <span>수입</span>
          <span>+{formatMoney(totalIncome)}</span>
        </div>
        <div className="balance-item expense">
          <span>지출</span>
          <span>-{formatMoney(totalExpense)}</span>
        </div>
      </div>
    </div>
  );
}
