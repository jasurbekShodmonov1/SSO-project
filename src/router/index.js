import { createRouter, createWebHistory } from 'vue-router';
import LoginForm from '../components/LoginForm.vue';
import SignUpForm from '../components/SignUpForm.vue';
import DataForm from '../components/DataForm.vue';

const routes = [
    { path: '/', redirect: '/signUp' },
    { path: '/signUp', component: SignUpForm},
   { path: '/login', component: LoginForm },
   {path: '/main', component: DataForm}
  
];



const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  if (to.path !== '/login' && !token) {
    next('/login');
  } else {
    next();
  }
});

export default router;
