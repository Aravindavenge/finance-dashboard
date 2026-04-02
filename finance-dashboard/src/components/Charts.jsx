import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { useApp } from "../context/AppContext";

const COLORS = ["#00C49F", "#FF8042"];

const Charts = () => {
  const { transactions } = useApp();

  const expenses = transactions.filter(t => t.type === "expense");
  const income = transactions.filter(t => t.type === "income");

  const pieData = [
    { name: "Income", value: income.reduce((a, b) => a + b.amount, 0) },
    { name: "Expense", value: expenses.reduce((a, b) => a + b.amount, 0) }
  ];

  return (
    <div className="flex gap-8 flex-wrap">
      <PieChart width={300} height={300}>
        <Pie data={pieData} dataKey="value">
          {pieData.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
      </PieChart>

      <LineChart width={400} height={300} data={transactions}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" stroke="#8884d8" />
      </LineChart>
    </div>
  );
};

export default Charts;