<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Categories</h1>
        <p class="text-gray-600 mt-1">Manage product categories</p>
      </div>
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
        <span>Add Category</span>
      </button>
    </div>

    <!-- Categories List -->
    <div
      class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
    >
      <div v-if="loading" class="p-8">
        <LoadingSpinner />
      </div>

      <div v-else-if="categories.length > 0" class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                ID
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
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
              v-for="category in categories"
              :key="category.id"
              class="hover:bg-gray-50"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ category.id }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ category.name }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2"
              >
                <button
                  @click="openEditModal(category)"
                  class="text-primary-600 hover:text-primary-900"
                >
                  Edit
                </button>
                <button
                  @click="deleteCategory(category.id)"
                  class="text-red-600 hover:text-red-900"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-8 text-center text-gray-500">
        No categories found. Click "Add Category" to create one.
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <Modal
      v-model="showModal"
      :title="editingCategory ? 'Edit Category' : 'Add Category'"
    >
      <form @submit.prevent="saveCategory" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Name</label
          >
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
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
import { ref, onMounted } from "vue";
import Swal from "sweetalert2";
import Modal from "@/components/Modal.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import categoryService from "@/services/categoryService";

const categories = ref([]);
const loading = ref(true);
const showModal = ref(false);
const saving = ref(false);
const error = ref(null);
const editingCategory = ref(null);

const form = ref({
  name: "",
});

onMounted(async () => {
  await loadCategories();
});

async function loadCategories() {
  try {
    loading.value = true;
    const response = await categoryService.getAll();
    if (response.success) {
      // Backend returns data in nested structure: data.categories
      categories.value = response.data.categories || response.data;
    }
  } catch (err) {
    console.error("Error loading categories:", err);
  } finally {
    loading.value = false;
  }
}

function openCreateModal() {
  editingCategory.value = null;
  form.value = { name: "" };
  showModal.value = true;
}

function openEditModal(category) {
  editingCategory.value = category;
  form.value = { ...category };
  showModal.value = true;
}

async function saveCategory() {
  try {
    saving.value = true;
    error.value = null;

    if (editingCategory.value) {
      await categoryService.update(editingCategory.value.id, form.value);
      Swal.fire("Success!", "Category updated successfully", "success");
    } else {
      await categoryService.create(form.value);
      Swal.fire("Success!", "Category created successfully", "success");
    }

    showModal.value = false;
    await loadCategories();
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to save category";
  } finally {
    saving.value = false;
  }
}

async function deleteCategory(id) {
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
      await categoryService.delete(id);
      Swal.fire("Deleted!", "Category has been deleted.", "success");
      await loadCategories();
    } catch (err) {
      Swal.fire("Error!", "Failed to delete category.", "error");
    }
  }
}
</script>
