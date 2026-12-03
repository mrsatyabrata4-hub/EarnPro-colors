import {
    G as v,
    R as g,
    r as c,
    H as l,
    I as i,
    Q as o,
    O as _,
    av as x,
    N as a,
    K as k,
    M as y,
    J as n,
    P as r
} from "./common.modules-2b973f29.js";
import {
    b3 as N,
    _ as L
} from "./page-activity-ActivityDetail-1c76e86f.js";
import {
    L as w
} from "./page-activity-DailySignIn-21caa23c.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-d9bf182b.js";
import "./en-cfd26acf.js";
import "./page-activity-Bonus-ec30a0e1.js";
const B = {
        class: "notification-container"
    },
    C = {
        class: "notification-container-content-title"
    },
    R = {
        class: "notification-container-content-desc"
    },
    M = v({
        __name: "index",
        setup(I) {
            const p = g(),
                s = c({
                    list: [],
                    pageNo: 0,
                    totalPage: 0,
                    totalCount: 0
                }),
                d = c();
            return (f, e) => {
                const u = l("NavBar"),
                    m = l("svg-icon");
                return a(), i("div", B, [o(u, {
                    title: f.$t("notification"),
                    "left-arrow": "",
                    onClickLeft: e[0] || (e[0] = t => _(p).go(-1))
                }, null, 8, ["title"]), o(w, {
                    class: "sysMessage__container-msgWrapper",
                    list: s.value.list,
                    "onUpdate:list": e[1] || (e[1] = t => s.value.list = t),
                    "page-query": {},
                    isAutoLoad: !0,
                    api: _(N),
                    distance: 250,
                    ref_key: "listRef",
                    ref: d
                }, {
                    content: x(() => [(a(!0), i(k, null, y(s.value.list, t => (a(), i("div", {
                        class: "notification-container-content",
                        key: t.title
                    }, [n("div", C, [o(m, {
                        name: "notificationIcon"
                    }), n("span", null, r(t.title), 1)]), n("div", R, r(t.siteMessage), 1), n("h5", null, r(t.addtime), 1)]))), 128))]),
                    _: 1
                }, 8, ["list", "api"])])
            }
        }
    });
const $ = L(M, [
    ["__scopeId", "data-v-00f99608"],
    ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/main/Notification/index.vue"]
]);
export {
    $ as
    default
};