import { createContext, useState,useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";

export const Cartcontext = createContext({
    items:[],
    addItemToCart:()=>{},
    onUpdateCart:()=>{}
});
function shopingCartRuducer(state, action){
  if (action.type === "UPDATE_QUANTITY") {
    const updatedItems = [...state.items];
    const updatedItemIndex = updatedItems.findIndex(
      (item) => item.id === action.payload.productId
    );
  
    const updatedItem = {
      ...updatedItems[updatedItemIndex],
    };
  
    updatedItem.quantity += action.payload.amount;
  
    if (updatedItem.quantity <= 0) {
      updatedItems.splice(updatedItemIndex, 1);
    } else {
      updatedItems[updatedItemIndex] = updatedItem;
    }
  
    return {
      items: updatedItems,
    };
  }


  if(action.type === "ADD_ITEM"){
    const updatedItems = [...state.items];

    const existingCartItemIndex = updatedItems.findIndex(
      (cartItem) => cartItem.id === action.payload
    );
    const existingCartItem = updatedItems[existingCartItemIndex];

    if (existingCartItem) {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      const product = DUMMY_PRODUCTS.find((product) => product.id === action.payload);
      updatedItems.push({
        id: action.payload,
        name: product.title,
        price: product.price,
        quantity: 1,
      });
    }

    return {
      items: updatedItems,
    };
  }
return state
}




export default function CartcontextProvider({children}){
const [shoppingCart, shoppingCartDispatch] = useReducer(shopingCartRuducer,  { items:[],})


  function handleAddItemToCart(id) {
shoppingCartDispatch({
  type: "ADD_ITEM",
  payload: id
})
  }

 

  function handleUpdateCartItemQuantity (productId, amount) {
   shopingCartRuducer({
    type : "UPDATE_QUANTITY",
    payload :{
      productId,
      amount
    }
   })
  }

  const CtxValue ={
    items: shoppingCart.items,
    addItemToCart: handleAddItemToCart,
    onUpdateCart : handleUpdateCartItemQuantity
  }
return  <Cartcontext.Provider value={CtxValue}>
    {children}
</Cartcontext.Provider>
}

