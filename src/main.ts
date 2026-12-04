import App from './App.vue'
import { createApp } from 'vue'
import naive from "naive-ui";
import i18n from './i18n'
import '@/asset/style.css'
import router from "@/router";
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faHouse, faEnvelope, faLayerGroup } from '@fortawesome/free-solid-svg-icons'
import 'flag-icons/css/flag-icons.min.css'

const app = createApp(App)
app.use(i18n)
app.use(naive)
app.use(router)
library.add(faHouse, faEnvelope, faLayerGroup)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')