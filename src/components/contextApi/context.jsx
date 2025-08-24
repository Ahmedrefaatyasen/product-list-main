import { useContext, createContext, useState } from "react";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [orderConfirmed,setOrderConfirmed]=useState(false);
    return (
        <CartContext.Provider value={{ cart, setCart,orderConfirmed,setOrderConfirmed}}>
            {children}
        </CartContext.Provider>
    );
};

export const UseCart = () => {
    return useContext(CartContext);
};
