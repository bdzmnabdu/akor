<template>
  <div>
    <!-- Judul Membership -->
    <h2 class="text-xl font-bold mb-4">Membership</h2>

    <!-- Box Pinjaman -->
    <div class="p-6 bg-white rounded-lg shadow-md">
      <h3 class="text-base font-bold text-[#0d0909] mb-4">Pinjaman</h3>

      <!-- Tabs -->
      <div class="flex space-x-3 mb-4 border-b border-gray-200 pb-4">
        <button
          class="px-4 py-2 rounded border border-[#02A2DC] font-semibold"
          :class="activeTab === 'settlement' ? 'bg-[#02A2DC] text-white' : 'bg-white text-[#02A2DC]'"
          @click="() => { activeTab = 'settlement'; showForm = false }"
        >
          Settlement
        </button>
        <button
          class="px-4 py-2 rounded border border-[#02A2DC] font-semibold"
          :class="activeTab === 'upload' ? 'bg-[#02A2DC] text-white' : 'bg-white text-[#02A2DC]'"
          @click="() => { activeTab = 'upload'; showForm = false }"
        >
          Upload Potongan
        </button>
        <button
          class="px-4 py-2 rounded border border-[#02A2DC] font-semibold"
          :class="activeTab === 'pinjaman' ? 'bg-[#02A2DC] text-white' : 'bg-white text-[#02A2DC]'"
          @click="() => { activeTab = 'pinjaman'; showForm = false }"
        >
          Pinjaman
        </button>
      </div>

      <!-- === SETTLEMENT TAB === -->
      <!-- === SETTLEMENT TAB === -->
      <div v-if="activeTab === 'settlement'">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-6 gap-3">
          <div class="relative w-full md:w-1/3">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search"
              class="w-full p-2.5 pr-10 border border-gray-300 rounded-md focus:outline-none"
            />
            <span class="material-icons absolute right-3 top-2.5 text-gray-400">search</span>
          </div>
          <div class="flex flex-col w-full md:w-auto">
            <div class="flex-1"></div>
            <div class="flex justify-end">
              <button
                class="bg-[#02A2DC] text-white px-4 py-2 rounded-md flex items-center"
                @click="showForm = true"
              >
                <span class="material-icons mr-1 text-sm">add</span>
                Add New Settlement
              </button>
            </div>
          </div>
        </div>

        <!-- Form untuk Add New Settlement -->
        <div v-if="showForm" class="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h2 class="text-xl font-semibold mb-4">Add New Settlement</h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <!-- Document Number -->
            <div>
              <label class="block text-sm font-medium mb-1">Document Number</label>
              <select class="w-full p-3 border border-gray-300 rounded-md">
                <option>Select Doc Number</option>
              </select>
            </div>
            <!-- Company -->
            <div>
              <label class="block text-sm font-medium mb-1">Company</label>
              <input type="text" class="w-full p-3 border border-gray-300 rounded-md" placeholder="Enter Company" />
            </div>
          </div>

          <!-- STL Document Number -->
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">STL Document Number</label>
            <input type="text" class="w-full p-3 border border-gray-300 rounded-md" placeholder="Enter STL Document Number" />
          </div>

          <!-- STL Amount -->
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">STL Amount</label>
            <input type="text" class="w-full p-3 border border-gray-300 rounded-md" placeholder="Enter STL Amount" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <!-- Name -->
            <div>
              <label class="block text-sm font-medium mb-1">Name</label>
              <input type="text" class="w-full p-3 border border-gray-300 rounded-md" placeholder="Enter Name" />
            </div>
            <!-- MBRID -->
            <div>
              <label class="block text-sm font-medium mb-1">MBRID</label>
              <input type="text" class="w-full p-3 border border-gray-300 rounded-md" placeholder="Enter MBRID" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <!-- STL Date -->
            <div>
              <label class="block text-sm font-medium mb-1">STL Date</label>
              <input type="text" class="w-full p-3 border border-gray-300 rounded-md" placeholder="Dd/Mm/Yy" />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-sm font-medium mb-1">Description</label>
              <textarea class="w-full p-3 border border-gray-300 rounded-md" placeholder="Add Description"></textarea>
            </div>
          </div>

          <!-- Tombol Simpan dan Batal -->
          <div class="flex justify-end gap-4 mt-4">
            <button class="bg-[#02A2DC] text-white px-6 py-2 rounded-md font-semibold">Save</button>
            <button class="ml-4 px-6 py-2 rounded-md font-semibold border border-gray-300" @click="showForm = false">Cancel</button>
          </div>
        </div>

        <!-- Tabel Settlement -->
          <div v-if="!showForm" class="overflow-x-auto">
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

      <!-- === UPLOAD POTONGAN TAB === -->
      <div v-else-if="activeTab === 'upload'">
        <div v-if="!showForm">
          <!-- Upload Table View -->
          <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-6 gap-3">
            <div class="relative w-full md:w-1/3">
              <input
                type="text"
                v-model="searchQuery"
                placeholder="Search"
                class="w-full p-2.5 pr-10 border border-gray-300 rounded-md focus:outline-none"
              />
              <span class="material-icons absolute right-3 top-2.5 text-gray-400">search</span>
            </div>
            <div class="flex gap-2 mt-3 md:mt-0 md:flex-row md:items-end">
              <button
                class="bg-[#02A2DC] text-white px-4 py-2 rounded-md flex items-center"
                @click="newTransaction"
              >
                <span class="material-icons mr-1 text-sm">add</span>
                New Transaction
              </button>
              <button
                class="bg-[#E6F7FD] text-[#02A2DC] border border-[#02A2DC] px-4 py-2 rounded-md flex items-center"
                @click="uploadData"
              >
                <span class="material-icons mr-1 text-sm">upload</span>
                Upload Data
              </button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm border border-gray-200 rounded overflow-hidden">
              <thead class="bg-[#E6F7FD] text-[#02A2DC] text-left">
                <tr>
                  <th class="p-3 border">Document Number</th>
                  <th class="p-3 border">Doc Date</th>
                  <th class="p-3 border">Description</th>
                  <th class="p-3 border">Created Info</th>
                  <th class="p-3 border">Modified Info</th>
                  <th class="p-3 border text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in filteredUploads" :key="index" class="hover:bg-gray-50">
                  <td class="p-3 border">{{ item.docNo }}</td>
                  <td class="p-3 border">{{ item.docDate }}</td>
                  <td class="p-3 border">{{ item.description }}</td>
                  <td class="p-3 border">-</td>
                  <td class="p-3 border">-</td>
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
        <div v-else>
          <!-- Tampilan Form Upload -->
          <div class="mb-6">
            <button class="text-[#02A2DC] font-semibold mb-4 flex items-center" @click="showForm = false">
              <span class="material-icons mr-2">arrow_back</span> Add New Transaction
            </button>
            <div class="flex justify-end gap-2 mb-6">
              <button class="bg-[#02A2DC] text-white px-6 py-2 rounded">Save</button>
              <button class="border border-[#02A2DC] text-[#02A2DC] px-6 py-2 rounded" @click="showForm = false">Cancel</button>
            </div>
            <!-- Bagian untuk Company dan TXN Date -->
            <div class="flex gap-6 mb-4">
              <div class="w-1/2">
                <label class="block text-sm font-medium mb-1">Company</label>
                <select class="w-full border border-gray-300 p-3 rounded-md">
                  <option>Select Company</option>
                </select>
              </div>
              <div class="w-1/2">
                <label class="block text-sm font-medium mb-1">TXN Date</label>
                <input type="date" class="w-full border border-gray-300 p-3 rounded-md" />
              </div>
            </div>
            <div class="flex gap-6 mb-4">
              <div class="w-1/2">
                <label class="block text-sm font-medium mb-1">Description</label>
                <textarea class="w-full border border-gray-300 p-3 rounded-md" placeholder="Add Description"></textarea>
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-md border border-gray-300">
              <h4 class="font-semibold text-sm mb-2">Detail Transaction</h4>
              <div class="mb-3">
                <input
                  type="text"
                  placeholder="Search"
                  class="border border-gray-300 rounded-md p-2 w-full md:w-1/3"
                />
                <div class="flex justify-end">
                  <button class="mt-2 bg-[#02A2DC] text-white px-4 py-2 rounded-md flex items-center"
                    style="display: flex; align-items: center;">
                    <span class="material-icons mr-1 text-sm">add</span>
                    Add New Detail
                  </button>
                </div>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-sm border border-gray-200 rounded overflow-hidden">
                  <thead class="bg-[#02A2DC] text-white">
                    <tr>
                      <th class="p-3 border">Loan Doc Number</th>
                      <th class="p-3 border">MBR ID</th>
                      <th class="p-3 border">Name</th>
                      <th class="p-3 border">Pay Method</th>
                      <th class="p-3 border">Pokok</th>
                      <th class="p-3 border">Jasa</th>
                      <th class="p-3 border">Amount</th>
                      <th class="p-3 border">Description</th>
                      <th class="p-3 border text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="index in 3" :key="index" class="bg-white border hover:bg-gray-50">
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
                      <td class="p-3 border">-</td>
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
        </div>
      </div>

      <!-- === PINJAMAN TAB === -->
      <div v-else>
        <p class="mb-4 text-gray-500 italic">Belum ada tampilan Pinjaman.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('settlement')
