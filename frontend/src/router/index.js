import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Home from '../views/Home.vue';
import FinancingView from '../views/FinancingView.vue';
import InstitutionView from '../views/InstitutionView.vue';
import OverseasView from '../views/OverseasView.vue';

const routes = [
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/financing',
    name: 'Financing',
    component: FinancingView
  },
  {
    path: '/institution',
    name: 'Institution',
    component: InstitutionView
  },
  {
    path: '/overseas',
    name: 'Overseas',
    component: OverseasView
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;