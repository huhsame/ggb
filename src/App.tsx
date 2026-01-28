import './App.css'
import { useTransactions } from './hooks/useTransactions'
import { Balance } from './components/Balance'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'

function App() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    balance,
    totalIncome,
    totalExpense,
  } = useTransactions()

  return (
    <div className="app">
      <h1>가계부</h1>
      <Balance
        balance={balance}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
      />
      <TransactionForm onSubmit={addTransaction} />
      <TransactionList
        transactions={transactions}
        onDelete={deleteTransaction}
      />
    </div>
  )
}

export default App
