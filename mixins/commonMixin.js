// mixin: 여러 컴포넌트에서 공통으로 사용할 수 있는 기능을 정의하는 객체. 재사용성 높임
export default {
    computed: {
        // computed: 계산된 속성. 데이터에 의존하여 동적으로 값을 계산
        convertNameUppercase() {
            return this.name.toUpperCase();
        },
    },
};
