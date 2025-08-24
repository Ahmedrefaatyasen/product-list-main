import React, { useEffect, useState } from "react";
import empty from "./../../assets/images/illustration-empty-cart.svg";

import remove from "./../../assets/images/icon-remove-item.svg";
import { UseCart } from "../contextApi/context";

const Cart = () => {
  const { cart, setCart, setOrderConfirmed } = UseCart();
  const [total, settotal] = useState(0);
  useEffect(() => {
    cart.length > 0 &&
      settotal(cart.reduce((acc, item) => acc + item.price * item.quantity, 0));
  }, [cart, total]);
  const Confirmed = () => {
    setOrderConfirmed(true);
    if (window.innerWidth < 400) {
      window.scrollTo({
        top: 200,
        behavior: "smooth",
      });
    }
  };
  const removeFromCart = (name) => {
    const newArr = cart.filter((item) => item.name !== name);
    setCart(newArr);
  };

  return (
    <div className="  h-[100%] px-2 bg-[#ffffff] ">
      <h1 className="text-[1.5rem] text-[#c83b0e] font-bold">
        Your cart ({cart.length})
      </h1>
      {cart.length === 0 ? (
        <>
          <img src={empty} className="w-[80%]" alt="Empty cart" />
          <p>your added items will appear here</p>
        </>
      ) : (
        <div>
          {cart.map((item) => (
            <>
              <div
                className="flex justify-between mb-5 items-center border-b gap-2  border-[#f9f9f9]"
                key={item.id}
              >
                <div className="">
                  <div>
                    <p className="text-[#3b322e] font-[500]">{item.name}</p>
                  </div>
                  <div className="flex gap-2 text-[.8rem]">
                    <p className="text-[#e1a591] font-[500]">
                      {" "}
                      {item.quantity}x
                    </p>
                    <p className=" text-[#a29390]">@${item.price}</p>
                    <p className="text-[#988a86]">
                      ${item.price * item.quantity}{" "}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.name)}
                  className={
                    "w-[15px] h-[15px] flex items-center cursor-pointer justify-center border border-[#bcb5b3] rounded-[50%] "
                  }
                >
                  <img src={remove} alt="remove" />
                </button>
              </div>
            </>
          ))}
          <div className="flex justify-between items-center ">
            <p className="text-[#524d4a]">Order Total</p>
            <p className="text-[#1f100d] font-[500]">${total}</p>
          </div>
          <button
            type="sumbit"
            onClick={Confirmed}
            className="flex justify-center bg-[#c83b0e] text-white w-full mt-[30px] border border-transparent rounded-[15px]"
          >
            Confirm Order
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