const searchQuery = ref('')
const showForm = ref(false)

// Settlement Data
const loans = ref([
  { docNo: '85000000028', mbrid: '10009', name: 'Bayu', amount: 11053506, status: 'Close', date: '24-10-2024', BY: 'TRIAL' },
  { docNo: '85000000027', mbrid: '10001', name: 'Yudi', amount: 1035578, status: 'Close', date: '07-10-2024', BY: 'ISMI' },
  { docNo: '85000000028', mbrid: '10009', name: 'Bayu', amount: 11053506, status: 'Close', date: '24-10-2024', BY: 'TRIAL' },
])

const filteredLoans = computed(() => {
  return loans.value.filter(loan =>
    loan.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    loan.docNo.includes(searchQuery.value) ||
    loan.mbrid.includes(searchQuery.value)
  )
})

function addSettlement() {
  showForm.value = true
}

// Upload Potongan Data
const uploads = ref([
  { docNo: '54000000161', docDate: '24-10-2024', description: 'Pembayaran Angsuran' },
  { docNo: '54000000160', docDate: '24-10-2024', description: 'Pembayaran Angsuran' },
  { docNo: '54000000159', docDate: '24-10-2024', description: 'Pembayaran Angsuran' },
])

const filteredUploads = computed(() => {
  return uploads.value.filter(item =>
    item.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    item.docNo.includes(searchQuery.value)
  )
})

function newTransaction() {
  showForm.value = true
}

function uploadData() {
  alert('Fitur upload data belum diimplementasikan.')
}

function formatCurrency(amount) {
  return amount.toLocaleString('id-ID')
}
</script>