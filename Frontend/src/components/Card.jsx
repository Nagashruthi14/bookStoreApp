import React from "react";

function Card({ item }) {
  return (
    <>
      <div className="mt-6 my-3 p-3 ">
        <div className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-all duration-300   dark:bg-slate-900 dark:text-white overflow-hidden dark:border ">
          <figure className="w-full h-48 sm:h-50 md:h-50">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </figure>
          <div className="p-4 md:p-5 ">
            <h2 className="text-lg md:text-xl font-semibold flex items-center justify-between">
              {item.name}
              <span className="bg-pink-100 text-pink-600 text-xs md:text-sm font-medium px-2 py-1 rounded-md">
                {item.category}
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base mt-2 line-clamp-2">
              {item.title}
            </p>
           <div className="flex justify-between items-center mt-4">
  <span className="cursor-pointer text-sm text-black border border-gray-300 bg-white hover:bg-pink-600 hover:text-white px-3 py-1 rounded-md transition-all duration-200">
    ${item.price}
  </span>
  <button className="cursor-pointer text-sm text-black border border-gray-300 bg-white hover:bg-pink-600 hover:text-white px-3 py-1.5 rounded-md transition-all duration-200">
    Buy Now
  </button>
</div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
