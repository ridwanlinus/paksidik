import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { vMalas } from './malas'

createApp(App).use(router).directive('malas', vMalas).mount('#app')
