import { defineStore } from 'pinia'
import { usersStore } from '@/stores/user'
import router from '@/router'
import { ref, computed } from 'vue'
import { studentStore } from '@/stores/student'
import { createResource } from 'frappe-ui'

export const sessionStore = defineStore('education-session', () => {
  const { user: currentUser } = usersStore()
  const { student } = studentStore()

  // In standalone mode, always consider user as logged in
  let user = ref('Administrator')
  const isLoggedIn = computed(() => !!user.value)
  
  const login = createResource({
    url: 'login',
    onError() {
      throw new Error('Invalid email or password')
    },
    onSuccess() {
      currentUser.reload()
      student.reload()
      user.value = 'Administrator'
      login.reset()
      router.replace({ path: '/' })
    },
  })

  const logout = createResource({
    url: 'logout',
    onSuccess() {
      user.value = null
      window.location.href = '/login'
    },
  })

  return {
    user,
    isLoggedIn,
    login,
    logout,
  }
})
