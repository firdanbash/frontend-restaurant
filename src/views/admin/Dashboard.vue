<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p class="text-gray-600 mt-1">
        Welcome back, {{ authStore.user?.name }}!
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        class="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Total Products</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.totalProducts }}
            </p>
            <p class="text-xs text-gray-500 mt-1">
              {{ stats.lowStockCount }} low stock
            </p>
          </div>
          <div
            class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
        </div>
      </div>

      <div
        class="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Total Orders</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.totalOrders }}
            </p>
            <p class="text-xs text-green-600 mt-1">
              {{ stats.ordersToday }} today
            </p>
          </div>
          <div
            class="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 text-secondary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div
        class="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Total Users</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.totalUsers }}
            </p>
            <p class="text-xs text-gray-500 mt-1">
              {{ stats.adminCount }} admin, {{ stats.kasirCount }} kasir
            </p>
          </div>
          <div
            class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div
        class="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Total Revenue</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              Rp {{ formatCurrency(stats.totalRevenue) }}
            </p>
            <p class="text-xs text-green-600 mt-1">
              Rp {{ formatCurrency(stats.revenueToday) }} today
            </p>
          </div>
          <div
            class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Revenue Chart -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">
          Revenue Last 7 Days
        </h2>
        <div class="h-64">
          <Line
            v-if="!loading"
            :data="revenueChartData"
            :options="chartOptions"
          />
        </div>
      </div>

      <!-- Sales by Payment Method -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">
          Sales by Payment Method
        </h2>
        <div class="h-64">
          <Doughnut
            v-if="!loading"
            :data="paymentChartData"
            :options="doughnutOptions"
          />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Recent Orders -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200">
        <div
          class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
        >
          <h2 class="text-lg font-semibold text-gray-900">Recent Orders</h2>
          <router-link
            to="/admin/orders"
            class="text-sm text-primary-600 hover:text-primary-700"
          >
            View All →
          </router-link>
        </div>

        <div v-if="loading" class="p-8">
          <LoadingSpinner />
        </div>

        <div v-else-if="recentOrders.length > 0">
          <div class="divide-y divide-gray-200">
            <div
              v-for="order in recentOrders.slice(0, 5)"
              :key="order.id"
              class="px-6 py-4 hover:bg-gray-50 transition"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">
                    {{ order.receipt_code }}
                  </p>
                  <p class="text-xs text-gray-500 mt-1">
                    {{ order.name }} • {{ formatDate(order.created_at) }}
                  </p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-semibold text-gray-900">
                    Rp {{ formatCurrency(order.total_price) }}
                  </p>
                  <p class="text-xs text-gray-500 mt-1">
                    {{ order.payment?.name || "N/A" }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="p-8 text-center text-gray-500">No orders yet</div>
      </div>

      <!-- Low Stock Products -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200">
        <div
          class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
        >
          <h2 class="text-lg font-semibold text-gray-900">
            Low Stock Products
          </h2>
          <router-link
            to="/admin/products"
            class="text-sm text-primary-600 hover:text-primary-700"
          >
            View All →
          </router-link>
        </div>

        <div v-if="loading" class="p-8">
          <LoadingSpinner />
        </div>

        <div v-else-if="lowStockProducts.length > 0">
          <div class="divide-y divide-gray-200">
            <div
              v-for="product in lowStockProducts.slice(0, 5)"
              :key="product.id"
              class="px-6 py-4 hover:bg-gray-50 transition"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">
                    {{ product.name }}
                  </p>
                  <p class="text-xs text-gray-500 mt-1">
                    SKU: {{ product.sku }}
                  </p>
                </div>
                <div class="text-right">
                  <span
                    :class="[
                      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                      product.stock <= 5
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800',
                    ]"
                  >
                    Stock: {{ product.stock }}
                  </span>
                  <p class="text-xs text-gray-500 mt-1">
                    {{ product.category?.name || "N/A" }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="p-8 text-center text-gray-500">
          All products have sufficient stock
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/stores/auth";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import orderService from "@/services/orderService";
import productService from "@/services/productService";
import userService from "@/services/userService";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Doughnut } from "vue-chartjs";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const authStore = useAuthStore();
const loading = ref(true);
const recentOrders = ref([]);
const lowStockProducts = ref([]);
const stats = ref({
  totalProducts: 0,
  totalOrders: 0,
  totalUsers: 0,
  totalRevenue: 0,
  ordersToday: 0,
  revenueToday: 0,
  lowStockCount: 0,
  adminCount: 0,
  kasirCount: 0,
});

