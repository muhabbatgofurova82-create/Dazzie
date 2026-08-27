import { useEffect, useState } from "react";

const Products = () => {
  const FOOD_API = "https://dummyjson.com/recipes";
  const DRINKS_API = "https://dummyjson.com/products";

  const [food, setFood] = useState([]);
  const [drinks, setDrinks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const getData = async () => {
      try {
        const foodResponse = await fetch(FOOD_API);
        const foodData = await foodResponse.json();

        const drinksResponse = await fetch(DRINKS_API);
        const drinksData = await drinksResponse.json();

        setFood(foodData.recipes);
        setDrinks(drinksData.products);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);
  const filteredFood = food
    .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 6);

  const filteredDrinks = drinks
    .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 3);

  return (
    <div className="flex-1 h-[950px] w-[820px] py-20 mt-18 absolute ml-59 rounded-lg bg-white ">
      <div className="relative -mt-10 ml-5 w-[790px] ">
        <input
          type="text"
          placeholder="Search Here..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 w-full rounded-md bg-[#f7f7fc] pl-10  text-xs outline-none"
        />

        <img
          src="./look.png"
          alt="search"
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
        />
      </div>

      <div className="mt-3 flex h-8 border-b border-[#ddd8ff]">
        {["All", "Food", "Drinks", "Snack", "Packages"].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`flex-1 text-xs ${
              category === item
                ? "border-b-2 border-[#5740df] text-[#17172b]"
                : "text-gray-400"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {(category === "All" || category === "Food") && (
        <>
          <h2 className="mb-3 ml-1 mt-6 text-[15px] font-semibold">Food</h2>

          <div className="grid grid-cols-3 gap-3">
            {filteredFood.map((item) => (
              <div
                key={item.id}
                className="rounded-md border border-[#d9d4ff] p-1"
              >
                <div className="h-[166px] overflow-hidden rounded-md bg-[#e1e1e8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="px-1 pb-1 pt-2">
                  <p className=" text-[10px] font-medium">{item.name}</p>

                  <p className="mt-1 text-[10px] font-medium text-[#13b89d]">
                    $22{item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {(category === "All" || category === "Drinks") && (
        <>
          <h2 className="mb-3 mt-6 text-[15px] font-semibold">Drinks</h2>

          <div className="grid grid-cols-3 gap-3">
            {filteredDrinks.map((item) => (
              <div
                key={item.id}
                className="rounded-md border border-[#d9d4ff] p-1"
              >
                <div className="h-[166px] overflow-hidden rounded-md bg-[#e1e1e8]">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="px-1 pb-1 pt-2">
                  <p className="truncate text-[10px] font-medium">
                    {item.title}
                  </p>

                  <p className="mt-1 text-[10px] font-medium text-[#13b89d]">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Products;
