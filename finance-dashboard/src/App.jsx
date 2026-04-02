import { AppProvider, useApp } from "./context/AppContext";
import SummaryCard from "./components/SummaryCard";
import Charts from "./components/Charts";
import TransactionTable from "./components/TransactionTable";
import RoleSwitcher from "./components/RoleSwitcher";

const Dashboard = () => {
  const { transactions } = useApp();

  const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);

  return (
    <div className="p-6 space-y-6">
      <RoleSwitcher />

      <div className="grid grid-cols-3 gap-4">
        <SummaryCard title="Balance" value={income - expense} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expense" value={expense} />
      </div>

      <Charts />
      <TransactionTable />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}