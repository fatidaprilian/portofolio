import { createApp, createSSRApp } from 'vue'

// Voice triplet — lightweight Fraunces weight + italic axes alongside Inter & JetBrains Mono.
import '@fontsource-variable/fraunces/wght.css'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'

import './style.css'
import App from './App.vue'

const rootEl = document.getElementById('app')
const app = rootEl && rootEl.children.length > 0 ? createSSRApp(App) : createApp(App)
app.mount('#app')
