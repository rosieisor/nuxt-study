// store: Vuex 상태 관리 라이브러리를 사용하여 애플리케이션의 상태를 중앙에서 관리

// state: 애플리케이션의 상태를 정의하는 객체. 컴포넌트에서 참조할 수 있는 데이터 저장
export const state = () => ({
    name: "",
});

// getters: state를 기반으로 계산된 속성을 정의하는 객체. 컴포넌트에서 참조할 수 있는 데이터 가공
export const getters = {
    getName(state) {
        return state.name.toUpperCase();
    },
};

// mutations: state를 변경하는 함수들을 정의하는 객체. 컴포넌트에서 직접 호출하여 상태 변경
export const mutations = {
    setName(state, newName) {
        state.name = newName;
    },
};

// actions: 비동기 작업을 처리하는 함수들을 정의하는 객체. 컴포넌트에서 호출하여 상태 변경 트리거
export const actions = {
    async fetchUser({ commit }) {
        const user = { name: "Bong" }; // API 호출로 사용자 데이터 가져오기 (예시)
        commit("setName", user.name);
    },
};
