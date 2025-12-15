<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div class="flex-1">
        <h1 class="text-3xl font-bold text-gray-900">Products</h1>
        <p class="text-gray-600 mt-1">Manage product inventory</p>
      </div>
      <div class="flex items-center space-x-3">
        <select
          v-model="selectedCategory"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Categories</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
        <button
          @click="openCreateModal"
          class="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>Add Product</span>
        </button>
      </div>
    </div>

    <!-- Products Grid -->
    <div v-if="loading" class="p-8 bg-white rounded-xl">
      <LoadingSpinner />
    </div>

    <div
      v-else-if="filteredProducts.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
      >
        <div
          class="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden"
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
            class="w-16 h-16 text-gray-400"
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
        <div class="p-4">
          <div class="flex items-start justify-between mb-2">
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">{{ product.name }}</h3>
              <p class="text-xs text-gray-500">SKU: {{ product.sku }}</p>
              <p class="text-xs text-gray-500">{{ product.category?.name }}</p>
            </div>
          </div>
          <div class="flex items-center justify-between mt-3">
            <div>
              <p class="text-lg font-bold text-primary-600">
                Rp {{ formatCurrency(product.price) }}
              </p>
              <p class="text-sm text-gray-600">Stock: {{ product.stock }}</p>
            </div>
          </div>
          <div class="flex space-x-2 mt-4">
            <button
              @click="openEditModal(product)"
              class="flex-1 px-3 py-2 text-sm text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition"
            >
              Edit
            </button>
            <button
              @click="deleteProduct(product.id)"
              class="flex-1 px-3 py-2 text-sm text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="p-8 bg-white rounded-xl text-center text-gray-500">
      No products found. Click "Add Product" to create one.
    </div>

    <!-- Create/Edit Modal -->
    <Modal
      v-model="showModal"
      :title="editingProduct ? 'Edit Product' : 'Add Product'"
    >
      <form @submit.prevent="saveProduct" class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >SKU</label
            >
            <input
              v-model="form.sku"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Category</label
            >
            <select
              v-model="form.category_id"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select Category</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Product Name</label
          >
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Price</label
            >
            <input
              v-model.number="form.price"
              type="number"
              required
              min="0"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Stock</label
            >
            <input
              v-model.number="form.stock"
              type="number"
              required
              min="0"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Product Image</label
          >
          <input
            @change="handleImageUpload"
            type="file"
            accept="image/*"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <p v-if="editingProduct" class="text-xs text-gray-500 mt-1">
            Current image: {{ editingProduct.image || "No image" }}
          </p>
        </div>

        <div
          v-if="error"
          class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm"
        >
          {{ error }}
        </div>

        <div class="flex justify-end space-x-3">
          <button
            type="button"
            @click="showModal = false"
            class="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="saving"
            class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
          >
            {{ saving ? "Saving..." : "Save" }}
          </button>
        </div>
      </form>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import Swal from "sweetalert2";
import Modal from "@/components/Modal.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import productService from "@/services/productService";
import categoryService from "@/services/categoryService";

const products = ref([]);
const categories = ref([]);
const loading = ref(true);
const showModal = ref(false);
const saving = ref(false);
const error = ref(null);
const editingProduct = ref(null);
const selectedCategory = ref("");

const form = ref({
  sku: "",
  name: "",
  price: 0,
  stock: 0,
  category_id: "",
  image: null,
});

// Filter products by selected category
const filteredProducts = computed(() => {
  if (!selectedCategory.value) {
    return products.value;
  }
  return products.value.filter(
    (product) => product.category_id === selectedCategory.value
  );
});

onMounted(async () => {
  await Promise.all([loadProducts(), loadCategories()]);
});

async function loadProducts() {
  try {
    loading.value = true;
    const response = await productService.getAll();
    if (response.success) {
      // Backend returns data in nested structure: data.products
      products.value = response.data.products || response.data;
    }
  } catch (err) {
    console.error("Error loading products:", err);
  } finally {
    loading.value = false;
  }
}

async function loadCategories() {
  try {
    const response = await categoryService.getAll();
    if (response.success) {
      // Backend returns data in nested structure: data.categories
      categories.value = response.data.categories || response.data;
    }
  } catch (err) {
    console.error("Error loading categories:", err);
  }
}

function openCreateModal() {
  editingProduct.value = null;
  form.value = {
    sku: "",
    name: "",
    price: 0,
    stock: 0,
    category_id: "",
    image: null,
  };
  showModal.value = true;
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    form.value.image = file;
  }
}

function openEditModal(product) {
  editingProduct.value = product;
  form.value = {
    sku: product.sku,
    name: product.name,
    price: product.price,
    stock: product.stock,
    category_id: product.category_id,
    image: null,
  };
  showModal.value = true;
}

async function saveProduct() {
  try {
    saving.value = true;
    error.value = null;

    // Create FormData for file upload
    const formData = new FormData();
    formData.append("sku", form.value.sku);
    formData.append("name", form.value.name);
    formData.append("price", form.value.price);
    formData.append("stock", form.value.stock);
    formData.append("category_id", form.value.category_id);
    if (form.value.image) {
      formData.append("image", form.value.image);
    }

    if (editingProduct.value) {
      await productService.update(editingProduct.value.id, formData);
      Swal.fire("Success!", "Product updated successfully", "success");
    } else {
      await productService.create(formData);
      Swal.fire("Success!", "Product created successfully", "success");
    }

    showModal.value = false;
    await loadProducts();
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to save product";
  } finally {
    saving.value = false;
  }
}

async function deleteProduct(id) {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    try {
      await productService.delete(id);
      Swal.fire("Deleted!", "Product has been deleted.", "success");
      await loadProducts();
    } catch (err) {
      Swal.fire("Error!", "Failed to delete product.", "error");
    }
  }
}

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}
</script>
