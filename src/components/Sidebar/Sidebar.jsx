import { useState } from "react";

function Sidebar() {
  const [open, setOpen] = useState(true);
  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen mt-13 ${
        open ? "w-[252px]" : "w-[64px]"
      } flex-col border-r border-gray-200 bg-white transition-all duration-300 overflow-hidden`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="absolute right-[-10px] top-5 z-50 h-5 w-5 rounded-full bg-white shadow"
      >
        {open ? "<" : ">"}
      </button>
      <nav
        className={`flex flex-1 flex-col items-center gap-3 mt-5 pt-5 transition-all duration-300 ${
          open ? "-ml-40" : "ml-2"
        }`}
      >
        <button className="flex h-9 w-9 items-center justify-center rounded-md bg-[#5141d9]">
          <h1 className="ml-40 font-mono text-[19px] cursor-pointer ">
            Dashboard
          </h1>
          <img
            src="./group.png"
            alt=""
            className="w-[18px] h-[18px] absolute"
          />
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100">
          <h1 className="ml-40 font-mono text-[19px] cursor-pointer ">
            Statistics
          </h1>
          <img
            src="./chart.png"
            alt=""
            className="h-[17px] w-[17px] absolute"
          />
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100">
          <h1 className="ml-40 font-mono text-[19px] cursor-pointer ">
            Customer
          </h1>
          <img
            src="./customer.png"
            alt=""
            className="h-[17px] w-[17px] absolute"
          />
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100">
          <h1 className="ml-40 font-mono text-[19px] cursor-pointer ">
            Product
          </h1>
          <img
            src="./Package.png"
            alt=""
            className="h-[17px] w-[17px] absolute"
          />
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100">
          <h1 className="ml-40 font-mono text-[19px] cursor-pointer ">Edit</h1>
          <img src="./kent.png" alt="" className="h-[17px] w-[17px] absolute" />
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100">
          <h1 className="ml-40 font-mono text-[19px] cursor-pointer ">
            Coupon
          </h1>
          <img src="./icon.png" alt="" className="h-[17px] w-[17px] absolute" />
        </button>
      </nav>

      <div className="flex justify-center absolute mt-150 ml-7 pb-10">
        <button className="flex h-9 w-9  items-center justify-center rounded-md hover:bg-gray-100">
          <h1 className=" ml-38 font-mono text-[19px]  ">Setting</h1>
          <img
            src="./settings.png"
            alt=""
            className="h-[17px] w-[17px]  absolute "
          />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
