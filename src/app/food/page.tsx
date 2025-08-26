import Image from "next/image";
import { memo } from "react";

interface IResipes {
  id: number;
  name: string;
  rating: number;
  image: string;
  reviewCount: number;
}

const Food = async () => {
  const response = await fetch("https://dummyjson.com/recipes");
  const data = await response.json();

  return (
    <section>
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data?.recipes?.map((item: IResipes) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 flex flex-col"
            >
              <div className="w-full overflow-hidden rounded-t-2xl">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={300}
                  height={160}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-1 mb-2">
                  {item.name}
                </h2>

                <div className="flex items-center gap-1 text-yellow-500">
                  {"⭐".repeat(Math.round(item.rating))}
                  <span className="text-sm text-gray-500 ml-1">
                    ({item.rating})
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {item.reviewCount} ta sharh
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Food);
