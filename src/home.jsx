import React, { useEffect, useState } from "react";
import Card from "./components/pages/card";
import Cart from "./components/pages/cart";

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = fetch("/data.json")
        .then((res) => res.json())
        .then((data) => setData(data));
      return data;
    };
    getData();
  }, []);

  return (
    <div className="flex flex-col justify-center items-center   sm:flex sm:flex-row  sm:items-start sm:gap-[100px]  sm:p-[50px]">
      <div className="flex flex-col w-[70%] gap-[20px] justify-between">
        <h1 className="text-[1.5rem] text-[#1b0402] font-bold">Desserts</h1>
        <div className=" flex flex-col gap-7 sm:grid sm:grid-cols-3 sm:gap-7 ">
          {data.map((item) => (
            <Card
              key={item.id}
              image={item.image.desktop}
              name={item.name}
              cat={item.category}
              price={item.price}
            />
          ))}
        </div>
      </div>
      <Cart />
    </div>
  );
};

export default Home;
