import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const routes = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login.vue"),
    meta: { guest: true },
  },
  {
    path: "/",
    component: () => import("@/layouts/DashboardLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        redirect: (to) => {
          const authStore = useAuthStore();
          return authStore.isAdmin ? "/admin/dashboard" : "/kasir/pos";
        },
      },
      // Admin routes
      {
        path: "/admin/dashboard",
        name: "AdminDashboard",
        component: () => import("@/views/admin/Dashboard.vue"),
        meta: { requiresAuth: true, role: "admin" },
      },
      {
        path: "/admin/users",
        name: "Users",
        component: () => import("@/views/admin/Users.vue"),
        meta: { requiresAuth: true, role: "admin" },
      },
      {
        path: "/admin/categories",
        name: "Categories",
        component: () => import("@/views/admin/Categories.vue"),
        meta: { requiresAuth: true, role: "admin" },
      },
      {
        path: "/admin/products",
        name: "Products",
        component: () => import("@/views/admin/Products.vue"),
        meta: { requiresAuth: true, role: "admin" },
      },
      {
        path: "/admin/payments",
        name: "Payments",
        component: () => import("@/views/admin/Payments.vue"),
        meta: { requiresAuth: true, role: "admin" },
      },
      {
        path: "/admin/orders",
        name: "AllOrders",
        component: () => import("@/views/admin/AllOrders.vue"),
        meta: { requiresAuth: true, role: "admin" },
      },
      // Kasir routes
      {
        path: "/kasir/pos",
        name: "POS",
        component: () => import("@/views/kasir/POS.vue"),
        meta: { requiresAuth: true, role: ["admin", "kasir"] },
      },
      {
        path: "/kasir/orders",
        name: "MyOrders",
        component: () => import("@/views/kasir/MyOrders.vue"),
        meta: { requiresAuth: true, role: ["admin", "kasir"] },
      },
      {
        path: "/kasir/orders/:id",
        name: "OrderDetail",
        component: () => import("@/views/kasir/OrderDetail.vue"),
        meta: { requiresAuth: true, role: ["admin", "kasir"] },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/login",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const isAuthenticated = authStore.isAuthenticated;
  const userRole = authStore.user?.role;

  // Check if route requires authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/login");
    return;
  }

  // Redirect authenticated users away from login
  if (to.meta.guest && isAuthenticated) {
    next(userRole === "admin" ? "/admin/dashboard" : "/kasir/pos");
    return;
  }

  // Check role-based access
  if (to.meta.role) {
    const allowedRoles = Array.isArray(to.meta.role)
      ? to.meta.role
      : [to.meta.role];

    if (!allowedRoles.includes(userRole)) {
      // Redirect to appropriate dashboard based on role
      next(userRole === "admin" ? "/admin/dashboard" : "/kasir/pos");
      return;
    }
  }

  next();
});

export default router;
