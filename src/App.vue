<template>
  <div class="flex flex-col h-screen">
    <!-- Header hanya tampil jika bukan di halaman login -->
    <Header v-if="$route.path !== '/login'" />

    <div class="flex flex-1">
      <!-- Sidebar hanya tampil jika bukan di halaman login -->
      <Sidebar v-if="$route.path !== '/login'" />

      <!-- Konten utama -->
      <div class="flex-1 flex flex-col">
        <!-- Search bar & profil pengguna hanya tampil jika bukan di halaman login -->
        <div
          v-if="$route.path !== '/login'"
          class="flex items-center justify-between bg-white p-4 shadow-md border-b border-gray-200"
        >
          <!-- Search Bar di kiri -->
          <div
            class="flex items-center w-full max-w-xl border border-gray-300 rounded-md p-1/2"
            style="background-color: #F3F3F3;"
          >
            <input
              type="text"
              placeholder="search here..."
              class="w-full p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md bg-transparent"
            />
            <!-- Ikon Search di kanan -->
            <span class="material-icons text-gray-600 ml-2">search</span>
          </div>

          <!-- Profil Pengguna di kanan -->
          <div class="flex items-center space-x-4">
            <button
              class="rounded-full p-2 text-gray-600 flex items-center justify-center"
              style="background-color: #F3F3F3;"
            >
              <span class="material-icons">notifications</span>
            </button>
            <button
              class="rounded-full p-2 text-gray-600 flex items-center justify-center"
              style="background-color: #F3F3F3;"
            >
              <span class="material-icons">settings</span>
            </button>
            <!-- Profil dengan background menyatu -->
            <div
              class="flex items-center py-1 rounded-md"
              style="background-color: #F3F3F3;"
            >
              <img
                src="https://randomuser.me/api/portraits/men/1.jpg"
                alt="Profile"
                class="w-10 h-10 rounded-full border-2 border-gray-300"
              />
              <span class="ml-2 text-sm font-medium text-gray-700">Admin</span>
              <button class="ml-1 flex items-center justify-center">
                <span class="material-icons text-gray-600 text-base">arrow_drop_down</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Komponen halaman yang sedang aktif -->
        <div class="flex-1 p-6">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Impor komponen Sidebar dan Header
import Sidebar from './components/Sidebar.vue';
import Header from './components/Header.vue';
</script>

<style scoped>
.flex {
  display: flex;
}

.flex-1 {
  flex: 1;
}

.h-screen {
  height: 100vh;
}

.p-6 {
  padding: 1.5rem;
}

.border-b {
  border-bottom-width: 1px;
}
</style>