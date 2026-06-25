import "./plugins/vuetify";
import "./assets/scss/common.scss";
import "font-awesome/css/font-awesome.css";

import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import filters from "./filter/filter";
import Moment from "moment";
import "moment/locale/ko";

// 1. 전역 필터 등록 (기존 로직 유지)
for (const key in filters) {
    Vue.filter(key, filters[key]);
}

Vue.config.productionTip = false;

// 2. 개발 편의를 위한 전역 프로토타입 설정
Vue.prototype.$bus = new Vue(); // 컴포넌트 간 간단한 통신용 이벤트 버스
Vue.prototype.$moment = Moment; // 날짜 처리용

// 3. 간단한 전역 알림(Alert) 이벤트 버스 함수 등록
Vue.prototype.$appAlert = (text, color) => Vue.prototype.$bus.$emit("APP_ALERT", text, color);

// 4. Vue 인스턴스 초기화 및 렌더링
new Vue({
    router,
    store,
    render: h => h(App)
}).$mount("#app");