<template>
  <div class="space-y-6">
    <!-- Back Button -->
    <button
      @click="$router.back()"
      class="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition"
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
          d="M10 19l-7-7m0 0l7-7m-7 7h18"
        />
      </svg>
      <span>Back</span>
    </button>

    <div v-if="loading" class="p-8 bg-white rounded-xl">
      <LoadingSpinner />
    </div>

    <div v-else-if="order" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Order Details -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Order Info Card -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Order Details</h2>

          <div class="grid grid-cols-2 gap-6">
            <div>
              <p class="text-sm text-gray-500 mb-1">Receipt Code</p>
              <p class="text-lg font-semibold text-primary-600">
                {{ order.receipt_code }}
              </p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Date</p>
              <p class="text-lg font-medium text-gray-900">
                {{ formatDate(order.created_at) }}
              </p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Customer Name</p>
              <p class="text-lg font-medium text-gray-900">{{ order.name }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Payment Method</p>
              <p class="text-lg font-medium text-gray-900">
                {{ order.payment?.name || "N/A" }}
              </p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Served By</p>
              <p class="text-lg font-medium text-gray-900">
                {{ order.user?.name || "N/A" }}
              </p>
            </div>
          </div>
        </div>

        <!-- Order Items -->
        <div
          class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
        >
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">Order Items</h3>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Product
                  </th>
                  <th
                    class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Quantity
                  </th>
                  <th
                    class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Price
                  </th>
                  <th
                    class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Total
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="item in order.order_products" :key="item.id">
                  <td class="px-6 py-4 text-sm font-medium text-gray-900">
                    {{ item.product?.name || "N/A" }}
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600 text-center">
                    {{ item.qty }}
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600 text-right">
                    Rp {{ formatCurrency(item.total_price / item.qty) }}
                  </td>
                  <td
                    class="px-6 py-4 text-sm font-semibold text-gray-900 text-right"
                  >
                    Rp {{ formatCurrency(item.total_price) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Payment Summary -->
      <div class="lg:col-span-1">
        <div
          class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-4">
            Payment Summary
          </h3>

          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-sm">
              <span class="text-gray-600">Subtotal</span>
              <span class="font-medium text-gray-900"
                >Rp {{ formatCurrency(order.total_price) }}</span
              >
            </div>

            <div class="flex justify-between pt-3 border-t border-gray-200">
              <span class="font-semibold text-gray-900">Total</span>
              <span class="text-xl font-bold text-primary-600"
                >Rp {{ formatCurrency(order.total_price) }}</span
              >
            </div>

            <div
              class="flex justify-between text-sm pt-3 border-t border-gray-200"
            >
              <span class="text-gray-600">Amount Paid</span>
              <span class="font-medium text-gray-900"
                >Rp {{ formatCurrency(order.total_paid) }}</span
              >
            </div>

            <div class="flex justify-between text-sm">
              <span class="text-gray-600">Change</span>
              <span class="font-medium text-green-600"
                >Rp {{ formatCurrency(order.total_return) }}</span
              >
            </div>
          </div>

          <button
            @click="printReceipt"
            class="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition flex items-center justify-center space-x-2"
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
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            <span>Print Receipt</span>
          </button>
        </div>
      </div>
    </div>

    <div v-else class="p-8 bg-white rounded-xl text-center text-gray-500">
      Order not found
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import Swal from "sweetalert2";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import orderService from "@/services/orderService";

const route = useRoute();
const order = ref(null);
const loading = ref(true);

onMounted(async () => {
  await loadOrder();
});

async function loadOrder() {
  try {
    loading.value = true;
    const response = await orderService.getOne(route.params.id);
    if (response.success) {
      order.value = response.data[0];
    }
  } catch (err) {
    console.error("Error loading order:", err);
    Swal.fire("Error", "Failed to load order details", "error");
  } finally {
    loading.value = false;
  }
}

function printReceipt() {
  window.print();
}

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
</script>
