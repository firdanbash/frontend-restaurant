import { defineStore } from "pinia";
import { ref } from "vue";

export const useCartStore = defineStore("cart", () => {
  const items = ref([]);

  function addItem(product) {
    const existingItem = items.value.find(
      (item) => item.product_id === product.id
    );

    if (existingItem) {
      existingItem.qty++;
      existingItem.total_price = existingItem.qty * existingItem.price;
    } else {
      items.value.push({
        product_id: product.id,
        product_name: product.name,
        qty: 1,
        price: product.price,
        total_price: product.price,
      });
    }
  }

  function removeItem(productId) {
    const index = items.value.findIndex(
      (item) => item.product_id === productId
    );
    if (index > -1) {
      items.value.splice(index, 1);
    }
  }

  function updateQuantity(productId, qty) {
    const item = items.value.find((item) => item.product_id === productId);
    if (item) {
      item.qty = qty;
      item.total_price = item.qty * item.price;
    }
  }

  function clearCart() {
    items.value = [];
  }

  function getTotal() {
    return items.value.reduce((sum, item) => sum + item.total_price, 0);
  }

  function getItemCount() {
    return items.value.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartItems() {
    return items.value.map((item) => ({
      product_id: item.product_id,
      qty: item.qty,
      price: item.price,
    }));
  }

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
    getCartItems,
  };
});
