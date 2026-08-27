import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import Products from "./components/Products/Products";
import Order from "./components/Order/Order";
import ProductCard from "./components/ProductCard/ProductCard";

const App = () => {
  return (
    <div className="min-h-screen bg-[#f7f7fc]">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          <div className="flex gap-5">
            <Products />
            <Order />
            <ProductCard />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
