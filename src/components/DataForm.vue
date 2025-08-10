<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const message = ref('')
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    // Get token from localStorage
    const token = localStorage.getItem('token')

    // Call your Spring Boot endpoint
    const res = await axios.get('http://localhost:8080/api/data/v1', {
      headers: {
        Authorization: `Bearer ${token}` // Add JWT token if needed
      }
    })

    message.value = res.data
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load data!'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="data-container">
    <h2>Data from Backend</h2>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="message">{{ message }}</div>
  </div>
</template>

<style scoped>
.data-container {
  width: 100%;
  max-width: 500px;
  margin: 80px auto;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
}

h2 {
  margin-bottom: 15px;
  color: #1a3c34;
}

.message {
  font-size: 18px;
  font-weight: 500;
  color: #155e50;
}

.error {
  color: #d9534f;
  font-weight: 600;
}
</style>
