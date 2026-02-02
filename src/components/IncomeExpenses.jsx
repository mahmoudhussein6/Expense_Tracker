import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((a, t) => a + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((a, t) => a + t.amount, 0);

  return (
    <div className="grid grid-cols-2 gap-4 bg-gray-100 p-4 rounded-xl mb-6">
      <div className="text-center">
        <FaArrowUp className="mx-auto text-green-500" />
        <h4 className="text-gray-500">Income</h4>
        <p className="text-green-600 font-bold">
          ${income.toFixed(2)}
        </p>
      </div>

      <div className="text-center">
        <FaArrowDown className="mx-auto text-red-500" />
        <h4 className="text-gray-500">Expense</h4>
        <p className="text-red-600 font-bold">
          ${Math.abs(expense).toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default IncomeExpenses;
