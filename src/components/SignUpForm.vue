<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const username = ref('');
const email = ref('');
const password = ref('');
const router = useRouter();

const signup = async () => {
  try {
    const res = await axios.post('http://localhost:8080/api/users/v1', {
      username: username.value,
      email: email.value,
      password: password.value,
    });

    alert('Sign up successful!');
    router.push('/main'); // redirect after sign up
  } catch (err) {
    alert('Sign up failed!');
    console.error(err);
  }
};

const signupWithGoogle = () => {
  window.location.href = 'http://localhost:8080/login/oauth2/code/google';
};

const signupWithGithub = () => {
  window.location.href = 'http://localhost:8080/api/auth/v1/oauth2/github';
};
</script>

<template>
  <div class="login-container">
    <h2 class="login-title">Sign Up</h2>
    <input v-model="username" placeholder="Username" class="input-field" />
    <input v-model="email" type="email" placeholder="Email" class="input-field" />
    <input type="password" v-model="password" placeholder="Password" class="input-field" />
    <button @click="signup" class="login-button">Sign Up</button>

    <div class="sso-buttons">
      <button @click="signupWithGoogle" class="google-button">Sign up with Google</button>
      <button @click="signupWithGithub" class="github-button">Sign up with GitHub</button>
    </div>
  </div>
</template>

<style scoped>
body {
  background-color: #e8ecef;
  font-family: 'Roboto', sans-serif;
  margin: 0;
  padding: 0;
}

.login-container {
  width: 100%;
  max-width: 450px;
  margin: 120px auto;
  padding: 30px;
  background-color: #fafafa;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
  border-radius: 12px;
  text-align: center;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a3c34;
  margin-bottom: 25px;
}

.input-field {
  width: 100%;
  padding: 14px;
  margin: 12px 0;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}

.input-field:focus {
  border-color: #1a3c34;
  outline: none;
  box-shadow: 0 0 5px rgba(26, 60, 52, 0.2);
}

.input-field::placeholder {
  color: #9ca3af;
}

.login-button {
  width: 100%;
  padding: 14px;
  background-color: #1a3c34;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.1s ease;
}

.login-button:hover {
  background-color: #155e50;
}

.login-button:active {
  transform: scale(0.98);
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

@media (max-width: 480px) {
  .login-container {
    width: 92%;
    margin: 60px auto;
    padding: 20px;
  }

  .login-title {
    font-size: 24px;
  }

  .input-field,
  .login-button {
    font-size: 14px;
    padding: 12px;
  }
}
</style>
