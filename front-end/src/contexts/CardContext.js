import { createContext } from "react";

export const CartContexte = createContext({
  cart: [],
  setCart: () => {}
});