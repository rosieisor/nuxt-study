<template>
    <div class="container">
        <h1>Welcome to {{ convertNameUppercase }}!</h1>
        <p>This is the {{ name }} page.</p>

        <img src="~/assets/bong.jpeg" />
    </div>
</template>

<script>
import commonMixin from '~/mixins/commonMixin';

export default {
    mixins: [commonMixin],
    data() {
        return {
            name: ''
        }
    },
    asyncData({ params, store }) {
        store.dispatch("user/fetchUser");

        console.log("name from store:", store.getters["user/getName"]);

        return { name: params.name }
    }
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