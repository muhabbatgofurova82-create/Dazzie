function Header() {
  return (
    <header className="fixed left-[72px] w-[1600px] -ml-30 right-0 top-0 z-40 h-[52px] border-b border-gray-200 bg-white">
      <div className="flex -ml-20  h-full items-center justify-between px-15">
        <div className="flex h-[52px] ml-25 items-center justify-center border-b border-gray-200">
          <div className="h-9 w-9 rounded-md bg-[#e5e5ed]"></div>
        </div>
        <h1 className="text-2xl -ml-306 font-medium text-[#202038]">Dazzie</h1>

        <div className="flex items-center gap-5">
          <button>
            <img src="./bell.png" alt="" className="h-4.5 w-4.5" />
          </button>

          <div className="flex items-center gap-2">
            <img
              src=""
              alt=""
              className="h-6 w-6 rounded-full object-cover bg-gray-300"
            />

            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-[#202038]">
                Sumanto
              </span>

              <span className="text-[8px] text-gray-400">Cashier</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
