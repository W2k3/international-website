import { createApp } from 'vue'
import '@fontsource-variable/inter/opsz.css'
import '@fontsource-variable/newsreader/opsz.css'
import './styles/base.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
