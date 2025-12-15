<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Users Management</h1>
        <p class="text-gray-600 mt-1">Manage system users</p>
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
        <span>Add User</span>
      </button>
    </div>

    <!-- Users List -->
    <div
      class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
    >
      <div v-if="loading" class="p-8">
        <LoadingSpinner />
      </div>

      <div v-else-if="users.length > 0" class="overflow-x-auto">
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
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Email
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Role
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ user.id }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ user.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ user.email }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'px-2 py-1 text-xs font-medium rounded-full',
                    user.role === 'admin'
                      ? 'bg-primary-100 text-primary-800'
                      : 'bg-secondary-100 text-secondary-800',
                  ]"
                >
                  {{ user.role }}
                </span>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2"
              >
                <button
                  @click="openEditModal(user)"
                  class="text-primary-600 hover:text-primary-900"
                >
                  Edit
                </button>
                <button
                  @click="deleteUser(user.id)"
                  class="text-red-600 hover:text-red-900"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-8 text-center text-gray-500">No users found.</div>
    </div>

    <!-- Create/Edit Modal -->
    <Modal v-model="showModal" :title="editingUser ? 'Edit User' : 'Add User'">
      <form @submit.prevent="saveUser" class="space-y-4">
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

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Email</label
          >
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Role</label
          >
          <select
            v-model="form.role"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="kasir">Kasir</option>
          </select>
        </div>

        <div v-if="!editingUser">
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Password</label
          >
          <input
            v-model="form.password"
            type="password"
            :required="!editingUser"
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
import userService from "@/services/userService";

const users = ref([]);
const loading = ref(true);
const showModal = ref(false);
const saving = ref(false);
const error = ref(null);
const editingUser = ref(null);

const form = ref({
  name: "",
  email: "",
  role: "",
  password: "",
});

onMounted(async () => {
  await loadUsers();
});

async function loadUsers() {
  try {
    loading.value = true;
    const response = await userService.getAll();
    if (response.success) {
      // Backend returns data in nested structure: data.users
      users.value = response.data.users || response.data;
    }
  } catch (err) {
    console.error("Error loading users:", err);
  } finally {
    loading.value = false;
  }
}

function openCreateModal() {
  editingUser.value = null;
  form.value = { name: "", email: "", role: "", password: "" };
  showModal.value = true;
}

function openEditModal(user) {
  editingUser.value = user;
  form.value = {
    name: user.name,
    email: user.email,
    role: user.role,
    password: "",
  };
  showModal.value = true;
}

async function saveUser() {
  try {
    saving.value = true;
    error.value = null;

    const data = { ...form.value };
    if (editingUser.value && !data.password) {
      delete data.password;
    }

    if (editingUser.value) {
      await userService.update(editingUser.value.id, data);
      Swal.fire("Success!", "User updated successfully", "success");
    } else {
      await userService.create(data);
      Swal.fire("Success!", "User created successfully", "success");
    }

    showModal.value = false;
    await loadUsers();
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to save user";
  } finally {
    saving.value = false;
  }
}

async function deleteUser(id) {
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
      await userService.delete(id);
      Swal.fire("Deleted!", "User has been deleted.", "success");
      await loadUsers();
    } catch (err) {
      Swal.fire("Error!", "Failed to delete user.", "error");
    }
  }
}
</script>
