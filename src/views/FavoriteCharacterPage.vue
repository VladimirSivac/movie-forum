<script>
import CharacterCard from '../components/CharacterCard.vue'
import BaseLayout from '../components/BaseLayout.vue'

export default {
  components: {
    CharacterCard,
    BaseLayout,
  },
  data: () => ({
    newCharacter: {
      name: '',
      element: [],
    },
    characterList: [
      {
        name: 'Batman',
        element: ['Superhero'],
      },
      {
        name: 'Harry Potter',
        element: ['A good guy'],
      },
      {
        name: 'SpiderMan',
        element: ['Superhero'],
      },
      {
        name: 'Joker',
        element: ['Villain'],
      },
      {
        name: 'IronMan',
        element: ['Superhero'],
      },
    ],
    favoriteList: [],
  }),
  computed: {
    superHerosList() {
      return this.characterList.filter((character) => character.element.indexOf('Superhero') > -1)
    },
    villainsList() {
      return this.characterList.filter((character) => character.element.indexOf('Villain') > -1)
    },
    goodGuysList() {
      return this.characterList.filter((character) => character.element.indexOf('A good guy') > -1)
    },
  },

  methods: {
    addNewCharacter() {
      this.characterList.push(this.newCharacter)
      this.newCharacter = { name: '' }
    },
    addFavoriteCharacter(payload) {
      this.favoriteList.push(payload)
    },
  },
}
</script>

<template>
  <div>
    <h1 class="title">Now let's see what your favorite character is!</h1>
    <h2>Statistics</h2>
    <ul>
      <li>Superheros: {{ superHerosList.length }}</li>
      <li>Villains: {{ villainsList.length }}</li>
      <li>Goog guys: {{ goodGuysList.length }}</li>
    </ul>
    <h2>Characters</h2>
    <ul>
      <li v-for="(character, index) in characterList" :key="`even-character-${index}`">
        <CharacterCard :character="character" @favorite="addFavoriteCharacter" />
      </li>
    </ul>

    <h2>Favorite Characters</h2>
    <ul v-if="favoriteList.length > 0">
      <li v-for="(character, index) in favoriteList" :key="`odd-character-${index}`">
        {{ character.name }}
      </li>
    </ul>
    <p v-else>No favorite characters yet!</p>
    <BaseLayout>
      <template v-slot:one>
        <h2>New Character</h2>
        <pre>
        {{ newCharacter }}
      </pre
        >
        <label for="character-name">Name: </label>
        <input type="text" v-model="newCharacter.name" @keyup.enter="addNewCharacter" />
      </template>
    </BaseLayout>
  </div>
</template>
