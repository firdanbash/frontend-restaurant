<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Point of Sale</h1>
      <p class="text-gray-600 mt-1">Create new order</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Products Section -->
      <div class="lg:col-span-2 space-y-4">
        <!-- Search Bar -->
        <div>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search products by name or SKU..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <!-- Category Filter -->
        <div class="flex space-x-2 overflow-x-auto pb-2">
          <button
            @click="selectedCategory = null"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition whitespace-nowrap',
              selectedCategory === null
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300',
            ]"
          >
            All Products
          </button>
          <button
            v-for="category in categories"
            :key="category.id"
            @click="selectedCategory = category.id"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition whitespace-nowrap',
              selectedCategory === category.id
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300',
            ]"
          >
            {{ category.name }}
          </button>
        </div>

        <!-- Products Grid -->
        <div v-if="loading" class="p-8 bg-white rounded-xl">
          <LoadingSpinner />
        </div>

        <div
          v-else
          class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <button
            v-for="product in filteredProducts"
            :key="product.id"
            @click="cartStore.addItem(product)"
            class="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-primary-500 transition text-left"
          >
            <div
              class="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="product.image_url"
                :src="product.image_url"
                :alt="product.name"
                class="w-full h-full object-cover"
                @error="$event.target.style.display = 'none'"
              />
              <svg
                v-else
                class="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 class="font-semibold text-gray-900 mb-1 text-sm">
              {{ product.name }}
            </h3>
            <p class="text-xs text-gray-500 mb-2">Stock: {{ product.stock }}</p>
            <p class="text-lg font-bold text-primary-600">
              Rp {{ formatCurrency(product.price) }}
            </p>
          </button>
        </div>
      </div>

      <!-- Cart Section -->
      <div class="lg:col-span-1">
        <div
          class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-4">Shopping Cart</h2>

          <!-- Cart Items -->
          <div class="space-y-3 mb-6 max-h-64 overflow-y-auto">
            <div
              v-if="cartStore.items.length === 0"
              class="text-center py-8 text-gray-500 text-sm"
            >
              Cart is empty
            </div>

            <div
              v-for="item in cartStore.items"
              :key="item.product_id"
              class="flex items-center justify-between pb-3 border-b border-gray-200"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-900 text-sm">
                  {{ item.product_name }}
                </p>
                <p class="text-xs text-gray-500">
                  Rp {{ formatCurrency(item.price) }}
                </p>
              </div>
              <div class="flex items-center space-x-2">
                <button
                  @click="decrementQty(item)"
                  class="w-6 h-6 bg-gray-200 rounded text-gray-700 hover:bg-gray-300"
                >
                  -
                </button>
                <span class="w-8 text-center text-sm font-medium">{{
                  item.qty
                }}</span>
                <button
                  @click="incrementQty(item)"
                  class="w-6 h-6 bg-primary-600 rounded text-white hover:bg-primary-700"
                >
                  +
                </button>
                <button
                  @click="cartStore.removeItem(item.product_id)"
                  class="ml-2 text-red-600 hover:text-red-800"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Order Form -->
          <div class="space-y-4 border-t border-gray-200 pt-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Customer Name</label
              >
              <input
                v-model="orderForm.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                placeholder="Enter customer name"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Payment Method</label
              >
              <select
                v-model="orderForm.payment_type_id"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              >
                <option value="">Select Payment</option>
                <option
                  v-for="payment in payments"
                  :key="payment.id"
                  :value="payment.id"
                >
                  {{ payment.name }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Total Paid</label
              >
              <input
                v-model.number="orderForm.total_paid"
                type="number"
                required
                min="0"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                placeholder="Enter amount paid"
              />
            </div>

            <!-- Total Summary -->
            <div class="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-600">Subtotal:</span>
                <span class="font-medium"
                  >Rp {{ formatCurrency(cartStore.getTotal()) }}</span
                >
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Paid:</span>
                <span class="font-medium"
                  >Rp {{ formatCurrency(orderForm.total_paid || 0) }}</span
                >
              </div>
              <div class="flex justify-between pt-2 border-t border-gray-200">
                <span class="font-semibold text-gray-900">Change:</span>
                <span
                  :class="[
                    'font-bold',
                    getChange() < 0 ? 'text-red-600' : 'text-green-600',
                  ]"
                >
                  Rp {{ formatCurrency(Math.abs(getChange())) }}
                </span>
              </div>
            </div>

            <!-- Error Message -->
            <div
              v-if="error"
              class="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs"
            >
              {{ error }}
            </div>

            <!-- Action Buttons -->
            <div class="space-y-2">
              <button
                @click="createOrder"
                :disabled="!canCheckout || checkingOut"
                class="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="!checkingOut">Checkout</span>
                <span v-else>Processing...</span>
              </button>
              <button
                @click="cartStore.clearCart()"
                class="w-full bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useCartStore } from "@/stores/cart";
