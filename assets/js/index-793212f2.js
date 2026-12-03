var Pe = Object.defineProperty;
var Le = (s, t, n) => t in s ? Pe(s, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: n
}) : s[t] = n;
var ue = (s, t, n) => (Le(s, typeof t != "symbol" ? t + "" : t, n),
n);
import {R as se, B as N, G as j, aI as ne, O as i, T as K, H as E, N as d, I as f, K as F, M as ee, J as e, au as x, ao as $, Q as B, P as l, ap as te, aB as M, C as H, E as we, r as w, aA as ve, ax as O, aC as oe, aD as ae, w as Re, af as De, $ as G, av as P, z as ye, bI as fe, bJ as de, bH as xe, bm as Ne, a_ as ge, bK as Ue, a5 as Ve, ar as Z, az as Oe, ay as Q, aq as Ee, n as $e, bD as je, o as Me, bL as He, bM as Fe, bN as Ge, bO as ze, bP as We, bQ as Ke, bR as Ye, bS as qe, bi as Xe, bT as Je, bg as Qe, bU as Ze, bV as et, bW as tt, bX as st, bY as nt, bZ as ot, b_ as at, bh as it, b$ as lt, c0 as ct, c1 as rt, c2 as ut, c3 as dt, c4 as vt, c5 as _t, bl as mt, c6 as pt, c7 as ft, c8 as gt, c9 as ht, ca as bt, cb as wt, cc as yt, cd as $t, ce as kt, cf as St, cg as Ct, ch as At, ci as It, cj as Tt, ck as Bt, cl as Pt} from "./common.modules-2b973f29.js";
import {y as ie, b as ke, c as X, _ as V, G as le, a1 as Se, g as W, n as J, m as Ce, cR as Lt, ek as Rt, u as Dt, b7 as xt, el as Nt, em as Ut, a3 as Vt, a4 as Ot, en as Et, eo as jt, a6 as Mt, ep as Ht, eq as Ft, a$ as Gt, aS as zt, er as Wt, es as Kt, et as Yt, eu as qt, bA as Xt, cD as Jt, bB as Qt, bD as Zt, N as Ae, i as es, ev as ts, aI as ss, ew as ns, ex as he, ey as os, aD as Ie} from "./page-activity-ActivityDetail-1c76e86f.js";
import {f as as} from "./page-activity-FirstRecharge-44a4de69.js";
import {B as is} from "./page-activity-Bonus-ec30a0e1.js";
import {M as ls} from "./page-home-other-fa661789.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-d9bf182b.js";
import "./en-cfd26acf.js";
import "./page-activity-DailySignIn-21caa23c.js";
import "./page-activity-Championship-96fd1a73.js";
window.getBuildInfo = function() {
    return {
        buildTime: "1/31/2026, 2:49:44 PM",
        branch: " commitId:03b80eb2d7b40d7ae1b746b06cdc2b7fa75f2651"
    }
}
;
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const a of document.querySelectorAll('link[rel="modulepreload"]'))
        o(a);
    new MutationObserver(a => {
        for (const r of a)
            if (r.type === "childList")
                for (const v of r.addedNodes)
                    v.tagName === "LINK" && v.rel === "modulepreload" && o(v)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(a) {
        const r = {};
        return a.integrity && (r.integrity = a.integrity),
        a.referrerPolicy && (r.referrerPolicy = a.referrerPolicy),
        a.crossOrigin === "use-credentials" ? r.credentials = "include" : a.crossOrigin === "anonymous" ? r.credentials = "omit" : r.credentials = "same-origin",
        r
    }
    function o(a) {
        if (a.ep)
            return;
        a.ep = !0;
        const r = n(a);
        fetch(a.href, r)
    }
}
)();
const cs = [{
    name: "home"
}, {
    name: "activity"
}, {
    name: "turntable"
}, {
    name: "promotion"
}, {
    name: "main"
}]
  , rs = () => {
    const s = se();
    async function t(v) {
        await s.push({
            name: v
        })
    }
    const n = ie()
      , o = N( () => `url(${n.getInvitedWheelImgUrl ? n.getInvitedWheelImgUrl : ke("common", "wheel")})`)
      , a = N( () => n.getInvitedWheelTotalPrizeAmount);
    return {
        isTurntable: N( () => n.getIsOpenInvitedWheel),
        getInvitedWheelImgUrl: o,
        getInvitedWheelTotalPrizeAmount: a,
        handleClick: t
    }
}
  , us = {
    key: 0,
    class: "tabbar__container"
}
  , ds = ["onClick"]
  , vs = {
    key: 1,
    class: "promotionBg"
}
  , _s = {
    key: 2
}
  , ms = {
    key: 1,
    class: "tabbar__container"
}
  , ps = ["onClick"]
  , fs = {
    key: 1,
    class: "turntableBg"
}
  , gs = {
    key: 2,
    class: "turntable-text"
}
  , hs = {
    key: 3
}
  , bs = j({
    __name: "index2",
    setup(s) {
        ne(_ => ({
            "fb80cf49-getInvitedWheelImgUrl": i(n)
        }));
        const {isTurntable: t, getInvitedWheelImgUrl: n, getInvitedWheelTotalPrizeAmount: o, handleClick: a} = rs();
        se();
        const r = K()
          , v = [{
            name: "promotion"
        }, {
            name: "activity"
        }, {
            name: "home"
        }, {
            name: "wallet"
        }, {
            name: "main"
        }];
        return (_, b) => {
            const c = E("svg-icon");
            return i(t) ? (d(),
            f("div", ms, [(d(!0),
            f(F, null, ee(i(cs), (m, k) => (d(),
            f("div", {
                class: te(["tabbar__container-item", {
                    active: m.name === i(r).name
                }]),
                key: m + "" + k,
                onClick: S => i(a)(m.name)
            }, [k !== 2 ? (d(),
            x(c, {
                key: 0,
                name: m.name === i(r).name ? `p3_${m.name}_a` : `p3_${m.name}`
            }, null, 8, ["name"])) : $("v-if", !0), m.name === "turntable" ? (d(),
            f("div", fs)) : $("v-if", !0), m.name === "turntable" ? (d(),
            f("span", gs, [$(" {{ $t('invitedWheel') }} "), M(" " + l(_.$t("getMoney", [i(X)(i(o), "", 0)])), 1)])) : (d(),
            f("span", hs, l(_.$t(m.name)), 1))], 10, ps))), 128))])) : (d(),
            f("div", us, [(d(),
            f(F, null, ee(v, (m, k) => e("div", {
                class: te(["tabbar__container-item", {
                    active: m.name === i(r).name
                }]),
                key: m + "" + k,
                onClick: S => i(a)(m.name)
            }, [k !== 2 ? (d(),
            x(c, {
                key: 0,
                name: m.name === i(r).name ? `p3_${m.name}_a` : `p3_${m.name}`
            }, null, 8, ["name"])) : $("v-if", !0), k == 2 ? (d(),
            f("div", vs, [B(c, {
                name: m.name === i(r).name ? `p3_${m.name}` : `p3_${m.name}`
            }, null, 8, ["name"])])) : (d(),
            f("span", _s, l(_.$t(m.name)), 1))], 10, ds)), 64))]))
        }
    }
});
const ws = V(bs, [["__scopeId", "data-v-fb80cf49"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/TabBar/index2.vue"]]);
function ys() {
    const s = le()
      , t = () => {
        document.visibilityState === "visible" ? s.setvisibility() : s.setvisibility(0)
    }
    ;
    H( () => {
        document.addEventListener("visibilitychange", t)
    }
    ),
    we( () => {
        document.removeEventListener("visibilitychange", t)
    }
    )
}
const $s = j({
    __name: "Customer",
    setup(s) {
        ne(T => ({
            "f6a705e1-currentFontFamily": q.value
        }));
        const t = "public3Home"
          , n = K()
          , {getSelfCustomerServiceLink: o} = Se({
            ServerType: 2
        })
          , a = w(!1)
          , r = w({
            x: 0,
            y: 0
        })
          , v = w(0)
          , _ = w(0)
          , b = w(0)
          , c = w(0)
          , m = w(0)
          , k = w(0)
          , S = w();
        let h, A, y, g;
        const u = N( () => ["electronic", "blackGoldHome"].includes(t) ? !1 : !["/wallet/Withdraw/C2cDetail", "/wallet/RechargeHistory/RechargeUpiDetail", "/wallet/Withdraw/Upi", "/wallet/Withdraw/AddUpi", "/wallet/Withdraw/c2cCancelWithdrawal/index.vue", "/wallet/otherPay?type=C2C", "/home/game", "/installApp"].includes(n.path));
        function p() {
            Y(h, A, y, g) || o()
        }
        H( () => {
            S.value = document.getElementById("customerId")
        }
        );
        function D(T) {
            a.value = !0;
            var C;
            T.touches ? C = T.touches[0] : C = T,
            r.value.x = C.clientX,
            r.value.y = C.clientY,
            v.value = S.value.offsetLeft,
            _.value = S.value.offsetTop,
            h = T.clientX,
            A = T.clientY
        }
        function L(T) {
            if (a.value) {
                var C, R = document.getElementById("customerId"), U = R.clientWidth, z = R.clientHeight, me = document.documentElement.clientHeight, pe = document.documentElement.clientWidth;
                T.touches ? C = T.touches[0] : C = T,
                b.value = C.clientX - r.value.x,
                c.value = C.clientY - r.value.y,
                m.value = v.value + b.value,
                k.value = _.value + c.value,
                m.value <= 0 && (m.value = 0),
                k.value <= 0 && (k.value = 0),
                m.value >= pe - U && (m.value = pe - U),
                k.value >= me - z && (k.value = me - z),
                S.value.style.left = m.value + "px",
                S.value.style.top = k.value + "px",
                document.addEventListener("touchmove", function() {
                    T.preventDefault()
                }, !1)
            }
            T.stopPropagation(),
            T.preventDefault()
        }
        function I(T) {
            a.value = !1,
            y = T.clientX,
            g = T.clientY
        }
        function Y(T, C, R, U) {
            return !(Math.sqrt((T - R) * (T - R) + (C - U) * (C - U)) <= 1)
        }
        const q = w("bahnschrift");
        return (T, C) => {
            const R = ve("lazy")
              , U = ve("scrollhide");
            return u.value ? O((d(),
            f("div", {
                key: 0,
                class: "customer",
                onClick: p,
                onMousedown: D,
                onTouchstart: D,
                onMousemove: L,
                onTouchmove: L,
                onMouseup: I,
                id: "customerId"
            }, [O(e("img", null, null, 512), [[R, i(W)("home", "icon_sevice")]])], 32)), [[U]]) : $("v-if", !0)
        }
    }
});
const ks = V($s, [["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/Customer.vue"]])
  , Ss = "/assets/png/logo-57dd9283.png";
const Cs = {}
  , Te = s => (oe("data-v-5eb72be7"),
s = s(),
ae(),
s)
  , As = {
    class: "start-page"
}
  , Is = Te( () => e("div", {
    class: "dice"
}, null, -1))
  , Ts = Te( () => e("img", {
    class: "logo",
    src: Ss
}, null, -1));
function Bs(s, t) {
    return d(),
    f("div", As, [e("div", null, [Is, e("p", null, l(s.$t("fairAndSafe")), 1), Ts])])
}
const Ps = V(Cs, [["render", Bs], ["__scopeId", "data-v-5eb72be7"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/entrance/ar062/StartPage.vue"]])
  , Ls = {
    class: "header"
}
  , Rs = {
    class: "title"
}
  , Ds = {
    class: "tip"
}
  , xs = {
    class: "container"
}
  , Ns = {
    class: "footer"
}
  , Us = j({
    __name: "dialog",
    setup(s) {
        const t = se()
          , n = K()
          , o = w(!1)
          , {closeFirstSave: a} = J()
          , {ActiveSotre: r, getFirstRechargeList: v} = Ce()
          , _ = Re(new Date).format("YYYY-MM-DD")
          , b = De("firstSave", null)
          , c = N( () => b.value == _)
          , m = () => {
            c.value ? (b.value = "",
            localStorage.removeItem("firstSave")) : b.value = _
        }
          , k = () => {
            o.value = !1,
            a()
        }
          , S = ["activity", "home", "main", "wallet", "promotion"];
        G( () => n.name, g => {
            S.includes(n.name) && h()
        }
        );
        const h = () => {
            if (b.value == _)
                return a();
            v().then(g => {
                if (!g.length) {
                    o.value = !1,
                    a();
                    return
                }
                const u = g.find(p => p.isFinshed);
                u && (r.value.isShowFirstSaveDialog = !1),
                u || (o.value = !0)
            }
            )
        }
          , A = () => {
            o.value = !1,
            a(!0),
            t.push({
                name: "FirstRecharge"
            })
        }
          , y = () => {
            o.value = !1,
            a(!0),
            t.push({
                name: "Recharge"
            })
        }
        ;
        return H( () => {
            S.includes(n.name) && h()
        }
        ),
        (g, u) => {
            const p = E("van-checkbox")
              , D = E("van-dialog");
            return d(),
            x(D, {
                show: o.value,
                "onUpdate:show": u[1] || (u[1] = L => o.value = L),
                className: "firstSaveDialog"
            }, {
                title: P( () => [e("div", Ls, [e("div", Rs, l(g.$t("firstDialogH")), 1), e("div", Ds, l(g.$t("firstDialogTip")), 1)])]),
                footer: P( () => [e("div", Ns, [$(` <div class="active" :class="{ a: isActive}" @click="changeActive"><svg-icon name="active" />{{ $t('noTipToday') }}</div> `), e("div", {
                    class: te(["active", {
                        a: c.value
                    }]),
                    onClick: m
                }, [B(p, {
                    modelValue: c.value,
                    "onUpdate:modelValue": u[0] || (u[0] = L => c.value = L)
                }, null, 8, ["modelValue"]), M(l(g.$t("noTipToday")), 1)], 2), e("div", {
                    class: "btn",
                    onClick: A
                }, l(g.$t("activity")), 1)])]),
                default: P( () => [e("div", xs, [B(as, {
                    list: i(r).FirstRechargeList,
                    onGorecharge: y
                }, null, 8, ["list"])]), e("div", {
                    class: "close",
                    onClick: k
                })]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const Vs = V(Us, [["__scopeId", "data-v-9cd12fb2"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Activity/FirstRecharge/dialog.vue"]])
  , Os = s => (oe("data-v-7dee72bf"),
s = s(),
ae(),
s)
  , Es = {
    key: 0,
    class: "second-verification"
}
  , js = {
    class: "head"
}
  , Ms = {
    key: 0,
    class: "tip"
}
  , Hs = {
    key: 1,
    class: "tip"
}
  , Fs = {
    key: 2,
    class: "errorText"
}
  , Gs = {
    class: "pin-wrapper"
}
  , zs = {
    class: "pin-input"
}
  , Ws = {
    class: "numeric-keypad"
}
  , Ks = ["onClick"]
  , Ys = Os( () => e("div", {
    class: "key key--placeholder"
}, null, -1))
  , qs = j({
    __name: "secondVerification",
    setup(s) {
        const {t} = ye()
          , n = w(!0)
          , o = w(!0)
          , a = w([])
          , r = w("")
          , v = w(0)
          , _ = w("")
          , b = w("")
          , c = w(0)
          , m = async y => {
            const g = await de.genSalt(10);
            return await de.hash(y, g)
        }
          , k = async (y, g) => await de.compare(y, g)
          , S = async y => {
            if (!(a.value.length >= 6) && (a.value.push(y),
            a.value.length === 6))
                if (o.value) {
                    if (v.value === 0) {
                        v.value = 1,
                        r.value = a.value.join(""),
                        a.value = [];
                        return
                    }
                    if (v.value === 1) {
                        const g = a.value.join("");
                        g === r.value ? (_.value = await m(g),
                        Rt("appLock", _.value).then( () => {
                            a.value = [],
                            v.value = 0,
                            r.value = "",
                            n.value = !1,
                            o.value = !1
                        }
                        )) : (b.value = t("registerTip4"),
                        a.value = [],
                        v.value = 0,
                        r.value = "")
                    }
                } else {
                    const g = a.value.join("")
                      , u = await k(g, _.value);
                    console.log("verify", u),
                    u ? (n.value = !1,
                    a.value = []) : (a.value = [],
                    c.value += 1,
                    b.value = t("idlockTip1", [c.value]),
                    c.value >= 3 && A())
                }
        }
          , h = () => {
            a.value.pop()
        }
          , A = () => {
            localStorage.clear(),
            sessionStorage.clear(),
            fe.exitApp()
        }
        ;
        return H(async () => {
            let y = await Lt(["appLock"]);
            _.value = (y == null ? void 0 : y.appLock) || "",
            o.value = !_.value,
            fe.addListener("appStateChange", ({isActive: g}) => {
                g ? (console.log("App 被唤起（从后台回来或直接启动）"),
                n.value = !0) : console.log("App 进入后台")
            }
            )
        }
        ),
        (y, g) => n.value ? (d(),
        f("div", Es, [e("div", js, [M(l(y.$t("loginPSW")) + " ", 1), e("div", {
            class: "out",
            onClick: A
        }, l(y.$t("logout")), 1)]), o.value ? (d(),
        f("div", Ms, l(v.value === 0 ? y.$t("newPSWRest") : y.$t("newPSWconfirm")), 1)) : (d(),
        f("div", Hs, l(y.$t("registerTip2")), 1)), b.value ? (d(),
        f("div", Fs, l(b.value), 1)) : $("v-if", !0), e("div", Gs, [$(" 6 位输入框 "), e("div", zs, [(d(),
        f(F, null, ee(6, u => e("div", {
            key: u,
            class: te(["pin-box", a.value.length >= u && "a"])
        }, null, 2)), 64))]), $(" 数字键盘 "), e("div", Ws, [(d(),
        f(F, null, ee(9, u => e("button", {
            key: u,
            class: "key",
            type: "button",
            onClick: p => S(String(u))
        }, l(u), 9, Ks)), 64)), $(" 占位 "), Ys, $(" 0 "), e("button", {
            class: "key",
            type: "button",
            onClick: g[0] || (g[0] = u => S("0"))
        }, "0"), $(" 删除 "), e("button", {
            class: "key key--danger",
            type: "button",
            onClick: h
        }, "←")])])])) : $("v-if", !0)
    }
});
const Xs = V(qs, [["__scopeId", "data-v-7dee72bf"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/secondVerification.vue"]])
  , Js = {
    class: "title"
}
  , Qs = {
    class: "container"
}
  , Zs = j({
    __name: "index",
    setup(s) {
        const {store: t} = J()
          , {getRewards: n, list: o, query: a, onBonusPack: r} = Dt();
        return G( () => t.rewardCenter, v => {
            v && n()
        }
        ),
        (v, _) => {
            const b = E("van-dialog");
            return d(),
            x(b, {
                show: i(t).rewardCenter,
                "onUpdate:show": _[1] || (_[1] = c => i(t).rewardCenter = c),
                className: "reward-dialog",
                "show-confirm-button": !1
            }, {
                title: P( () => [e("div", Js, l(v.$t("bonusCollection")), 1)]),
                footer: P( () => [e("div", {
                    class: "close",
                    onClick: _[0] || (_[0] = c => i(t).rewardCenter = !1)
                })]),
                default: P( () => [e("div", Qs, [(d(!0),
                f(F, null, ee(i(o), c => (d(),
                x(is, {
                    key: c.activityId,
                    item: c,
                    state: i(a).receiveState,
                    time: !1,
                    onPack: i(r)
                }, null, 8, ["item", "state", "onPack"]))), 128))])]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const en = V(Zs, [["__scopeId", "data-v-35a27ba7"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Activity/Bonus/index.vue"]])
  , tn = "/assets/png/reBenefits_bg-7f0892df.png"
  , sn = "/assets/png/reBenefits_bg2-c1e03141.png"
  , ce = s => (oe("data-v-2c97c46a"),
s = s(),
ae(),
s)
  , nn = {
    class: "container"
}
  , on = {
    class: "benefit-box"
}
  , an = {
    class: "benefit-title"
}
  , ln = ce( () => e("br", null, null, -1))
  , cn = {
    key: 0,
    class: "isBenefit-subtitle"
}
  , rn = {
    key: 1,
    class: "benefit-subtitle"
}
  , un = {
    key: 2,
    class: "isBenefit-bonus"
}
  , dn = {
    key: 3,
    class: "bonus-box"
}
  , vn = {
    class: "limtend limtend1"
}
  , _n = {
    class: "limtend limtend2"
}
  , mn = {
    class: "bonus-details details1"
}
  , pn = {
    class: "bonus-percentage"
}
  , fn = {
    class: "bonus-description"
}
  , gn = {
    class: "bonus-details details2"
}
  , hn = {
    class: "bonus-percentage"
}
  , bn = {
    class: "bonus-description"
}
  , wn = {
    class: "countdown-box"
}
  , yn = {
    class: "time-remaining"
}
  , $n = {
    key: 0,
    class: "bonus-amount"
}
  , kn = {
    key: 1,
    class: "time-box"
}
  , Sn = {
    class: "time-item"
}
  , Cn = ce( () => e("span", {
    class: "colon"
}, ":", -1))
  , An = {
    class: "time-item"
}
  , In = ce( () => e("span", {
    class: "colon"
}, ":", -1))
  , Tn = {
    class: "time-item"
}
  , Bn = {
    key: 4,
    class: "benefit-button-box"
}
  , Pn = {
    key: 5,
    class: "benefit-button-box"
}
  , Ln = {
    key: 6,
    class: "position_click"
}
  , Rn = ce( () => e("div", {
    class: "click_area"
}, null, -1))
  , Dn = [Rn]
  , xn = j({
    __name: "index",
    setup(s) {
        ne(c => ({
            "2c97c46a-reBenefitBgUrl": _.value
        }));
        const t = se()
          , {store: n} = J()
          , {timeUnits: o, reBenefitObj: a} = xt()
          , r = N( () => sessionStorage.getItem("dollarSign") || "")
          , v = N( () => {
            var c;
            return ((c = a.value) == null ? void 0 : c.isFinish) || !1
        }
        )
          , _ = N( () => `url('${v.value ? sn : tn}')`)
          , b = () => {
            n.isShowReBenefit = !1,
            t.push("/wallet/Recharge")
        }
        ;
        return (c, m) => {
            const k = E("van-dialog");
            return d(),
            x(k, {
                show: i(n).isShowReBenefit,
                "onUpdate:show": m[2] || (m[2] = S => i(n).isShowReBenefit = S),
                className: "reBenefit-dialog",
                "show-confirm-button": !1
            }, xe({
                default: P( () => {
                    var S, h, A;
                    return [e("div", nn, [e("div", on, [e("div", an, [M(l(c.$t("reBenefits10")) + " ", 1), ln, M(l(c.$t("reBenefits1")), 1)]), v.value ? (d(),
                    f("div", cn, l(c.$t("reBenefits3")), 1)) : (d(),
                    f("div", rn, l(c.$t("reBenefits2")), 1)), v.value ? (d(),
                    f("div", un, l(c.$t("reBenefits6")), 1)) : (d(),
                    f("div", dn, [e("div", vn, l(c.$t("reBenefits10")), 1), e("div", _n, l(c.$t("reBenefits10")), 1), e("div", mn, [e("p", pn, l((S = i(a)) == null ? void 0 : S.bonusAmountRate) + "%", 1), e("p", fn, l(c.$t("reBenefits4")), 1)]), e("div", gn, [e("p", hn, l((h = i(a)) == null ? void 0 : h.bonusAmountLimit), 1), e("p", bn, l(c.$t("reBenefits5")), 1)])])), e("div", wn, [e("p", yn, l(v.value ? c.$t("reBenefits8") : c.$t("reBenefits7")), 1), v.value ? (d(),
                    f("div", $n, l(r.value) + l(((A = i(a)) == null ? void 0 : A.rewardAmount) || 0), 1)) : (d(),
                    f("div", kn, [e("div", Sn, [e("span", null, l(i(o).hours[0]), 1), e("span", null, l(i(o).hours[1]), 1)]), Cn, e("div", An, [e("span", null, l(i(o).minutes[0]), 1), e("span", null, l(i(o).minutes[1]), 1)]), In, e("div", Tn, [e("span", null, l(i(o).seconds[0]), 1), e("span", null, l(i(o).seconds[1]), 1)])]))]), v.value ? (d(),
                    f("div", Bn, [e("div", {
                        class: "button-benefit",
                        onClick: m[0] || (m[0] = y => i(n).isShowReBenefit = !1)
                    }, l(c.$t("iKonw")), 1)])) : (d(),
                    f("div", Pn, [e("div", {
                        class: "button-benefit",
                        onClick: b
                    }, l(c.$t("reBenefits9")), 1)])), v.value ? $("v-if", !0) : (d(),
                    f("div", Ln, Dn))])])]
                }
                ),
                _: 2
            }, [v.value ? void 0 : {
                name: "footer",
                fn: P( () => [e("div", {
                    class: "close",
                    onClick: m[1] || (m[1] = S => i(n).isShowReBenefit = !1)
                })]),
                key: "0"
            }]), 1032, ["show"])
        }
    }
});
const Nn = V(xn, [["__scopeId", "data-v-2c97c46a"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Activity/ReBenefits/index.vue"]])
  , re = s => (oe("data-v-425062e0"),
s = s(),
ae(),
s)
  , Un = {
    class: "container"
}
  , Vn = {
    key: 0,
    class: "title"
}
  , On = {
    key: 1,
    class: "title"
}
  , En = {
    key: 2,
    class: "subtitle"
}
  , jn = {
    key: 3,
    class: "subtitle"
}
  , Mn = {
    class: "rewards"
}
  , Hn = {
    class: "get-reward-animation",
    ref: "animation"
}
  , Fn = {
    key: 0
}
  , Gn = re( () => e("div", {
    class: "box_bg_light"
}, null, -1))
  , zn = re( () => e("div", {
    class: "box_closed"
}, null, -1))
  , Wn = [Gn, zn]
  , Kn = {
    key: 1
}
  , Yn = re( () => e("div", {
    class: "box_open"
}, null, -1))
  , qn = re( () => e("div", {
    class: "box_front_light"
}, null, -1))
  , Xn = {
    class: "reward_item"
}
  , Jn = {
    class: "button-box"
}
  , Qn = j({
    __name: "index",
    setup(s) {
        const t = le()
          , {store: n} = J()
          , {currentChest: o, rewardAmount: a, openChest: r, closeCurrentChest: v, initTreasureChest: _} = Nt();
        w(!0);
        const b = w(!1)
          , c = K()
          , m = async () => {
            await r(),
            b.value = !0
        }
          , k = () => {
            b.value = !1,
            v()
        }
          , S = ["home", "main"]
          , h = () => !!t.token && !!t.userInfo && Object.keys(t.userInfo).length > 0;
        return G( () => c.name, A => {
            c.name && S.includes(c.name) && h() && _()
        }
        ),
        H( () => {
            c.name && S.includes(c.name) && h() && _()
        }
        ),
        (A, y) => {
            const g = E("van-dialog");
            return d(),
            x(g, {
                show: i(n).isShowTreasureChest,
                "onUpdate:show": y[0] || (y[0] = u => i(n).isShowTreasureChest = u),
                className: "treasureChest-dialog",
                "show-confirm-button": !1
            }, {
                default: P( () => {
                    var u, p, D, L, I, Y, q, T;
                    return [e("div", Un, [((u = i(o)) == null ? void 0 : u.taskType) == 1 ? (d(),
                    f("div", Vn, l(A.$t("treasureChest1", {
                        task: ((p = i(o)) == null ? void 0 : p.taskTitle) || ""
                    })), 1)) : (d(),
                    f("div", On, l(A.$t("treasureChest1", {
                        task: ((D = i(o)) == null ? void 0 : D.taskTitle) || ""
                    })), 1)), !((L = i(o)) != null && L.minRewardAmount) || !((I = i(o)) != null && I.maxRewardAmount) ? (d(),
                    f("div", En, l(A.$t("treasureChest2", {
                        amount: ((Y = i(o)) == null ? void 0 : Y.rewardAmount) || 0
                    })), 1)) : (d(),
                    f("div", jn, l(A.$t("treasureChest2", {
                        amount: `${((q = i(o)) == null ? void 0 : q.minRewardAmount) || 0}~${((T = i(o)) == null ? void 0 : T.maxRewardAmount) || 0}`
                    })), 1)), e("div", Mn, [e("div", Hn, [b.value ? (d(),
                    f("div", Kn, [Yn, qn, e("div", Xn, l(A.$t("treasureChest4", {
                        amount: i(a) || 0
                    })), 1)])) : (d(),
                    f("div", Fn, Wn))], 512)]), e("div", Jn, [b.value ? (d(),
                    f("div", {
                        key: 0,
                        class: "btn btn-close-chest",
                        onClick: k
                    }, l(A.$t("confirm")), 1)) : (d(),
                    f("div", {
                        key: 1,
                        class: "btn btn-open-chest",
                        onClick: m
                    }, l(A.$t("treasureChest3")), 1))])])]
                }
                ),
                _: 1
            }, 8, ["show"])
        }
    }
});
const Zn = V(Qn, [["__scopeId", "data-v-425062e0"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Activity/TreasureChest/index.vue"]])
  , eo = {
    class: "dialog-window"
}
  , to = {
    class: "dialog-wrapper"
}
  , so = {
    class: "dialog-title"
}
  , no = {
    class: "dialog-content"
}
  , oo = {
    class: "dialog-window"
}
  , ao = {
    class: "dialog-wrapper"
}
  , io = {
    class: "dialog-title"
}
  , lo = {
    class: "dialog-tips"
}
  , co = {
    class: "dialog-content"
}
  , ro = {
    class: "dialog-tips",
    style: {
        "margin-bottom": "0"
    }
}
  , uo = {
    class: "dialog-window"
}
  , vo = {
    class: "dialog-wrapper"
}
  , _o = {
    class: "dialog-tips",
    style: {
        "margin-top": "10px"
    }
}
  , mo = {
    class: "dialog-title",
    style: {
        "margin-top": "0"
    }
}
  , po = {
    class: "dialog-tips"
}
  , fo = {
    class: "dialog-content"
}
  , go = {
    class: "dialog-window"
}
  , ho = {
    class: "dialog-wrapper"
}
  , bo = {
    class: "dialog-tips",
    style: {
        "margin-top": "10px"
    }
}
  , wo = {
    class: "dialog-title",
    style: {
        "margin-top": "0"
    }
}
  , yo = {
    class: "dialog-tips"
}
  , $o = {
    class: "dialog-content"
}
  , ko = {
    class: "dialog-window"
}
  , So = {
    class: "dialog-wrapper"
}
  , Co = {
    class: "dialog-receive"
}
  , Ao = {
    class: "dialog-title"
}
  , Io = {
    class: "dialog-tips"
}
  , To = {
    class: "dialog-content"
}
  , Bo = {
    class: "dialog-18"
}
  , Po = {
    class: "tip_txt"
}
  , Lo = {
    class: "dialog-footer"
}
  , Ro = {
    class: "dialog-18"
}
  , Do = {
    class: "dialog-footer"
}
  , xo = j({
    __name: "AllPageDialog",
    setup(s) {
        const {ActiveSotre: t} = Ce()
          , {store: n, closeInvite: o, showFirstSave: a, onReturnAwards: r, onAppDownloadAwards: v, onRegisterGift: _} = J()
          , b = K()
          , c = w(!1)
          , m = w(!1)
          , k = localStorage.getItem("is18") || void 0
          , S = ie()
          , h = ["poppg", "POP888", "POP555", "pop", "POP678"]
          , A = w(Ut())
          , y = N( () => h.includes(S.projectName))
          , g = u => {
            u ? (localStorage.setItem("is18", "1"),
            c.value = !1) : m.value = !0
        }
        ;
        return G( () => y.value, u => {
            u && (c.value = !(k && k === "1"))
        }
        , {
            immediate: !0
        }),
        G( () => b.path, u => {
            n.rewardCenter = !1
        }
        ),
        (u, p) => {
            const D = E("van-dialog")
              , L = ve("lazy");
            return d(),
            f(F, null, [i(a) ? (d(),
            x(Vs, {
                key: 0
            })) : $("v-if", !0), B(D, {
                show: i(t).showReceiveDialog,
                "onUpdate:show": p[1] || (p[1] = I => i(t).showReceiveDialog = I),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: P( () => [e("div", eo, [e("div", to, [O(e("img", null, null, 512), [[L, i(W)("public", "succeed")]]), e("div", so, l(u.$t("awardsReceived")), 1), e("div", no, [O(e("img", null, null, 512), [[L, i(W)("activity/DailyTask", "amountIcon")]]), e("span", null, l(i(X)(i(t).receiveAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: p[0] || (p[0] = I => i(t).showReceiveDialog = !1)
                }, l(u.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"]), B(D, {
                show: i(n).invite,
                "onUpdate:show": p[3] || (p[3] = I => i(n).invite = I),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: P( () => [e("div", oo, [e("div", ao, [O(e("img", null, null, 512), [[L, i(W)("public", "succeed")]]), e("div", io, l(u.$t("inviteTips")), 1), e("p", lo, l(u.$t("inviteAmount")), 1), e("div", co, [e("span", ro, l(u.$t("commissionAmount")), 1), e("span", null, l(i(X)(i(n).rebateAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: p[2] || (p[2] = I => i(o)())
                }, l(u.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), $("老会员回归"), B(D, {
                show: i(n).oldUser,
                "onUpdate:show": p[5] || (p[5] = I => i(n).oldUser = I),
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: P( () => [e("div", uo, [e("div", vo, [O(e("img", null, null, 512), [[L, i(W)("public", "succeed")]]), e("p", _o, l(u.$t("oldPromptTip")), 1), e("div", mo, l(u.$t("oldPrompt")), 1), e("p", po, l(u.$t("oldPromptGift")), 1), e("div", fo, [e("span", null, l(i(X)(i(n).returnAwards)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: p[4] || (p[4] = I => i(r)())
                }, l(u.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), $("注册登陆送彩金"), B(D, {
                show: i(n).registerGift,
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: P( () => [e("div", go, [e("div", ho, [O(e("img", null, null, 512), [[L, i(W)("public", "succeed")]]), e("p", bo, l(u.$t("newRegisterTip")), 1), e("div", wo, l(u.$t("newRegisterPrompt")), 1), e("p", yo, l(u.$t("newRegisterGift", [i(le)().getUserInfo.channelAmountofCode])), 1), e("div", $o, [e("span", null, l(i(X)(i(n).registerGiftAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: p[6] || (p[6] = I => i(_)())
                }, l(u.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), $("下载充值送彩金奖励"), B(D, {
                show: i(n).appDownload,
                "onUpdate:show": p[8] || (p[8] = I => i(n).appDownload = I),
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: P( () => [e("div", ko, [e("div", So, [O(e("img", null, null, 512), [[L, i(W)("public", "succeed")]]), e("p", Co, l(u.$t("downReceiveText1")), 1), e("div", Ao, l(u.$t("downReceiveText2")), 1), e("p", Io, l(u.$t("downReceiveText3")), 1), e("div", To, [e("span", null, l(i(X)(i(n).downAppRewardBonusAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: p[7] || (p[7] = I => i(v)())
                }, l(u.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), B(D, {
                show: c.value,
                "onUpdate:show": p[11] || (p[11] = I => c.value = I),
                className: "custom18dialog noOverHidden",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: P( () => [e("div", Bo, [e("div", null, [e("span", null, l(u.$t("loginTips", [i(S).projectName])), 1), e("div", Po, l(u.$t("brazildialog1")), 1)]), e("div", Lo, [e("div", {
                    class: "btn-cnf dialog-btn",
                    onClick: p[9] || (p[9] = I => g(!0))
                }, l(u.$t("brazildialog2")), 1), e("div", {
                    class: "btn-cancel dialog-btn",
                    onClick: p[10] || (p[10] = I => g(!1))
                }, l(u.$t("brazildialog3")), 1)])])]),
                _: 1
            }, 8, ["show"]), B(D, {
                show: m.value,
                "onUpdate:show": p[13] || (p[13] = I => m.value = I),
                className: "custom18dialog noAge",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: P( () => [e("div", Ro, [e("div", null, [e("span", null, l(u.$t("brazildialog4")), 1)]), e("div", Do, [e("div", {
                    class: "btn-cancel dialog-btn no-btn",
                    onClick: p[12] || (p[12] = I => m.value = !1)
                }, l(u.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"]), B(en), $(" 会员回归充值奖励 "), B(Nn), A.value ? (d(),
            x(Xs, {
                key: 1
            })) : $("v-if", !0), $(" 宝箱弹窗 "), B(Zn)], 64)
        }
    }
});
const No = V(xo, [["__scopeId", "data-v-3d4fafbb"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/AllPageDialog.vue"]])
  , Uo = j({
    __name: "App",
    setup(s) {
        ne(C => ({
            "f13b4d11-currentFontFamily": p.value
        }));
        const {openAll: t} = J()
          , n = Jt()
          , o = w(!1)
          , a = w(!1)
          , r = K()
          , v = Vt()
          , _ = ie()
          , {locale: b} = ye()
          , c = le()
          , m = w(!1)
          , k = N( () => r.meta.tabBar)
          , S = w(0)
          , h = w(Math.floor(Math.random() * 1e4))
          , A = N( () => r.name + h.value)
          , y = () => {
            n.on("changeKeepAliveKey", () => {
                h.value = Math.floor(Math.random() * 1e4)
            }
            )
        }
        ;
        sessionStorage.getItem("isload") ? o.value = !1 : (a.value = !0,
        sessionStorage.setItem("isload", a.value.toString()),
        o.value = !0),
        _.getHomeSetting(),
        G( () => _.getAreacode, C => {
            C && v.setNumberType(C.substring(1))
        }
        ),
        G( () => _.getDL, C => {
            b.value = C,
            c.updateLanguage(C),
            Qt(C),
            Zt(Ae.global.t)
        }
        ),
        setTimeout( () => {
            o.value = !1
        }
        , 2e3);
        const g = w(!1)
          , u = Ot();
        u.$subscribe( (C, R) => {
            g.value = R.isLoading,
            u.setLoading(g.value)
        }
        );
        const p = w("bahnschrift");
        let D = Et()
          , L = _.getLanguage
          , I = jt(D, L);
        const Y = async C => {
            const R = [{
                title: "vi",
                fontStyle: "bahnschrift"
            }, {
                title: "else",
                fontStyle: "'Roboto', 'Inter', sans-serif"
            }]
              , U = R.findIndex(z => z.title == I);
            U >= 0 ? p.value = R[U].fontStyle : p.value = R[R.length - 1].fontStyle
        }
          , q = () => {
            n.on("keyChange", () => {
                console.log(222),
                S.value++
            }
            ),
            n.on("changeIsGame", () => {
                m.value = !m.value,
                g.value = !g.value
            }
            )
        }
          , T = () => {
            n.off("keyChange"),
            n.off("changeKeepAliveKey"),
            n.off("changeIsGame")
        }
        ;
        return v.setNumberType(_.getAreacode.substring(1)),
        Y(),
        H(async () => {
            const C = await Mt()
              , R = await Ht()
              , U = Ft();
            Gt && C === 3 && !U.result && !R.isOpenBrowserConsoleDebug || zt && C === 0 && !U.result && !R.isOpenBrowserConsoleDebug ? Wt() : Kt.stop()
        }
        ),
        H( () => {
            Yt() && qt(),
            t(),
            T(),
            q(),
            y(),
            localStorage.getItem("language") && Xt(localStorage.getItem("language"))
        }
        ),
        ys(),
        (C, R) => {
            const U = E("LoadingView");
            return d(),
            f(F, null, [B(U, {
                loading: g.value,
                type: "loading",
                isGame: m.value
            }, {
                default: P( () => [(d(),
                x(i(Ue), {
                    key: S.value
                }, {
                    default: P( ({Component: z}) => [(d(),
                    x(Ne, {
                        max: 1
                    }, [i(r).meta.keepAlive ? (d(),
                    x(ge(z), {
                        key: A.value
                    })) : $("v-if", !0)], 1024)), i(r).meta.keepAlive ? $("v-if", !0) : (d(),
                    x(ge(z), {
                        key: 0
                    }))]),
                    _: 1
                })), $("online custom service"), B(ks), k.value ? (d(),
                x(ws, {
                    key: 0
                })) : $("v-if", !0)]),
                _: 1
            }, 8, ["loading", "isGame"]), o.value ? (d(),
            x(Ps, {
                key: 0
            })) : $("v-if", !0), B(No)], 64)
        }
    }
});
const Vo = V(Uo, [["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/entrance/ar062/App.vue"]]);
const Oo = {
    mounted(s, t) {
        if (typeof t.value[0] != "function" || typeof t.value[1] != "number")
            throw new Error("v-debounce: value must be an array that includes a function and a number");
        let n = null;
        const o = t.value[0]
          , a = t.value[1];
        s.__handleClick__ = function() {
            n && clearTimeout(n),
            n = setTimeout( () => {
                o()
            }
            , a || 500)
        }
        ,
        s.addEventListener("click", s.__handleClick__)
    },
    beforeUnmount(s) {
        s.removeEventListener("click", s.__handleClick__)
    }
}
  , Eo = {
    mounted(s, t) {
        if (typeof t.value[0] != "function" || typeof t.value[1] != "number")
            throw new Error("v-throttle: value must be an array that includes a function and a number");
        let n = null;
        const o = t.value[0]
          , a = t.value[1];
        s.__handleClick__ = function() {
            n && clearTimeout(n),
            s.disabled || (s.disabled = !0,
            o(),
            n = setTimeout( () => {
                s.disabled = !1
            }
            , a || 500))
        }
        ,
        s.addEventListener("click", s.__handleClick__)
    },
    beforeUnmount(s) {
        s.removeEventListener("click", s.__handleClick__)
    }
}
  , jo = {
    mounted(s, t) {
        s.addEventListener("input", n => {
            const a = s.value.replace(/\D+/g, "");
            s.value = a,
            t.value = a
        }
        )
    }
}
  , Mo = s => ({
    beforeMount: (t, n) => {
        t.classList.add("ar-lazyload");
        const {value: o} = n;
        t.dataset.origin = o,
        s.observe(t)
    }
    ,
    updated(t, n) {
        t.dataset.origin = n.value,
        s.observe(t)
    },
    unmounted(t, n) {
        s.unobserve(t)
    },
    mounted(t, n) {
        s.observe(t)
    }
})
  , Ho = {
    mounted(s, t) {
        let n = 0;
        const o = t.value && t.value.wait ? t.value.wait : 3e3
          , a = r => {
            const v = Date.now();
            v - n >= o && (n = v,
            t.value && t.value.handler && t.value.handler(r))
        }
        ;
        s.addEventListener("click", a),
        s._throttleClickCleanup = () => {
            s.removeEventListener("click", a)
        }
    },
    unmounted(s) {
        s._throttleClickCleanup && s._throttleClickCleanup(),
        delete s._throttleClickCleanup
    }
}
  , Fo = {
    mounted(s, t) {
        const {value: n} = t;
        let o = Ve("permission", null);
        o.value === null || !n || (o && (o = JSON.parse(o.value)),
        o && o[n] === !1 && (s.style.display = "none"))
    }
};
class Go {
    constructor(t) {
        ue(this, "timer");
        ue(this, "el");
        this.el || (this.el = t,
        this.el.style.transition = "all .3s",
        this.setTransformStyle("none"))
    }
    foldUp() {
        if (this.el) {
            const t = window.innerWidth
              , n = window.innerHeight
              , o = this.el.getBoundingClientRect()
              , a = o.top < 0 ? 0 : o.top
              , r = o.left < 0 ? 0 : o.left
              , v = t - o.right < 0 ? 0 : t - o.right
              , _ = n - o.bottom < 0 ? 0 : n - o.bottom
              , b = Math.min(a, r, v, _);
            if (b === a) {
                const c = o.height * .8 + a;
                this.setTransformStyle(`translate(0, -${c}px)`)
            } else if (b === r) {
                const c = -1 * o.width * .8 - r;
                this.setTransformStyle(`translate(${c}px, 0)`)
            } else if (b === v) {
                const c = o.width * .8 + v;
                this.setTransformStyle(`translate(${c}px, 0)`)
            } else if (b === _) {
                const c = o.height * .8 + _;
                this.setTransformStyle(`translate(0, ${c}px)`)
            }
        }
    }
    expand() {
        this.el && this.setTransformStyle("none")
    }
    setTransformStyle(t) {
        if (this.el) {
            const n = zo(this.el).transform ?? "none";
            n == "none" && t != n ? this.el.style.transform = t : t == "none" && t != n && (this.el.style.transform = t)
        }
    }
}
function zo(s) {
    return window.getComputedStyle ? window.getComputedStyle(s, null) : document.defaultView && document.defaultView.getComputedStyle ? document.defaultView.getComputedStyle(s, null) : s.style
}
document.addEventListener("touchmove", () => {
    var s;
    (s = window.hiddenAn) == null || s.map(t => {
        var n;
        (n = t.AnimationScroll) == null || n.foldUp(),
        t.AnimationScroll && (clearTimeout(t.AnimationScroll.timer),
        t.AnimationScroll.timer = setTimeout( () => {
            var o;
            t && t.AnimationScroll && (clearTimeout(t.AnimationScroll.timer),
            (o = t.AnimationScroll) == null || o.expand())
        }
        , 1500))
    }
    )
}
);
const Wo = {
    mounted(s, t) {
        s.AnimationScroll = new Go(s),
        window.hiddenAn && Array.isArray(window.hiddenAn) ? window.hiddenAn.push(s) : window.hiddenAn = [s]
    },
    unmounted(s) {
        s.AnimationScroll && (Array.isArray(window.hiddenAn) && (window.hiddenAn = window.hiddenAn.filter(t => t != s)),
        s.AnimationScroll = void 0)
    }
}
  , be = {
    debounce: Oo,
    throttle: Eo,
    onlyNum: jo,
    throttleClick: Ho,
    haspermission: Fo,
    scrollhide: Wo
}
  , Ko = {
    install: function(s) {
        Object.keys(be).forEach(n => {
            s.directive(n, be[n])
        }
        );
        const t = new IntersectionObserver(n => {
            n.forEach(o => {
                if (o.isIntersecting) {
                    const a = o.target
                      , r = ke("images", "avatar")
                      , v = a.dataset.origin;
                    a.src = v || r,
                    a.onerror = () => {
                        t.unobserve(a);
                        let _ = a.dataset.img || r;
                        if (!_ || _ != null && _.includes("undefined")) {
                            a.onerror = null;
                            return
                        }
                        v !== _ && (a.src = _,
                        a.style.objectFit = "contain"),
                        a.onerror = null
                    }
                    ,
                    a.classList.remove("ar-lazyload"),
                    t.unobserve(a)
                }
            }
            )
        }
        ,{
            rootMargin: "0px 0px -50px 0px"
        });
        s.directive("lazy", Mo(t))
    }
}
  , Yo = {
    class: "navbar-fixed"
}
  , qo = {
    class: "navbar__content"
}
  , Xo = {
    class: "navbar__content-center"
}
  , Jo = {
    class: "navbar__content-title"
}
  , Qo = j({
    __name: "NavBar",
    props: {
        title: {
            type: String,
            default: ""
        },
        placeholder: {
            type: Boolean,
            default: !0
        },
        leftArrow: {
            type: Boolean,
            default: !1
        },
        backgroundColor: {
            type: String,
            default: "#f7f8ff"
        },
        classN: {
            type: String,
            default: ""
        },
        headLogo: {
            type: Boolean,
            default: !1
        },
        headerUrl: {
            type: String,
            default: ""
        }
    },
    emits: ["click-left", "click-right"],
    setup(s, {emit: t}) {
        const n = w()
          , o = ie()
          , a = N( () => o.getHeadLogo)
          , r = () => {
            t("click-left")
        }
          , v = () => {
            t("click-right")
        }
        ;
        return H( () => {}
        ),
        (_, b) => {
            const c = E("van-icon");
            return d(),
            f("div", {
                class: "navbar",
                ref_key: "navbar",
                ref: n
            }, [e("div", Yo, [e("div", qo, [e("div", {
                class: "navbar__content-left",
                onClick: r
            }, [Z(_.$slots, "left", {}, () => [s.leftArrow ? (d(),
            x(c, {
                key: 0,
                name: "arrow-left"
            })) : $("v-if", !0)], !0)]), e("div", Xo, [s.headLogo ? (d(),
            f("div", {
                key: 0,
                class: "headLogo",
                style: Oe({
                    backgroundImage: "url(" + (s.headerUrl || a.value) + ")"
                })
            }, null, 4)) : $("v-if", !0), Z(_.$slots, "center", {}, () => [e("div", Jo, l(s.title), 1)], !0)]), e("div", {
                class: "navbar__content-right",
                onClick: v
            }, [Z(_.$slots, "right", {}, void 0, !0)])])])], 512)
        }
    }
});
const Zo = V(Qo, [["__scopeId", "data-v-12a80a3e"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/NavBar.vue"]])
  , ea = {
    class: "ar-loading-view"
}
  , ta = {
    class: "loading-wrapper"
}
  , sa = {
    class: "com__box"
}
  , na = Ee('<div class="loading" data-v-647954c7><div class="shape shape-1" data-v-647954c7></div><div class="shape shape-2" data-v-647954c7></div><div class="shape shape-3" data-v-647954c7></div><div class="shape shape-4" data-v-647954c7></div></div>', 1)
  , oa = {
    class: "skeleton-wrapper"
}
  , aa = {
    class: "iosDialog"
}
  , ia = {
    class: "title"
}
  , la = {
    class: "websit_info"
}
  , ca = ["src"]
  , ra = {
    class: "link"
}
  , ua = {
    class: "text"
}
  , da = {
    class: "text"
}
  , va = {
    class: "text"
}
  , _a = ["src"]
  , ma = j({
    __name: "LoadingView",
    props: {
        loading: {
            type: Boolean,
            required: !0
        },
        type: {
            type: String,
            required: !0
        },
        isGame: {
            type: Boolean,
            required: !0
        }
    },
    setup(s) {
        const t = s
          , n = w();
        let o = null;
        const {homeState: a, downloadIcon: r} = es()
          , v = K()
          , {getSelfCustomerServiceLink: _} = Se({
            ServerType: 2
        })
          , b = window.location.href
          , c = N( () => location.origin || "")
          , m = N( () => v.name === "game")
          , k = w(!1)
          , S = ts( () => $e( () => import("./lottie_light-0c9c38ff.js").then(h => h.l), ["assets/js/lottie_light-0c9c38ff.js", "assets/js/common.modules-2b973f29.js", "assets/css/common-05d2aa17.css"]));
        return H(async () => {
            if (b.includes("?")) {
                const h = new URLSearchParams(b.split("?")[1]);
                h.size && h.get("goTo") === "worktraking" && _("worktraking")
            }
        }
        ),
        G( () => t.loading, async () => {
            t.type === "loading" && !t.isGame && (!o && !k.value && (k.value = !0,
            o = (await S()).loadAnimation({
                container: n.value,
                renderer: "svg",
                loop: !0,
                autoplay: !0,
                path: "/data.json"
            }),
            k.value = !1),
            t.loading ? o && o.play() : o && o.stop())
        }
        ),
        we( () => {
            o && o.destroy(),
            o = null
        }
        ),
        (h, A) => {
            const y = E("VanSkeleton")
              , g = E("svg-icon")
              , u = E("van-popup");
            return d(),
            f(F, null, [O(e("div", ea, [Z(h.$slots, "template", {}, () => [O(e("div", ta, [$(" <VanLoading /> "), O(e("div", {
                ref_key: "element",
                ref: n,
                class: "loading-animat"
            }, null, 512), [[Q, !h.isGame]]), O(e("div", sa, [$(" loading "), na, $(" 说明：组件名 ")], 512), [[Q, h.isGame]]), $(' <div class="animation"></div> ')], 512), [[Q, h.type === "loading"]]), O(e("div", oa, [B(y, {
                row: 10
            }), B(y, {
                title: "",
                avatar: "",
                row: 5
            }), B(y, {
                title: "",
                row: 5
            })], 512), [[Q, h.type === "skeleton"]])], !0)], 512), [[Q, h.loading && !m.value]]), Z(h.$slots, "default", {}, void 0, !0), B(u, {
                show: i(a).iosDialog,
                "onUpdate:show": A[0] || (A[0] = p => i(a).iosDialog = p),
                round: "",
                closeable: "",
                position: "bottom",
                style: {
                    height: "40%"
                }
            }, {
                default: P( () => [e("div", aa, [e("div", ia, l(h.$t("pwaInstall")), 1), e("div", la, [e("img", {
                    class: "icon",
                    src: i(r)
                }, null, 8, ca), e("div", ra, [e("div", null, l(c.value.split("://")[1]), 1), e("div", null, l(c.value), 1)])]), e("div", ua, [M("1. " + l(h.$t("pwaText1")) + " ", 1), B(g, {
                    name: "share"
                })]), e("div", da, [M("2. " + l(h.$t("pwaText2")) + " ", 1), e("span", null, [M(l(h.$t("pwaText3")) + " ", 1), B(g, {
                    name: "add_icon"
                })])]), e("div", va, [M("3. " + l(h.$t("pwaText4")) + " ", 1), e("img", {
                    class: "icon",
                    src: i(r)
                }, null, 8, _a)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const pa = V(ma, [["__scopeId", "data-v-647954c7"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/LoadingView.vue"]]);
const fa = ["xlink:href"]
  , ga = {
    __name: "svgIcons",
    props: {
        name: {
            type: String,
            required: !0
        },
        color: {
            type: String,
            default: ""
        }
    },
    setup(s) {
        const t = s
          , n = N( () => `#icon-${t.name}`)
          , o = N( () => t.name ? `svg-icon icon-${t.name}` : "svg-icon");
        return (a, r) => (d(),
        f("svg", je({
            class: o.value
        }, a.$attrs, {
            style: {
                color: s.color
            }
        }), [e("use", {
            "xlink:href": n.value
        }, null, 8, fa)], 16))
    }
}
  , ha = V(ga, [["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/svgIcons.vue"]])
  , ba = {
    class: "ar-searchbar__selector"
}
  , wa = {
    class: "ar-searchbar__selector-default"
}
  , ya = j({
    __name: "ArSelect",
    props: {
        selectName: {
            type: String,
            default: ""
        }
    },
    emits: ["click-select"],
    setup(s, {emit: t}) {
        const n = () => {
            t("click-select")
        }
        ;
        return (o, a) => {
            const r = E("van-icon");
            return d(),
            f("div", ba, [e("div", {
                onClick: n
            }, [e("span", wa, l(i(ss)(s.selectName)), 1), B(r, {
                name: "arrow-down"
            })])])
        }
    }
});
const $a = V(ya, [["__scopeId", "data-v-fa757a88"], ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/ArSelect.vue"]]);
Me({
    duration: 3500,
    zIndex: 4e3
});
ns();
const ka = s => {
    s.component("NavBar", Zo),
    s.component("LoadingView", pa),
    s.component("ArSelect", $a),
    s.component("svg-icon", ha),
    s.component("Maintain", ls),
    s.use(He).use(Fe).use(Ge).use(ze).use(We).use(Ke).use(Ye).use(qe).use(Xe).use(Je).use(Qe).use(Ze).use(et).use(tt).use(st).use(nt).use(ot).use(at).use(it).use(lt).use(ct).use(rt).use(ut).use(dt).use(vt).use(_t).use(mt).use(pt).use(ft).use(gt).use(ht).use(bt).use(wt).use(yt).use($t).use(kt).use(St).use(Ae).use(Ko).use(Ct).use(At).use(It);
    let t = s.config.globalProperties
      , n = {};
    n.TopHeight = 38,
    Object.keys(he.refiter).forEach(o => {
        n[o] = he.refiter[o]
    }
    ),
    t.$u = n
}
;
({}).VITE_POINT && os[{}.VITE_POINT]();
Ie.addRoute({
    path: "/",
    name: "home",
    component: () => $e( () => import("./page-home-other-fa661789.js").then(s => s.p), ["assets/js/page-home-other-fa661789.js", "assets/js/common.modules-2b973f29.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-1c76e86f.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-d9bf182b.js", "assets/js/en-cfd26acf.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css", "assets/js/page-activity-Championship-96fd1a73.js", "assets/js/page-activity-Bonus-ec30a0e1.js", "assets/css/page-activity-Bonus-608b6579.css", "assets/css/page-activity-Championship-0dbc2b73.css", "assets/css/page-home-other-04e8e2ef.css"]),
    meta: {
        title: "home",
        tabBar: !0,
        keepAlive: !1
    }
});
const _e = Tt(Vo)
  , Be = Bt();
ka(_e);
Be.use(Pt);
_e.use(Ie).use(Be);
_e.mount("#app");
