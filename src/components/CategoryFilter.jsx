import React from "react";
import { initialProducts } from "../Data/product";
import { Tag } from "lucide-react";

const availableCategories = [
  "All",
  ...new Set(initialProducts.map((product) => product.category)),
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-gray-800 pb-6">
      <Tag className="w-5 h-5 text-orange-500 mr-1 hidden sm:block" />
      {availableCategories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => setSelectedCategory(category)}
          className={`px-5 py-2 text-sm font-bold rounded-full transition shadow-md ${
            selectedCategory === category
              ? "bg-orange-600 text-white shadow-orange-800/50"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400 border border-gray-700"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
