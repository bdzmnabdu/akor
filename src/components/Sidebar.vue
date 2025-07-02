<template>
  <!-- Overlay untuk mobile -->
  <div
    v-if="showSidebar && isMobile"
    class="fixed left-0 right-0 z-30 bg-black bg-opacity-30"
    :style="{ top: headerHeight + 'px', bottom: 0 }"
    @click="$emit('close')"
  ></div>

  <!-- Sidebar -->
  <div
    :class="[
      'bg-white shadow-lg p-5 pl-4 min-h-screen h-auto z-40 transition-transform duration-300',
      isMobile
        ? showSidebar
          ? 'fixed left-0 w-[250px] translate-x-0'
          : 'fixed left-0 w-[250px] -translate-x-full'
        : 'w-[250px] static',
    ]"
    :style="isMobile ? { top: headerHeight + 'px' } : {}"
  >
    <!-- Logo -->
    <div class="flex justify-center items-center text-2xl font-bold mb-6">
      <img src="@/assets/images/logo_gcg.png" alt="Logo" class="w-40 h-40 object-contain" />
    </div>

    <!-- Menu Sidebar -->
    <ul>
      <li>
        <router-link
          to="/"
          class="flex items-center p-2 hover:bg-[#F0F0F0] rounded-lg"
          :class="$route.path === '/' ? 'bg-[#02A2DC] text-white font-semibold' : 'text-gray-700'"
        >
          <span
            class="material-icons mr-2"
            :style="{ color: $route.path === '/' ? '#fff' : '#C4C4C4' }"
            >dashboard</span
          >
          <span class="font-medium">Dashboard</span>
        </router-link>
      </li>
      <li>
        <router-link
          to="/accounting"
          class="flex items-center p-2 hover:bg-[#F0F0F0] rounded-lg"
          :class="
            $route.path.startsWith('/accounting')
              ? 'bg-[#02A2DC] text-white font-semibold'
              : 'text-gray-700'
          "
        >
          <span
            class="material-icons mr-2"
            :style="{ color: $route.path.startsWith('/accounting') ? '#fff' : '#C4C4C4' }"
            >account_balance</span
          >
          <span class="font-medium">Accounting</span>
        </router-link>
      </li>
      <!-- Membership Menu with Submenu -->
      <li class="relative">
        <button
          @click="toggleMembership"
          class="flex items-center p-2 w-full text-left hover:bg-[#F0F0F0] rounded-lg"
          :class="
            $route.path.startsWith('/membership')
              ? 'bg-[#02A2DC] text-white font-semibold'
              : 'text-gray-700'
          "
        >
          <span
            class="material-icons mr-2"
            :style="{ color: $route.path.startsWith('/membership') ? '#fff' : '#C4C4C4' }"
            >group</span
          >
          <span class="font-medium">Membership</span>
          <span class="ml-auto material-icons">
            {{ isOpen ? 'expand_less' : 'expand_more' }}
          </span>
        </button>
        <!-- Submenu for Membership, visible when isOpen is true -->
        <ul v-if="isOpen" class="pl-0 mt-2 space-y-1 bg-transparent">
          <li>
            <router-link
              to="/membership/member-master-data"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/member-master-data'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="
                  $route.path === '/membership/member-master-data' ? 'bg-[#02A2DC]' : 'bg-white'
                "
              ></span>
              Member Master Data
            </router-link>
          </li>
          <li>
            <router-link
              to="/membership/pinjaman"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/pinjaman'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="$route.path === '/membership/pinjaman' ? 'bg-[#02A2DC]' : 'bg-white'"
              ></span>
              Pinjaman
            </router-link>
          </li>
          <li>
            <router-link
              to="/membership/simpanan"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/simpanan'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="$route.path === '/membership/simpanan' ? 'bg-[#02A2DC]' : 'bg-white'"
              ></span>
              Simpanan
            </router-link>
          </li>
          <li>
            <router-link
              to="/membership/member-self-service"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/member-self-service'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="
                  $route.path === '/membership/member-self-service' ? 'bg-[#02A2DC]' : 'bg-white'
                "
              ></span>
              Member Self Service
            </router-link>
          </li>
          <li>
            <router-link
              to="/membership/proses-shu"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/proses-shu'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="$route.path === '/membership/proses-shu' ? 'bg-[#02A2DC]' : 'bg-white'"
              ></span>
              Proses SHU
            </router-link>
          </li>
          <li>
            <router-link
              to="/membership/membership-setting"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/membership-setting'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="
                  $route.path === '/membership/membership-setting' ? 'bg-[#02A2DC]' : 'bg-white'
                "
              ></span>
              Membership Setting
            </router-link>
          </li>
          <li>
            <router-link
              to="/membership/reporting"
              class="flex items-center p-2 text-sm rounded-lg"
              :class="
                $route.path === '/membership/reporting'
                  ? 'text-[#02A2DC] font-semibold bg-transparent'
                  : 'text-gray-700 bg-transparent'
              "
              @click="closeSidebarOnMobile"
            >
              <span
                class="w-2 h-2 rounded-full mr-3"
                :class="$route.path === '/membership/reporting' ? 'bg-[#02A2DC]' : 'bg-white'"
              ></span>
              Reporting
            </router-link>
          </li>
        </ul>
      </li>
    </ul>
  </div>

  <!-- Hamburger button (mobile only) -->
  <button
    class="fixed top-0 left-0 z-50 bg-white rounded-full p-2 shadow-lg md:hidden"
    @click="showSidebar = !showSidebar"
    v-if="!showSidebar"
  >
    <span class="material-icons text-2xl text-[#02A2DC]">menu</span>
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isOpen = ref(false)
const showSidebar = ref(false)
const isMobile = ref(window.innerWidth < 768)

// Ganti sesuai tinggi header kamu (dalam px)
const headerHeight = 56

const toggleMembership = () => {
  isOpen.value = !isOpen.value
}

const handleResize = () => {
  isMobile.value = window.innerWidth < 768
  if (!isMobile.value) showSidebar.value = false
}

const closeSidebarOnMobile = () => {
  if (isMobile.value) showSidebar.value = false
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.w-2 {
  min-width: 0.5rem;
  min-height: 0.5rem;
  display: inline-block;
}
</style>
