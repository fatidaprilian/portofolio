import { createApp } from 'vue'

// Voice triplet — full Fraunces variable axes (SOFT, WONK, opsz, italic) + Inter & JetBrains Mono.
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'

import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
