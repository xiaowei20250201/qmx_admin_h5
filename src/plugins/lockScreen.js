import Vue from "vue";
import LockScreenComponent from "./LockScreen.vue";

export default {
    install(Vue) {
        const instance = new (Vue.extend(LockScreenComponent))();
        instance.$mount(document.createElement("div"));
        document.body.appendChild(instance.$el);

        Vue.prototype.$lock = () => instance.lock();
    },
};
