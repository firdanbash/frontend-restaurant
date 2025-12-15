<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Orders</h1>
      <p class="text-gray-600 mt-1">View and manage all orders</p>
    </div>

    <!-- Search & Filters -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <!-- Search -->
        <div class="md:col-span-2">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by receipt code or customer name..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <!-- Payment Filter -->
        <div>
          <select
            v-model="filterPayment"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Payments</option>
            <option
              v-for="payment in payments"
              :key="payment.id"
              :value="payment.id"
            >
              {{ payment.name }}
            </option>
          </select>
        </div>

        <!-- Sort -->
        <div>
          <select
            v-model="sortBy"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="date-desc">Latest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="price-desc">Highest Price</option>
            <option value="price-asc">Lowest Price</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Orders List -->
    <div
      class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
    >
      <div v-if="loading" class="p-8">
        <LoadingSpinner />
      </div>

      <div v-else-if="filteredOrders.length > 0" class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Receipt Code
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Customer
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Kasir
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Total Price
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Total Paid
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Payment
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Date
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="order in filteredOrders"
              :key="order.id"
              class="hover:bg-gray-50"
            >
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ order.receipt_code }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ order.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ order.user?.name || "N/A" }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900"
              >
                Rp {{ formatCurrency(order.total_price) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                Rp {{ formatCurrency(order.total_paid) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ order.payment?.name || "N/A" }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ formatDate(order.created_at) }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
              >
                <router-link
                  :to="`/kasir/orders/${order.id}`"
                  class="text-primary-600 hover:text-primary-900"
                >
                  View Details
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-8 text-center text-gray-500">
        No orders found matching your criteria.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import orderService from "@/services/orderService";
import paymentService from "@/services/paymentService";

const orders = ref([]);
const payments = ref([]);
const loading = ref(true);
const searchQuery = ref("");
const filterPayment = ref("");
const sortBy = ref("date-desc");

onMounted(async () => {
  await Promise.all([loadOrders(), loadPayments()]);
});

async function loadOrders() {
  try {
    loading.value = true;
    const response = await orderService.getAll();
    if (response.success) {
      orders.value = response.data.orders || response.data;
    }
  } catch (err) {
    console.error("Error loading orders:", err);
  } finally {
    loading.value = false;
  }
}

async function loadPayments() {
  try {
    const response = await paymentService.getAll();
    if (response.success) {
      payments.value = response.data.payments || response.data;
    }
  } catch (err) {
    console.error("Error loading payments:", err);
  }
}

// Filtered and sorted orders
const filteredOrders = computed(() => {
  let result = [...orders.value];

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (order) =>
        order.receipt_code.toLowerCase().includes(query) ||
        order.name.toLowerCase().includes(query)
    );
  }

  // Payment filter
  if (filterPayment.value) {
    result = result.filter(
      (order) => order.payment_type_id === filterPayment.value
    );
  }

  // Sorting
  result.sort((a, b) => {
    switch (sortBy.value) {
      case "date-desc":
        return new Date(b.created_at) - new Date(a.created_at);
      case "date-asc":
        return new Date(a.created_at) - new Date(b.created_at);
      case "price-desc":
        return b.total_price - a.total_price;
      case "price-asc":
        return a.total_price - b.total_price;
      default:
        return 0;
    }
  });

  return result;
});

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
</script>
