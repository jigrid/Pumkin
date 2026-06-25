import Vue from 'vue';
import Router from 'vue-router';

Vue.use(Router);

export default new Router({
    mode: 'hash', // GitHub Pages는 'hash' 모드가 안전합니다.
    routes: [
        { path: '/', component: () => import('@/views/main.vue') } // 메인 페이지 경로 예시
    ]
});