function ProductCard() {
  return (
    <div className=" w-[360px] -ml-95 mt-100 ">
      <div className="rounded-[9px] bg-white px-4 py-5">
        <h3 className="mb-4 text-[15px] font-semibold text-[#17172c]">
          Select available promo to apply
        </h3>

        <div className="flex h-[43px] items-center justify-between rounded-[9px] border-2 border-[#5141df] px-5">
          <span className="text-[15px] font-medium text-[#5141df]">
            20% Off Entire Order
          </span>

          <div className="h-[12px] w-[12px] rotate-45 border-b-[3px] border-r-[3px] border-[#5141df]"></div>
        </div>
      </div>

      <div className="rounded-[9px] bg-white px-4 py-5">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-medium text-[#9696a6]">
            Sub Total
          </span>

          <span className="text-[15px] font-semibold text-[#17172c]">$88</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[15px] font-medium text-[#9696a6]">
            Tax Total
          </span>

          <span className="text-[15px] font-semibold text-[#17172c]">$4</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[15px] font-medium text-[#9696a6]">
            Discount
          </span>

          <span className="text-[15px] font-semibold text-[#17172c]">
            - 20%
          </span>
        </div>

        <div className="my-4 border-t border-[#e5e5f5]"></div>

        <div className="flex items-center justify-between">
          <span className="text-[15px] font-medium text-[#9696a6]">Total</span>

          <span className="text-[24px] font-semibold text-[#17172c]">$32</span>
        </div>
      </div>

      <div className="rounded-[0px] bg-white px-4 py-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-[#17172c]">
            Payment Mode
          </h3>

          <span className="text-[20px] leading-none text-[#9999ac]">⋮</span>
        </div>

        <div className="mt-6 flex gap-2">
          <button className="h-[43px] rounded-[9px] border-2 border-[#dedaf8] px-5 text-[15px] font-medium text-[#5141df]">
            Cash
          </button>

          <button className="h-[43px] rounded-[9px] border-2 border-[#dedaf8] px-5 text-[15px] font-medium text-[#5141df]">
            Card
          </button>

          <button className="h-[43px] rounded-[9px] border-2 border-[#5141df] px-5 text-[15px] font-medium text-[#5141df]">
            E-Wallet
          </button>
        </div>

        <button className="mt-5 h-[48px] w-full rounded-[8px] bg-[#5141df] text-[15px] font-medium text-white hover:bg-[#4535c9]">
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
