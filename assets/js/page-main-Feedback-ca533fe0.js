import {
    G as u,
    z as p,
    R as f,
    A as b,
    H as m,
    I as k,
    Q as v,
    O as o,
    J as e,
    ax as g,
    aF as h,
    P as c,
    u as w,
    F as x,
    N as y
} from "./common.modules-2b973f29.js";
import {
    A as B,
    bX as A,
    g as F,
    _ as T
} from "./page-activity-ActivityDetail-1c76e86f.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-d9bf182b.js";
import "./en-cfd26acf.js";
const I = {
        class: "feedback-container"
    },
    N = {
        class: "feedback-container-content"
    },
    R = {
        class: "feedback-container-content-text"
    },
    S = {
        class: "feedback-container-content-text-wrapper"
    },
    $ = ["placeholder"],
    C = {
        class: "feedback-container-content-describe"
    },
    M = ["src"],
    P = {
        class: "feedback-container-footer"
    },
    V = u({
        __name: "index",
        setup(D) {
            const {
                t: n
            } = p(), i = f(), d = n("feedbackPhTXT"), s = b({
                content: ""
            });
            async function l() {
                if (!s.content) {
                    w({
                        message: n("feedbackMsg"),
                        wordBreak: "break-word"
                    });
                    return
                }
                await B(A(s)) && (x(n("submitSuccess")), i.go(-1))
            }
            return (t, a) => {
                const _ = m("NavBar");
                return y(), k("div", I, [v(_, {
                    title: t.$t("feedback"),
                    "left-arrow": "",
                    onClickLeft: a[0] || (a[0] = r => o(i).go(-1))
                }, null, 8, ["title"]), e("div", N, [e("div", R, [e("div", S, [g(e("textarea", {
                    "onUpdate:modelValue": a[1] || (a[1] = r => s.content = r),
                    name: "feedback",
                    id: "",
                    cols: "30",
                    rows: "10",
                    placeholder: o(d)
                }, null, 8, $), [
                    [h, s.content]
                ])])]), e("div", C, [e("h5", null, c(t.$t("tipAcessableFeedback")), 1), e("h5", null, c(t.$t("tipWinMysteryRewards")), 1), e("div", null, [e("img", {
                    src: o(F)("main", "feedbackImg"),
                    alt: ""
                }, null, 8, M)])])]), e("div", P, [e("button", {
                    onClick: l
                }, c(t.$t("submit")), 1)])])
            }
        }
    });
const G = T(V, [
    ["__scopeId", "data-v-00fab4aa"],
    ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/main/Feedback/index.vue"]
]);
export {
    G as
    default
};