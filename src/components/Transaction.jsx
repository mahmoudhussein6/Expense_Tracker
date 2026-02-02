import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";
import { FaTrash } from "react-icons/fa";

const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  return (
    <li
      className={`flex justify-between items-center p-3 rounded-lg border-l-4 ${
        transaction.amount < 0
          ? "border-red-500 bg-red-50"
          : "border-green-500 bg-green-50"
      }`}
    >
      <span>{transaction.text}</span>

      <div className="flex items-center gap-3">
        <span className="font-semibold">
          ${Math.abs(transaction.amount)}
        </span>
        <button
          onClick={() => deleteTransaction(transaction.id)}
          className="text-red-600 hover:text-red-800"
        >
          <FaTrash />
        </button>
      </div>
    </li>
  );
};

export default Transaction;
