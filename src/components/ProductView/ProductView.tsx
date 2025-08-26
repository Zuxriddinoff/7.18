"use client";
import Image from "next/image";
import { memo, useEffect, useState } from "react";

interface IProduct {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
}

interface IResponse {
  products: IProduct[];
  limit: number;
  skip: number;
  total: number;
}

const ProductView = () => {
  const [data, setData] = useState<null | IResponse>(null);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);
  return (
    <div className="UserView">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {data?.products?.map((item: IProduct) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col"
          >
            <div className="w-full h-40 overflow-hidden rounded-xl mb-3">
              <Image
                src={item.thumbnail}
                alt={item.title}
                width={300}
                height={200}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
              {item.title}
            </h2>

            <p className="text-xl font-bold mt-2">
              $ {item.price}
            </p>

            <div className="flex items-center gap-1 mt-1 text-yellow-500">
              {"⭐".repeat(Math.round(item.rating))}
              <span className="text-sm text-gray-500 ml-1">
                ({item.rating})
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(ProductView);
