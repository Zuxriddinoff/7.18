import Counter from "@/components/counter/counter";
import { memo } from "react";

const Page = () => {
  return (
    <section>
      <div className="container flex justify-center w-full ">
        <Counter />
      </div>
    </section>
  );
};

export default memo(Page);
