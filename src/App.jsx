import { GlobalProvider } from "./context/GlobalContext";
import Balance from "./components/Balance";
import IncomeExpenses from "./components/IncomeExpenses";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";
import { FaWallet } from "react-icons/fa";

const App = () => {
  return (
    <GlobalProvider>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div
          className="
            bg-white
            w-full
            sm:w-[90%]
            md:w-[70%]
            lg:w-[45%]
            xl:w-[35%]
            max-w-md
            rounded-2xl
            shadow-xl
            p-6
          "
        >
          <h2 className="text-2xl font-bold text-center flex items-center justify-center gap-2 mb-6">
            <FaWallet className="text-indigo-600" />
            Expense Tracker
          </h2>

          <Balance />
          <IncomeExpenses />
          <TransactionList />
          <AddTransaction />
        </div>
      </div>
    </GlobalProvider>
  );
};

export default App;
