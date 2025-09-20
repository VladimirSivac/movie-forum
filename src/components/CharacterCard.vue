<script>
export default {
  props: {
    character: {
      type: Object,
      required: true,
    },
  },
  emits: ['favorite'],
  methods: {
    favoriteCharacter() {
      this.$emit('favorite', this.character)
    },
  },
}
</script>

<template>
  <div class="row">
    <p class="text">{{ character.name }}</p>
    <button @click="favoriteCharacter" class="favorite">Favorite ❤️</button>
  </div>
</template>
