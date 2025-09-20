<script></script>

<template>
  <div id="app" class="container">
    <nav class="user-block">
      <router-link class="link" to="/">Home</router-link>
      <router-link class="link" to="/favorite-movie">Favorite Movie</router-link>
      <router-link class="link" to="/favorite-character">Favorite Character</router-link>
      <router-link class="link" to="/users">Users</router-link>
    </nav>

    <Suspense>
      <router-view />

      <template v-slot:fallback>Data is loading...</template>
    </Suspense>
  </div>
</template>
