import { Category } from "@/app/siding/[id]/page";
import React, { ChangeEvent, useState } from "react";

interface Props {
  data: Category[];
  handleCategoryFilter: (value: string) => void;
}

const CategoryFilter = ({ data, handleCategoryFilter }: Props) => {
  const [toggle, setToggle] = useState(false);
  const [categories, setCategories] = useState(data);

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };

  const handleOnChange = (value: string) => {
    const filterCategory = data.filter((product) =>
      product.value.toLowerCase().includes(value.toLocaleLowerCase())
    );
    setCategories(filterCategory);
  };

  return (
    <div className="border rounded-lg border-gray-300 shadow-2xl p-4 w-full">
      <div className="flex items-center justify-between bg-gray-300 p-2 border  border-gray-400 rounded-sm">
        <p className="text-2xl font-medium">Category</p>
        <button
          onClick={handleToggle}
          className=" border-b-[1.5px]   cursor-pointer flex"
        >
          <p>Hide </p>
          <div
            className={`w-4 text-black ${
              toggle ? "rotate-z-90" : "-rotate-z-90"
            }`}
          >
            {">"}
          </div>
        </button>
      </div>

      {!toggle && (
        <div className="flex flex-col mt-4">
          {/* Search Input */}

          <div className="relative w-full">
            <input
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleOnChange(e.target.value)
              }
              className="border p-1 w-full"
              placeholder="search"
              type="text"
            />
          </div>
          <ul className="mt-2">
            {categories.map((category: Category, index: number) => (
              <li key={`category-${index}`} className="flex items-center gap-2">
                <input
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleCategoryFilter(e.target.value)
                  }
                  value={category.value}
                  type="checkbox"
                />
                <label>
                  {category.value} ({category.count})
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;
