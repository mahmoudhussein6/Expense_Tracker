import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";
import { FaBalanceScale } from "react-icons/fa";

const Balance = () => {
  const { transactions } = useContext(GlobalContext);
  const total = transactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="mb-6 text-center">
      <div className="flex justify-center items-center gap-2 text-gray-500">
        <FaBalanceScale />
        <h4>Your Balance</h4>
      </div>
      <h1 className="text-3xl font-bold mt-2">
        ${total.toFixed(2)}
      </h1>
    </div>
  );
};

export default Balance;
