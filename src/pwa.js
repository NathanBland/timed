import { registerSW } from 'virtual:pwa-register'

// Same behaviour as the old offline-plugin setup: apply updates as soon as they are ready.
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh () {
    updateSW(true)
  }
})
