import {
    G as o,
    R as i,
    r,
    C as d,
    H as c,
    I as _,
    Q as l,
    O as u,
    J as p,
    N as f
} from "./common.modules-2b973f29.js";
import {
    A as m,
    c3 as v,
    _ as g
} from "./page-activity-ActivityDetail-1c76e86f.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-d9bf182b.js";
import "./en-cfd26acf.js";
const x = {
        class: "guide-container"
    },
    w = ["innerHTML"],
    k = o({
        __name: "index",
        setup(y) {
            const s = i(),
                n = r();
            return d(async () => {
                const e = await m(v());
                e && (n.value = e.data.playingGuide)
            }), (e, t) => {
                const a = c("NavBar");
                return f(), _("div", x, [l(a, {
                    title: e.$t("guideTitle"),
                    "left-arrow": "",
                    onClickLeft: t[0] || (t[0] = B => u(s).go(-1))
                }, null, 8, ["title"]), p("div", {
                    class: "guide-container-content",
                    innerHTML: n.value
                }, null, 8, w)])
            }
        }
    });
const R = g(k, [
    ["__scopeId", "data-v-99f1dd99"],
    ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/main/Guide/index.vue"]
]);
export {
    R as
    default
};