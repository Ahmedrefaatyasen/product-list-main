import React from "react";
import orderConfirm from "../assets/images/icon-order-confirmed.svg";
import { UseCart } from "./contextApi/context";

const Orderconfirmation = () => {
  const { cart, setCart, setQuantity, setOrderConfirmed } = UseCart();

  const handlestartNewOrder = () => {
    setOrderConfirmed(false);
    setCart([]);
    setQuantity(0);
  };
  return (
    <div className=" p-[20px]  absolute max-w-full h-fit  top-[300px] left-9 z-50 sm:w-[500px] sm:p-5 bg-[#fff] border-transparent rounded-2xl sm:left-[300px] sm:top-[200px]  ">
      <img src={orderConfirm} alt="1" />
      <h1 className="text-2xl font-bold">Order Confirmed</h1>
      <p className="font-mono my-3">We hope you enjoy your food</p>
      <div>
        {cart.map((item) => (
          <div className="flex border-b border-b-gray-200 justify-between items-center">
            <div className="flex flex-col ">
              <div>
                <img
                  src={item.image}
                  className="w-[50px] sm:w-[70px] border border-transparent rounded-[10px]"
                  alt="1"
                />
              </div>
              <div className="flex gap-5">
                <p>{item.quantity}x</p>
                <p> @ ${item.price}</p>
              </div>
            </div>
            <p>{item.quantity * item.price}</p>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={handlestartNewOrder}
        className="bg-[#c83b0e] cursor-pointer mt-5 w-[80%] mx-auto border border-transparent rounded-2xl text-white"
      >
        Start a new order
      </button>
    </div>
  );
};

export default Orderconfirmation;
