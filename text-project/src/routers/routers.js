import CardView from "@/pages/CardView.vue";
import HomePageView from "@/pages/HomePageView.vue";

import { createRouter, createWebHistory } from 'vue-router'

const routes=[
    {
        path: '/',
        name:"Home",
        component:HomePageView
        
    },
    {
        path: '/card',
        name:"card",
        component:CardView
        
    },
]

const router = createRouter({ history: createWebHistory(), routes })
export default router;