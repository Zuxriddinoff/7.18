"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo } from "react";

const Header = () => {
  const paht = usePathname()

  const active = (pathname:string) => {
    return paht === pathname ? "text-blue-500" : ''
  }
  return (
    <section className="bg-[#D6E5E3] mb-10 font-bold">
      <div className="container flex justify-between h-20 items-center">
        <div>Logoo</div>
        <div className="flex gap-4">
          <Link className={`uppercase ${active("/")}`} href={"/"}> Home </Link>
          <Link className={`uppercase ${active("/user")}`} href={"/user"}> User </Link>
          <Link className={`uppercase ${active("/product")}`} href={"/product"}> Product </Link>
          <Link className={`uppercase ${active("/food")}`} href={"/food"}> Food </Link>
        </div>
        <div>
          <button>Login</button>
        </div>
      </div>
    </section>
  );
};

export default memo(Header);
