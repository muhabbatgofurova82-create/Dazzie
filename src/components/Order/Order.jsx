import { useState } from "react";

const Order = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      name: "Soba - Buckwheat Noodles",
      price: 22,
      quantity: 1,
    },
    {
      id: 2,
      name: "Unagi - Grilled Eel",
      price: 22,
      quantity: 1,
    },
    {
      id: 3,
      name: "Yakitori - Grilled Chicken",
      price: 22,
      quantity: 1,
    },
  ]);

  const increase = (id) => {
    setOrders(
      orders.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decrease = (id) => {
    setOrders(
      orders.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const clearAll = () => {
    setOrders([]);
  };

  return (
    <div className="w-[360px] h-[300px] mt-15 shrink-0 rounded-lg ml-275 bg-white p-2 ">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h2 className="text-[12px] font-semibold text-[#17172b]">
          Current Order
        </h2>

        <div className="flex items-center gap-4">
          <button onClick={clearAll} className="text-[11px] text-red-500">
            Clear All
          </button>

          <img src="/refresh.png" alt="refresh" className="h-4 w-4" />
        </div>
      </div>

      <div className="max-h-[250px] h-[250px]  mt-10 overflow-y-auto pt-4">
        {orders.map((item) => (
          <div key={item.id} className="mb-4 flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-md bg-[#e1e1e8]"></div>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium leading-[13px] text-[#17172b]">
                {item.name}
              </p>

              <p className="mt-1 text-[11px] font-medium text-[#13b89d]">
                ${item.price}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => decrease(item.id)}
                className="flex h-4 w-4 items-center justify-center rounded-sm bg-[#5740df] text-[12px] text-white"
              >
                −
              </button>

              <span className="w-3 text-center text-[10px]">
                {item.quantity}
              </span>

              <button
                onClick={() => increase(item.id)}
                className="flex h-4 w-4 items-center justify-center rounded-sm bg-[#5740df] text-[12px] text-white"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
