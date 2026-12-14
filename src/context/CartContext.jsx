import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find(
        i => i.productId === action.item.productId && i.variantId === action.item.variantId
      );
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.productId === action.item.productId && i.variantId === action.item.variantId
              ? { ...i, quantity: i.quantity + (action.item.quantity || 1) }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.item, quantity: action.item.quantity || 1 }] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          i => !(i.productId === action.productId && i.variantId === action.variantId)
        ),
      };
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(i =>
          i.productId === action.productId && i.variantId === action.variantId
            ? { ...i, quantity: action.quantity }
            : i
        ).filter(i => i.quantity > 0),
      };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

const STORAGE_KEY = 'bushra_cart';

export function CartProvider({ children }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);

  const [state, baseDispatch] = useReducer(cartReducer, { items: [] }, (initial) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : null;
      // Panier enregistré illisible ou d'un ancien format : on repart d'un panier vide
      return parsed && Array.isArray(parsed.items) ? parsed : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const dispatch = (action) => {
    baseDispatch(action);
    if (action.type === 'ADD_ITEM') {
      // Ajout discret : le panier ne s'ouvre pas, on le consulte depuis l'icône panier
      setLastAddedItem(action.item);
    }
  };

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen(prev => !prev);

  const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      ...state,
      total,
      count,
      dispatch,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      lastAddedItem
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}