import { useRouter } from "vue-router";
import Swal from "sweetalert2";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import productService from "@/services/productService";
import categoryService from "@/services/categoryService";
import paymentService from "@/services/paymentService";
import orderService from "@/services/orderService";

const router = useRouter();
const cartStore = useCartStore();

const products = ref([]);
const categories = ref([]);
const payments = ref([]);
const selectedCategory = ref(null);
const searchQuery = ref("");
const loading = ref(true);
const checkingOut = ref(false);
const error = ref(null);

const orderForm = ref({
  name: "",
  payment_type_id: "",
  total_paid: 0,
});

const filteredProducts = computed(() => {
  let result = products.value;

  // Category filter
  if (selectedCategory.value !== null) {
    result = result.filter((p) => p.category_id === selectedCategory.value);
  }

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query)
    );
  }

  return result;
});

const canCheckout = computed(() => {
  return (
    cartStore.items.length > 0 &&
    orderForm.value.name &&
    orderForm.value.payment_type_id &&
    orderForm.value.total_paid > 0 &&
    getChange() >= 0
  );
});

onMounted(async () => {
  await loadData();
});

async function loadData() {
  try {
    loading.value = true;
    const [productsRes, categoriesRes, paymentsRes] = await Promise.all([
      productService.getAll(),
      categoryService.getAll(),
      paymentService.getAll(),
    ]);

    // Parse nested response structure
    if (productsRes.success)
      products.value = productsRes.data.products || productsRes.data;
    if (categoriesRes.success)
      categories.value = categoriesRes.data.categories || categoriesRes.data;
    if (paymentsRes.success)
      payments.value = paymentsRes.data.payments || paymentsRes.data;
  } catch (err) {
    console.error("Error loading data:", err);
  } finally {
    loading.value = false;
  }
}

function incrementQty(item) {
  const product = products.value.find((p) => p.id === item.product_id);
  if (item.qty < product.stock) {
    cartStore.updateQuantity(item.product_id, item.qty + 1);
  } else {
    Swal.fire("Error", "Stock not enough", "error");
  }
}

function decrementQty(item) {
  if (item.qty > 1) {
    cartStore.updateQuantity(item.product_id, item.qty - 1);
  } else {
    cartStore.removeItem(item.product_id);
  }
}

function getChange() {
  return orderForm.value.total_paid - cartStore.getTotal();
}

async function createOrder() {
  try {
    checkingOut.value = true;
    error.value = null;

    const orderData = {
      name: orderForm.value.name,
      payment_type_id: orderForm.value.payment_type_id,
      total_paid: orderForm.value.total_paid,
      items: cartStore.getCartItems(),
    };

    const response = await orderService.create(orderData);

    if (response.success) {
      const order = response.data[0];

      await Swal.fire({
        icon: "success",
        title: "Order Created!",
        html: `
          <div class="text-left">
            <p><strong>Receipt:</strong> ${order.receipt_code}</p>
            <p><strong>Customer:</strong> ${order.name}</p>
            <p><strong>Total:</strong> Rp ${formatCurrency(
              order.total_price
            )}</p>
            <p><strong>Paid:</strong> Rp ${formatCurrency(order.total_paid)}</p>
            <p><strong>Change:</strong> Rp ${formatCurrency(
              order.total_return
            )}</p>
          </div>
        `,
        confirmButtonText: "View Details",
      });

      // Clear cart and form
      cartStore.clearCart();
      orderForm.value = { name: "", payment_type_id: "", total_paid: 0 };

      // Navigate to order detail
      router.push(`/kasir/orders/${order.id}`);
    }
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to create order";
    Swal.fire("Error", error.value, "error");
  } finally {
    checkingOut.value = false;
  }
}

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}
</script>
