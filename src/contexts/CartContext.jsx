
// src/contexts/CartContext.jsx
import { createContext, useContext, useReducer, useMemo } from "react";

const CartContext = createContext();

const initialState = { items: [] }; // cada item: { id, title, price, quantity, stock?, thumbnail? }

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { id, stock = Infinity, qty = 1 } = action.payload;
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        const newQty = Math.min(existing.quantity + qty, stock);
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: newQty } : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, quantity: Math.min(qty, stock) },
        ],
      };
    }
    case "REMOVE_FROM_CART": {
      const id = action.payload;
      return { ...state, items: state.items.filter((i) => i.id !== id) };
    }
    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== id) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
      };
    }
    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  // actions
  const addToCart = (product, qty = 1) =>
    dispatch({ type: "ADD_TO_CART", payload: { ...product, qty } });

  const removeFromCart = (productId) =>
    dispatch({ type: "REMOVE_FROM_CART", payload: productId });

  const updateQuantity = (productId, quantity) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: productId, quantity } });

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  // selectors
  const getTotalItems = useMemo(
    () => () => cart.items.reduce((acc, i) => acc + i.quantity, 0),
    [cart.items]
  );

  const getTotalPrice = useMemo(
    () => () => cart.items.reduce((acc, i) => acc + i.quantity * (Number(i.price) || 0), 0),
    [cart.items]
  );

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
    }),
    [cart, getTotalItems, getTotalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook que estaban importando en CartModal/CartWidget
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
};
