<template>
  <div class="container">
    <h1>Welcome to Nuxt.js!</h1>
    <p>{{ message }}</p>
  </div>
</template>

<script>
export default {
  // 초기값 설정
  data() {
    return {
      message: ''
    }
  },
  asyncData() {
    console.log('asyncData called')

    return {
      message: 'This is a Nuxt.js application.'
    }
  },
  middleware: 'user-agent',
  layout: 'main'
}
</script>

<style>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}
</style>