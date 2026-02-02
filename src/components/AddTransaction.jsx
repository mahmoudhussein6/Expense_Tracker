import { useState, useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";
import { FaPlusCircle } from "react-icons/fa";

const AddTransaction = () => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const { addTransaction } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();

    addTransaction({
      id: Date.now(),
      text,
      amount: +amount,
    });

    setText("");
    setAmount("");
  };

  return (
    <div>
      <h3 className="font-semibold mb-2 flex items-center gap-2">
        <FaPlusCircle className="text-indigo-600" />
        Add Transaction
      </h3>

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Transaction name"
          className="w-full border p-2 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount (+ income, - expense)"
          className="w-full border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 flex items-center justify-center gap-2">
          <FaPlusCircle />
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
