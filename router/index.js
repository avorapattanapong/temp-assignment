import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductDrawer from '../components/admin/ProductDrawer.vue'
import ProductView from '../components/admin/ProductView.vue'
import ProductEdit from '../components/admin/ProductEdit.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      children: [
        {
          path: ':productId',
          components: {
            drawer: ProductDrawer,
          },
          children: [
            {
              path: '',
              name: 'product-view',
              component: ProductView,
              props: true,
            },
            {
              path: 'edit',
              name: 'product-edit',
              component: ProductEdit,
              props: true,
            },
          ],
        },
      ],
    },
    {
      path: '/:id',
      name: 'edit',
      component: HomeView,
    },
  ],
})

export default router
