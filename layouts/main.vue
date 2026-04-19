<template>
    <main>
        <div class="header">
            header
        </div>

        <Nuxt />

        <!-- PascalCase for components -->
        <TheFooter />

        <!-- kebab-case for components -->
        <the-footer />
    </main>

</template>

<script>
</script>

<style>
.header {
    background-color: #333;
    color: #fff;
    padding: 20px;
    text-align: center;
}
</style>