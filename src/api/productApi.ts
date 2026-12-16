import type { Product } from "../types";

export const fetchProducts = async (): Promise<
    {ok: true, products: Product[]} | {ok: false, error: string}
> => {
  const response = await fetch('/kr-5-src/products.json', {
    signal: AbortSignal.timeout(10000)
  });
  if (response.ok) {
    const json: Product[] = await response.json();
    return {
        ok: true, 
        products: json
    }
  } 
  return {ok: false, error: "Не удалось получить список товаров"}
};

export function getCartItems(): Product[] {
    try {
        return JSON.parse(localStorage.getItem("cart-items") || "[]")
    } catch {
        return [];
    }
}

export function updateCartItemsInStorage(cartItems: Product[]) {
    const json = JSON.stringify(cartItems);
    localStorage.setItem("cart-items", json);
}

export async function findProductById(id: number): Promise<Product | null> {
    const allProducts = await fetchProducts();
    if (!allProducts.ok) return null;

    const foundProduct = allProducts.products.find(item => item.id === id);
    return foundProduct || null;
}
