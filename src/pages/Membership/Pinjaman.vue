<template>
  <div>
    <!-- Judul Membership di luar box Pinjaman -->
    <h2 class="text-xl font-bold mb-4">Membership</h2>

    <!-- Box Pinjaman -->
    <div class="p-6 bg-white rounded-lg shadow-md">
      <h3 class="text-base font-bold text-[#0d0909] mb-4">Pinjaman</h3>

      <!-- Tabs -->
<div class="flex space-x-3 mb-10 border-b border-gray-200 pb-4">
  <button
    class="px-4 py-3 rounded border border-[#02A2DC] font-semibold"
    :class="activeTab === 'settlement' ? 'bg-[#02A2DC] text-white' : 'bg-white text-[#02A2DC]'"
    @click="activeTab = 'settlement'"
  >
    Settlement
  </button>
  <button
    class="px-4 py-3 rounded border border-[#02A2DC] font-semibold"
    :class="activeTab === 'upload' ? 'bg-[#02A2DC] text-white' : 'bg-white text-[#02A2DC]'"
    @click="activeTab = 'upload'"
  >
    Upload Potongan
  </button>
  <button
    class="px-4 py-3 rounded border border-[#02A2DC] font-semibold"
    :class="activeTab === 'pinjaman' ? 'bg-[#02A2DC] text-white' : 'bg-white text-[#02A2DC]'"
    @click="activeTab = 'pinjaman'"
  >
    Pinjaman
  </button>
</div>

      <!-- Search + Add Button -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">
        <div class="relative w-full md:w-1/3">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search"
            class="w-full p-2.5 pr-10 border border-gray-300 rounded-md focus:outline-none"
          />
          <span class="material-icons absolute right-3 top-2.5 text-gray-400">search</span>
        </div>
        <button
        class="mt-3 bg-[#02A2DC] text-white px-4 py-2 rounded-md flex items-center ml-auto"
        @click="addSettlement"
        style="width: fit-content; justify-content: center;"
        >
        <span class="material-icons mr-1">add</span>
        Add New Settlement
        </button>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-sm border border-gray-200 rounded overflow-hidden">
          <thead class="bg-[#E6F7FD] text-[#02A2DC] text-left">
            <tr>
              <th class="p-3 border">Document Number</th>
              <th class="p-3 border">MBRID</th>
              <th class="p-3 border">Nama</th>
              <th class="p-3 border">Total Amount</th>
              <th class="p-3 border">Status</th>
              <th class="p-3 border">STL Date</th>
              <th class="p-3 border">STL BY</th>
              <th class="p-3 border text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in filteredLoans" :key="index" class="hover:bg-gray-50">
              <td class="p-3 border">{{ item.docNo }}</td>
              <td class="p-3 border">{{ item.mbrid }}</td>
              <td class="p-3 border">{{ item.name }}</td>
              <td class="p-3 border">{{ formatCurrency(item.amount) }}</td>
              <td class="p-3 border">{{ item.status }}</td>
              <td class="p-3 border">{{ item.date }}</td>
              <td class="p-3 border">{{ item.BY }}</td>
              <td class="p-3 border text-center">
                <button class="text-yellow-600 mr-2 hover:text-yellow-800">
                  <span class="material-icons">edit</span>
                </button>
                <button class="text-red-600 hover:text-red-800">
                  <span class="material-icons">delete</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const loans = ref([
  { docNo: '85000000028', mbrid: '10009', name: 'Bayu', amount: 11053506, status: 'Close', date: '24-10-2024', BY: 'TRIAL' },
  { docNo: '85000000027', mbrid: '10001', name: 'Yudi', amount: 1035578, status: 'Close', date: '07-10-2024', BY: 'ISMI' },
  { docNo: '85000000028', mbrid: '10009', name: 'Bayu', amount: 11053506, status: 'Close', date: '24-10-2024', BY: 'TRIAL' },
])

const searchQuery = ref('')

const filteredLoans = computed(() => {
  return loans.value.filter(loan =>
    loan.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    loan.docNo.includes(searchQuery.value) ||
    loan.mbrid.includes(searchQuery.value)
  )
})

function formatCurrency(amount) {
  return amount.toLocaleString('id-ID')
}

function addSettlement() {
  alert('Fitur tambah settlement belum diimplementasikan.')
}
</script>