const revenueChartData = ref({
  labels: [],
  datasets: [
    {
      label: "Revenue (Rp)",
      data: [],
      borderColor: "#8b5cf6",
      backgroundColor: "rgba(139, 92, 246, 0.1)",
      tension: 0.4,
      fill: true,
    },
  ],
});

const paymentChartData = ref({
  labels: [],
  datasets: [
    {
      data: [],
      backgroundColor: ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"],
    },
  ],
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: "top",
    },
    tooltip: {
      callbacks: {
        label: function (context) {
          let label = context.dataset.label || "";
          if (label) {
            label += ": ";
          }
          label += "Rp " + context.parsed.y.toLocaleString("id-ID");
          return label;
        },
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function (value) {
          if (value >= 1000000) {
            return "Rp " + (value / 1000000).toFixed(1) + "M";
          } else if (value >= 1000) {
            return "Rp " + (value / 1000).toFixed(0) + "K";
          }
          return "Rp " + value;
        },
      },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
    },
    tooltip: {
      callbacks: {
        label: function (context) {
          let label = context.label || "";
          if (label) {
            label += ": ";
          }
          label += "Rp " + context.parsed.toLocaleString("id-ID");
          return label;
        },
      },
    },
  },
};

onMounted(async () => {
  await loadDashboardData();
});

async function loadDashboardData() {
  try {
    loading.value = true;

    const [ordersRes, productsRes, usersRes] = await Promise.all([
      orderService.getAll(),
      productService.getAll(),
      userService.getAll(),
    ]);

    // Parse Orders
    if (ordersRes.success) {
      const orders = ordersRes.data.orders || ordersRes.data;
      recentOrders.value = orders;
      stats.value.totalOrders = orders.length;
      stats.value.totalRevenue = orders.reduce(
        (sum, order) => sum + order.total_price,
        0
      );

      // Calculate today's stats
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayOrders = orders.filter(
        (order) => new Date(order.created_at) >= today
      );
      stats.value.ordersToday = todayOrders.length;
      stats.value.revenueToday = todayOrders.reduce(
        (sum, order) => sum + order.total_price,
        0
      );

      // Prepare revenue chart data (last 7 days)
      prepareRevenueChart(orders);

      // Prepare payment method chart
      preparePaymentChart(orders);
    }

    // Parse Products
    if (productsRes.success) {
      const products = productsRes.data.products || productsRes.data;
      stats.value.totalProducts = products.length;

      // Low stock products (stock <= 10)
      lowStockProducts.value = products
        .filter((p) => p.stock <= 10)
        .sort((a, b) => a.stock - b.stock);
      stats.value.lowStockCount = lowStockProducts.value.length;
    }

    // Parse Users
    if (usersRes.success) {
      const users = usersRes.data.users || usersRes.data;
      stats.value.totalUsers = users.length;
      stats.value.adminCount = users.filter((u) => u.role === "admin").length;
      stats.value.kasirCount = users.filter((u) => u.role === "kasir").length;
    }
  } catch (error) {
    console.error("Error loading dashboard:", error);
  } finally {
    loading.value = false;
  }
}

function prepareRevenueChart(orders) {
  const last7Days = [];
  const revenueByDay = {};

  // Generate last 7 days
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    last7Days.push(dateStr);
    revenueByDay[dateStr] = 0;
  }

  // Calculate revenue per day
  orders.forEach((order) => {
    const orderDate = new Date(order.created_at).toISOString().split("T")[0];
    if (revenueByDay.hasOwnProperty(orderDate)) {
      revenueByDay[orderDate] += order.total_price;
    }
  });

  revenueChartData.value.labels = last7Days.map((date) => {
    const d = new Date(date);
    return d.toLocaleDateString("id-ID", { month: "short", day: "numeric" });
  });
  revenueChartData.value.datasets[0].data = last7Days.map(
    (date) => revenueByDay[date]
  );
}

function preparePaymentChart(orders) {
  const paymentStats = {};

  orders.forEach((order) => {
    const paymentName = order.payment?.name || "Unknown";
    paymentStats[paymentName] =
      (paymentStats[paymentName] || 0) + order.total_price;
  });

  paymentChartData.value.labels = Object.keys(paymentStats);
  paymentChartData.value.datasets[0].data = Object.values(paymentStats);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("id-ID", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
</script>
