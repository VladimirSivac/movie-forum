<script>
export default {
  data: () => ({
    movie: '',
  }),
}
</script>

<template>
  <div>
    <h1 class="title">What is your favorite movie?</h1>
    <label>Type the name of the movie: </label>
    <input type="text" v-model="movie" />
    <h2 class="subtitle" v-if="movie.length > 0">
      Great to hear that your favorite movie is {{ movie }}!
    </h2>
  </div>
</template>
