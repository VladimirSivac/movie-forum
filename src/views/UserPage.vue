<script setup>
import UserCard from '../components/UserCard.vue'
import { defineProps } from 'vue'
import { useUserStore } from '@/stores/UserStore'

defineProps({
  title: {
    type: String,
    default: 'Users',
  },
})

defineEmits(['update-user-list'])

const userStore = useUserStore()

userStore.fetchUsers()
</script>

<template>
  <main>
    <h1>{{ title }}</h1>
    <ul>
      <UserCard v-for="user in userStore.userList" :user="user" :key="`user-${user.id}`" />
    </ul>
  </main>
</template>

<style>
main {
  display: flex;
  justify-content: center;
  flex-direction: column;
  max-width: 320px;
  margin: 0 auto;
}

main h1 {
  margin-bottom: 20px;
}

input[type='email'] {
  padding: 0.5rem;
  margin-bottom: 30px;
}

button {
  border: 1px solid green;
  padding: 10px;
  color: green;
  background-color: rgb(213, 255, 213);
  cursor: pointer;
}
</style>
