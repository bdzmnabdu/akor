<template>
    <div
      class="relative min-h-screen w-full flex items-center justify-center px-4 py-10 bg-cover bg-center"
      style="background-image: url('https://student-activity.binus.ac.id/bic/wp-content/uploads/sites/74/2021/12/Hapag-Lloyd-.png');"
    >
      <!-- Overlay gradasi transparan -->
      <div class="absolute inset-0 bg-gradient-to-r from-[#0F0F0F]/80 via-[#0A3D91]/80 to-[#002E6E]/0 z-0"></div>
  
      <!-- Konten utama -->
      <div class="relative z-10 w-full max-w-6xl backdrop-blur-md h-[600px] flex flex-row rounded-2xl overflow-hidden shadow-2xl">
  
  <!-- INI TANPA bg lagi -->
  <div class="w-1/2 p-10 flex flex-col justify-center">

          <img :src="con.images.logo_akor" alt="Logo" class="h-25 w-55" />
  
          <h2 class="text-2xl font-bold text-white mb-2">Log in to your account</h2>
          <p class="text-sm text-white mb-6">Welcome back! Please enter your details.</p>
          <div class="h-5"></div>
          <form class="space-y-4" @submit.prevent="handleLogin">
            <input
              v-model="usn"
              type="text"
              placeholder="Enter your email"
              class="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div class="h-5"></div>
            <input
              v-model="pwd"
              type="password"
              placeholder="••••••••"
              class="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div class="h-5"></div>
            <button
              type="submit"
              class="w-full py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
              :disabled="loading"
            >
              {{ loading ? 'Memproses...' : 'Login' }}
            </button>
  
            <p v-if="error" class="text-sm text-red-500 mt-2 text-center">
              {{ error }}
            </p>
          </form>
        </div>
  
        <!-- Right Section (Testimonial) -->
        <div class="w-1/2 backdrop-blur-md h-[600px] h-full text-white flex flex-col p-5">
          <div class="bg-[#163C82] p-12 h-full rounded-xl flex flex-col justify-center">
            <h2 class="text-3xl font-bold leading-tight mb-2">Tingkatkan Kinerja <br />Koperasi dengan ERP GCG Akor.</h2>
            <p class="text-lg text-blue-200 mb-10">GCG Akor</p>
  
            <div class="bg-[#163C82] p-6 rounded-xl shadow-lg max-w-md">
              <!-- <div class="flex items-center mb-4">
                <span class="text-yellow-400 text-xl">★★★★★</span>
              </div> -->
              <p class="text-sm text-white leading-relaxed mb-4">
                "Aplikasi Koperasi ERP berbasis cloud yang inovatif, fleksibel dan terintegrasi yang dirancang khusus untuk memenuhi kebutuhan yang beragam dari koperasi."
              </p>
              <p class="text-sm text-blue-300 font-semibold">
                sales@gcgakor.id<br />
                <span class="text-xs text-blue-400">gcg.akor.id</span>
              </p>
            </div>
          </div>
        </div>
  
      </div>
    </div>
  </template>


  <script setup>
  import con from '@/constants'
  import { ref } from 'vue'
  import { loginToGCG, fetchUserInfo } from '@/services/modules/auth'
  import { useRouter } from 'vue-router'
  
  const router = useRouter()
  const csn = ref('demoakr')
  const usn = ref('')
  const pwd = ref('')
  const loading = ref(false)
  const error = ref(null)
  
  async function handleLogin() {
    loading.value = true
    error.value = null
    try {
      const { srt } = await loginToGCG({ csn: csn.value, usn: usn.value, pwd: pwd.value })
      const userInfo = await fetchUserInfo(srt)
      localStorage.setItem('user', JSON.stringify(userInfo))
      localStorage.setItem('srt', srt)
      router.push('/dashboard')
    } catch (err) {
      error.value = 'Login gagal. Cek ulang kredensial kamu.'
    } finally {
      loading.value = false
    }
  }
  </script>
  