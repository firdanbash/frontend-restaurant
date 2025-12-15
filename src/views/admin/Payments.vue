<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Payment Methods</h1>
        <p class="text-gray-600 mt-1">Manage payment methods</p>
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
        <span>Add Payment Method</span>
      </button>
    </div>

    <!-- Payments List -->
    <div
      class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
    >
      <div v-if="loading" class="p-8">
        <LoadingSpinner />
      </div>

      <div v-else-if="payments.length > 0" class="overflow-x-auto">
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
                Logo
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Type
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
              v-for="payment in payments"
              :key="payment.id"
              class="hover:bg-gray-50"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ payment.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div
                  class="w-16 h-16 rounded-lg border-2 border-gray-200 bg-white flex items-center justify-center p-2 overflow-hidden"
                >
                  <img
                    v-if="payment.logo_url"
                    :src="payment.logo_url"
                    :alt="payment.name"
                    class="w-full h-full object-contain"
                    style="display: block"
                    @error="hideImage"
                  />
                  <div
                    v-else
                    :class="[
                      'w-full h-full rounded flex items-center justify-center font-semibold text-white text-lg',
                      payment.type === 'cash' ? 'bg-green-500' : 'bg-blue-500',
                    ]"
                  >
                    {{ payment.name.charAt(0).toUpperCase() }}
                  </div>
                </div>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ payment.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                <span
                  :class="[
                    'px-2 py-1 text-xs font-medium rounded-full',
                    payment.type === 'cash'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800',
                  ]"
                >
                  {{ payment.type || "-" }}
                </span>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2"
              >
                <button
                  @click="openEditModal(payment)"
                  class="text-primary-600 hover:text-primary-900"
                >
                  Edit
                </button>
                <button
                  @click="deletePayment(payment.id)"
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
        No payment methods found.
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <Modal
      v-model="showModal"
      :title="editingPayment ? 'Edit Payment Method' : 'Add Payment Method'"
    >
      <form @submit.prevent="savePayment" class="space-y-4">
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
            >Type</label
          >
          <select
            v-model="form.type"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select Type</option>
            <option value="cash">Cash</option>
            <option value="transfer">Transfer</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Logo</label
          >
          <input
            @change="handleImageUpload"
            type="file"
            accept="image/*"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <p v-if="editingPayment" class="text-xs text-gray-500 mt-1">
            Current logo: {{ editingPayment.logo || "No logo" }}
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
import { ref, onMounted } from "vue";
import Swal from "sweetalert2";
import Modal from "@/components/Modal.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import paymentService from "@/services/paymentService";

const payments = ref([]);
const loading = ref(true);
const showModal = ref(false);
const saving = ref(false);
const error = ref(null);
const editingPayment = ref(null);

const form = ref({
  name: "",
  type: "",
  logo: null,
});

onMounted(async () => {
  await loadPayments();
});

async function loadPayments() {
  try {
    loading.value = true;
    const response = await paymentService.getAll();
    if (response.success) {
      // Backend returns data in nested structure: data.payments
      payments.value = response.data.payments || response.data;
    }
  } catch (err) {
    console.error("Error loading payments:", err);
  } finally {
    loading.value = false;
  }
}

function openCreateModal() {
  editingPayment.value = null;
  form.value = { name: "", type: "", logo: null };
  showModal.value = true;
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    form.value.logo = file;
  }
}

function openEditModal(payment) {
  editingPayment.value = payment;
  form.value = { name: payment.name, type: payment.type, logo: null };
  showModal.value = true;
}

async function savePayment() {
  try {
    saving.value = true;
    error.value = null;

    // Create FormData for file upload
    const formData = new FormData();
    formData.append("name", form.value.name);
    formData.append("type", form.value.type);
    if (form.value.logo) {
      formData.append("logo", form.value.logo);
    }

    if (editingPayment.value) {
      // For update, add _method for PUT
      formData.append("_method", "PUT");
      await paymentService.update(editingPayment.value.id, formData);
      Swal.fire("Success!", "Payment method updated successfully", "success");
    } else {
      await paymentService.create(formData);
      Swal.fire("Success!", "Payment method created successfully", "success");
    }

    showModal.value = false;
    await loadPayments();
  } catch (err) {
    error.value =
      err.response?.data?.message || "Failed to save payment method";
  } finally {
    saving.value = false;
  }
}

function hideImage(event) {
  event.target.style.display = "none";
}

async function deletePayment(id) {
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
      await paymentService.delete(id);
      Swal.fire("Deleted!", "Payment method has been deleted.", "success");
      await loadPayments();
    } catch (err) {
      Swal.fire("Error!", "Failed to delete payment method.", "error");
    }
  }
}
</script>
