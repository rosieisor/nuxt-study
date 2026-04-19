// https://v2.nuxt.com/docs/directory-structure/nuxt-config/
export default {
    server: {
        port: 3300,
    },
    router: {
        base: "/app",
    },
    publicRuntimeConfig: {
        baseUrl: process.env.BASE_URL,
    },
    modules: ["@nuxtjs/axios"],
    loading: {
        color: "#4CAF50",
        height: "3px",
    },
    // 컴포넌트 자동으로 import
    components: true,
};
