import React, { useState } from "react";
import cartIcon from "./../../assets/images/icon-add-to-cart.svg";
import decrease from "./../../assets/images/icon-decrement-quantity.svg";
import increase from "./../../assets/images/icon-increment-quantity.svg";
import { UseCart } from "../contextApi/context";

const Card = ({ image, name, cat, price }) => {
  const divRef = React.useRef(null);
  const { setCart } = UseCart();
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    divRef.current.className =
      " border border-[#c83b0e] sm:w-[100%] rounded-2xl relative sm:flex sm:gap-[15px] sm:flex-col sm:items-start  ";
    setQuantity(quantity + 1);
    setCart((prevCart) => [
      ...prevCart,
      { image, name, price, quantity: quantity + 1 },
    ]);
  };
  const handleIncrement = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
    setCart((prevCart) => {
      const item = prevCart.find((item) => item.name === name);
      if (item) {
        return prevCart.map((cartItem) =>
          cartItem.name === name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return prevCart;
    });
  };
  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
    setCart((prevCart) => {
      const item = prevCart.find((item) => item.name === name);
      if (item && item.quantity > 1) {
        return prevCart.map((cartItem) =>
          cartItem.name === name
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        );
      } else {
        return prevCart.filter((cartItem) => cartItem.name !== name);
      }
    });
  };

  return (
    <div
      ref={divRef}
      className=" sm:w-[100%] rounded-2xl relative sm:flex sm:gap-[15px] sm:flex-col sm:items-start  "
    >
      <img
        className="w-full object-contain rounded-2xl"
        src={image}
        alt={name}
      />
      {quantity === 0 ? (
        <button
          onClick={() => handleAddToCart()}
          className="top-[175px] left-[50px] flex w-[50%] bg-[#feffff] absolute sm:top-[180px] cursor-pointer sm:left-[50px] items-center justify-center text-[#433b39] border border-[#ac9fa0] rounded-[10px] "
        >
          <img src={cartIcon} className="w-[15px]" alt="cart" /> add to cart
        </button>
      ) : (
        <div className="flex top-[175px] left-[50px] w-[50%] px-1.5 rounded-[10px] items-center justify-between  bg-[#c83b0e] gap-[10px] absolute sm:top-[180px] sm:left-[50px]">
          <button
            type="button"
            onClick={handleIncrement}
            className=" text-[#f3e3d0] rounded-[50%] cursor-pointer border border-[#f3e3d0] w-[15px] h-[15px] flex items-center justify-center"
          >
            <img src={increase} alt="2" />
          </button>
          <span className="text-[#f3e3d0] text-[1.2rem] font-bold">
            {quantity}
          </span>
          <button
            onClick={handleDecrement}
            className=" text-[#f3e3d0] cursor-pointer rounded-[50%] border border-[#f3e3d0] w-[15px] h-[15px] flex items-center justify-center"
          >
            <img src={decrease} alt="2" />{" "}
          </button>
        </div>
      )}
      <p className="text-[1rem] text-[#a29390]">{cat}</p>
      <h2 className=" font-bold text-[#312622]">{name}</h2>
      <p className="text-[#b3675a]">{price} $</p>
    </div>
  );
};

export default Card;
