import ProductCard from "./ProductCard";
import type {Product} from "../types";
import { useEffect, useState } from "react";
import { getCartItems, updateCartItemsInStorage } from "../api/productApi";

export default function ProductList({products}: {products: Product[]}) {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  useEffect(() => {
     const cartItemsFetchRes = getCartItems();
     setCartItems(cartItemsFetchRes);
  }, []);
  
  useEffect(() => {
    updateCartItemsInStorage(cartItems);
  }, [cartItems]);

  return (
    <div className="product-list list">
      {products.length ? products.map((product) => (
        <ProductCard key={product.id} productInfo={{...product}} cartItems={cartItems} onCartUpdate={setCartItems}/>
      )) : <p>Товары не найдены</p>}
    </div>
  );
}