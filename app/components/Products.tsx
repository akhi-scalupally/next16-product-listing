"use client";
import React from "react";
import { Product } from "@/app/siding/[id]/page";
import Image from "next/image";

const Products = ({ data }: { data: Product[] }) => {
  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-5 ">
      {data.map((product: Product, index: number) => (
        <div
          key={`product-${index}-${product.id}`}
          className="shadow flex flex-col rounded-lg overflow-hidden min-h-[450px]"
        >
          <div>
            <Image
              src={product.image || "/download.png"}
              alt={product.name}
              width={200}
              height={200}
              unoptimized
              className="object-cover object-center w-full h-[200] "
            />
          </div>

          <div className="p-2 flex flex-col justify-between  gap h-full flex-1">
            <div>
              <h3 className="text-blue-700 font-bold text-xl">
                {product.name}
              </h3>
              <h4 className=" font-bold text-2xl">{product.category}</h4>
            </div>
            <div className="place-content-end flex flex-col">
              {product.colors && (
                <div className="flex items-center">
                  {product.colors.map((color: string) => (
                    <input
                      type="color"
                      className="w-12 h-12"
                      value={color}
                      key={color}
                      readOnly
                    />
                  ))}
                </div>
              )}
              <div className="flex justify-center mt-4 ">
                <button className="bg-blue-600 text-white p-2 rounded-sm">
                  View Product Details
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
