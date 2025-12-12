"use client";
import BreadCrumbs from "@/app/components/common/BreadCrumbs";
import React, { useState } from "react";
import data from "@/utils/data/products.json";
import Products from "@/app/components/Products";
import Pagination from "@/app/components/common/Pagination";
import CategoryFilter from "@/app/components/common/CategoryFilter";

const breadCrumbsData = [
  { title: "Home", url: "/" },
  { title: "Siding", url: "/siding" },
  { title: "Aluminium Sliding", url: "" },
];

export interface Product {
  id: number;
  name: string;
  image: string | null;
  category: string;
  colors: string[];
}

export interface Category {
  value: string;
  count: number;
}

const PAGE = 0;
const LIMIT = 6;

const category = data.reduce(
  (result: { [key: string]: Category }, product: Product) => {
    if (result[product.category]) {
      result[product.category]["count"] += 1;
    } else {
      result[product.category] = { value: product.category, count: 1 };
    }
    return result;
  },
  {}
);

const uniqueCategory = Object.values(category);

const ProductSiding = () => {
  const [page, setPage] = useState(PAGE);
  const lastFetchCount = page * LIMIT;
  const nextFetchCount = lastFetchCount + LIMIT;
  const [products, setProducts] = useState<Product[]>(data);
  const [selectedFilters, setSelectedFilters] = useState<Set<string>>(
    new Set()
  );
  const paginatedProduct = products.slice(lastFetchCount, nextFetchCount);

  const handleNext = () => {
    setPage((prev: number) => prev + 1);
  };

  const handlePrev = () => {
    setPage((prev: number) => prev - 1);
  };

  const handleCategoryFilter = (value: string) => {
    if (selectedFilters.has(value)) {
      selectedFilters.delete(value);
    } else {
      selectedFilters.add(value);
    }
    setSelectedFilters(new Set([...selectedFilters]));
    const filterProduct = data.filter((product) =>
      selectedFilters.size ? selectedFilters.has(product.category) : true
    );
    setProducts(filterProduct);
    setPage(0);
  };

  return (
    <div className="flex gap-4 flex-col max-w-7xl mx-auto p-4 ">
      <BreadCrumbs data={breadCrumbsData} />
      <div className="flex flex-col sticky top-0">
        <h1 className="text-blue-500 font-medium text-2xl">Products</h1>
        <p>
          (
          {nextFetchCount <= products.length ? nextFetchCount : products.length}{" "}
          of {products.length} Products)
        </p>
      </div>
      <div className="grid grid-cols-4 gap-5">
        {/* filter */}
        <div className="col-span-1">
          <div className="sticky top-20">
            <CategoryFilter
              handleCategoryFilter={handleCategoryFilter}
              data={uniqueCategory}
            />
          </div>
        </div>
        <div className="col-span-3 flex flex-col gap-4">
          <Products data={paginatedProduct} />
          <div className="mt-5">
            <Pagination
              handleNext={handleNext}
              handlePrev={handlePrev}
              total={products.length}
              minCount={lastFetchCount}
              maxCount={nextFetchCount}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductSiding;
