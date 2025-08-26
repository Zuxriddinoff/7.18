import Image from "next/image";
import { memo } from "react";

interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  age: number;
  image: string;
  phone: string;
}

const Food = async () => {
  const response = await fetch("https://dummyjson.com/users");
  const data = await response.json();

  return (
    <section>
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {data?.users?.map((item: IUser) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col items-center"
            >
              <div className="w-28 h-28 overflow-hidden rounded-full border mb-3">
                <Image
                  src={item.image}
                  width={112}
                  height={112}
                  alt={`${item.firstName} ${item.lastName}`}
                  className="object-cover w-full h-full"
                />
              </div>
              <h2 className="text-lg font-semibold text-gray-800 text-center">
                {item.firstName} {item.lastName}
              </h2>
              <p className="text-sm text-gray-500 text-center">{item.email}</p>
              <div className="mt-2 space-y-1 text-sm text-gray-600 text-center">
                <p>👤{item.gender}</p>
                <p>🎉 {item.age} yosh</p>
                <p>☎️ {item.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Food);
