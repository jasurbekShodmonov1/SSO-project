<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const username = ref('');
const password = ref('');
const router = useRouter();

const login = async () => {
  try {
    // Send login request
    const res = await axios.post('http://localhost:8080/api/auth/v1/login', {
      username: username.value,
      password: password.value,
    });

    // Extract data from the response
    const { token,  userId, username: userName, email } = res.data;

    // Store the response data in localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userId);
    localStorage.setItem('username', userName);
    localStorage.setItem("email", email)

    alert('Login successful!');
    router.push('/main'); 
    
  } catch (err) {
    alert('Login failed!');
    console.log(err)
  }
};

const loginWithGoogle = () => {
  window.location.href = 'http://localhost:8080/oauth2/authorization/google';
};

const loginWithGithub = () => {
  window.location.href = 'http://localhost:8080/oauth2/authorization/github';
};
</script>

<template>
  <div class="login-container">
    <h2 class="login-title">Login</h2>
    <input v-model="username" placeholder="Username" class="input-field" />
    <input type="password" v-model="password" placeholder="Password" class="input-field" />
    <button @click="login" class="login-button">Login</button>

    <div class="sso-buttons">
      <button @click="loginWithGoogle" class="google-button">Login with Google</button>
      <button @click="loginWithGithub" class="github-button">Login with GitHub</button>
    </div>
  </div>
</template>

<style scoped>
/* Global styles */
body {
  background-color: #e8ecef; /* Changed to a softer gray for a calmer background */
  font-family: 'Roboto', sans-serif; /* Switched to Roboto for a modern feel */
  margin: 0;
  padding: 0;
}

/* Login Container */
.login-container {
  width: 100%;
  max-width: 450px; /* Slightly wider for better spacing */
  margin: 120px auto; /* More top margin for better centering on larger screens */
  padding: 30px; /* Increased padding for a more spacious feel */
  background-color: #fafafa; /* Light grayish-white for a subtle contrast */
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15); /* Deeper shadow for more depth */
  border-radius: 12px; /* Slightly larger border radius for smoother corners */
  text-align: center;
}

/* Title */
.login-title {
  font-size: 28px; /* Larger title for emphasis */
  font-weight: 700; /* Bolder for a stronger presence */
  color: #1a3c34; /* Dark teal for a professional yet unique tone */
  margin-bottom: 25px;
}

/* Input Fields */
.input-field {
  width: 100%;
  padding: 14px; /* More padding for comfort */
  margin: 12px 0; /* Slightly more margin for better spacing */
  border: 1px solid #d1d5db; /* Lighter border for a cleaner look */
  border-radius: 8px; /* Smoother corners */
  font-size: 16px;
  box-sizing: border-box;
  transition: border-color 0.3s ease; /* Smooth transition for focus state */
}

.input-field:focus {
  border-color: #1a3c34; /* Dark teal border on focus */
  outline: none;
  box-shadow: 0 0 5px rgba(26, 60, 52, 0.2); /* Subtle glow on focus */
}

.input-field::placeholder {
  color: #9ca3af; /* Lighter gray for placeholder text */
}

/* Button */
.login-button {
  width: 100%;
  padding: 14px; /* More padding for a larger click area */
  background-color: #1a3c34; /* Dark teal to match the theme */
  color: #ffffff;
  border: none;
  border-radius: 8px; /* Smoother corners */
  font-size: 16px;
  font-weight: 500; /* Medium weight for better readability */
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.1s ease; /* Added transform for a slight press effect */
}

.login-button:hover {
  background-color: #155e50; /* Slightly darker teal on hover */
}

.login-button:active {
  transform: scale(0.98); /* Subtle press effect */
}

.login-button:focus {
  outline: none;
  box-shadow: 0 0 5px rgba(26, 60, 52, 0.3); /* Focus ring matching the theme */
}

.sso-buttons {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.google-button,
.github-button {
  flex: 1;
  padding: 12px 0;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  color: white;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.google-button {
  background-color: #db4437;
}

.google-button:hover {
  background-color: #b33c2f;
}

.github-button {
  background-color: #333;
}

.github-button:hover {
  background-color: #222;
}

/* Responsive Design */
@media (max-width: 480px) {
  .login-container {
    width: 92%; /* Slightly wider on small screens */
    margin: 60px auto; /* Reduced top margin for smaller screens */
    padding: 20px; /* Slightly less padding */
  }

  .login-title {
    font-size: 24px; /* Smaller title on mobile */
  }

  .input-field,
  .login-button {
    font-size: 14px; /* Smaller font size for better fit */
    padding: 12px; /* Adjusted padding */
  }
}
</style>