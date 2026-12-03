import {
    G as F,
    z as R,
    B as X,
    H as V,
    aA as U,
    I as $,
    Q as u,
    av as z,
    O as t,
    N as C,
    J as e,
    ar as j,
    P as n,
    ax as x,
    aC as Z,
    aD as ee,
    R as te,
    r as b,
    C as oe,
    ao as se,
    K as ne,
    u as J,
    aB as pe,
    aF as _e,
    F as H,
    T as ge,
    w as ye
} from "./common.modules-2b973f29.js";
import {
    V as Q,
    a as me
} from "./page-login-index.vue_vue_type_script_setup_true_lang.ts-12836d84.js";
import {
    b as K,
    _ as L,
    a3 as he,
    G as we,
    b$ as be,
    A as M,
    c0 as $e,
    g as N,
    J as Ce,
    bJ as xe,
    bE as Se,
    bF as W,
    bK as Ve,
    d as ke,
    y as Te,
    aT as De,
    c1 as Ge,
    c2 as Be,
    L as Pe
} from "./page-activity-ActivityDetail-1c76e86f.js";
import {
    b as Ie
} from "./page-arupi-arupi_v2-4287c0cd.js";
const ie = a => (Z("data-v-2c18a1cc"), a = a(), ee(), a),
    Me = {
        class: "info-dialog"
    },
    Ne = {
        class: "info-dialog-header"
    },
    Oe = ie(() => e("span", {
        class: "info-dialog-header-left"
    }, null, -1)),
    Ae = ie(() => e("span", {
        class: "info-dialog-header-right"
    }, null, -1)),
    je = {
        class: "info-dialog-content"
    },
    ze = {
        class: "info-dialog-footer"
    },
    Fe = F({
        __name: "DiaLogOther",
        props: {
            show: {
                type: Boolean,
                default: !1
            },
            title: {
                type: String,
                default: ""
            },
            confirmText: {
                type: String,
                default: ""
            },
            showCancelBtn: {
                type: Boolean,
                default: !1
            },
            cancelText: {
                type: String,
                default: ""
            }
        },
        emits: ["update:show", "confirm", "cancel", "beforeClose"],
        setup(a, {
            emit: o
        }) {
            const _ = a,
                {
                    t: m
                } = R(),
                G = X({
                    get() {
                        return _.show || !1
                    },
                    set(r) {
                        o("update:show", r)
                    }
                });

            function c() {}
            return (r, i) => {
                const g = V("van-dialog"),
                    l = U("lazy");
                return C(), $("div", Me, [u(g, {
                    show: G.value,
                    "onUpdate:show": i[1] || (i[1] = y => G.value = y),
                    onCancel: i[2] || (i[2] = () => {
                        o("cancel")
                    }),
                    onConfirm: i[3] || (i[3] = () => {
                        o("confirm")
                    }),
                    "cancel-button-text": a.cancelText || t(m)("cancel"),
                    "confirm-button-text": a.confirmText || t(m)("confirm"),
                    "show-cancel-button": a.showCancelBtn,
                    "before-close": c
                }, {
                    default: z(() => [e("div", null, [e("div", Ne, [Oe, j(r.$slots, "header", {}, () => [e("h5", null, n(a.title), 1)], !0), Ae]), e("div", je, [j(r.$slots, "content", {}, () => [e("div", null, n(r.$t("contentsHere")), 1)], !0)]), e("div", ze, [j(r.$slots, "footer", {}, () => [x(e("img", {
                        onClick: i[0] || (i[0] = () => {
                            o("update:show", !1)
                        })
                    }, null, 512), [
                        [l, t(K)("main", "close")]
                    ])], !0)])])]),
                    _: 3
                }, 8, ["show", "cancel-button-text", "confirm-button-text", "show-cancel-button"])])
            }
        }
    });
const Re = L(Fe, [
        ["__scopeId", "data-v-2c18a1cc"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/common/DiaLogOther.vue"]
    ]),
    Ue = {
        class: "gverify-container"
    },
    Ke = {
        class: "gverify-container-header"
    },
    Le = {
        class: "gverify-container-header-belly"
    },
    qe = {
        alt: ""
    },
    Ee = {
        class: "gverify-container-content"
    },
    Ye = {
        class: "gverify-container-content-item"
    },
    Je = {
        class: "gverify-container-content-item-title"
    },
    He = {
        alt: ""
    },
    Qe = {
        class: "gverify-container-content-item-tip"
    },
    We = {
        class: "gverify-container-content-item-tip"
    },
    Xe = {
        class: "gravity-container-modal"
    },
    Ze = {
        class: "popup-content"
    },
    et = {
        key: 0,
        class: "box"
    },
    tt = {
        class: "info"
    },
    ot = {
        class: "txt"
    },
    st = {
        class: "txt"
    },
    nt = {
        key: 1,
        class: "box"
    },
    it = {
        class: "info"
    },
    at = {
        class: "txt"
    },
    lt = {
        class: "txt"
    },
    ct = {
        key: 2,
        class: "box"
    },
    rt = {
        class: "label"
    },
    dt = ["placeholder"],
    ut = {
        class: "lab"
    },
    vt = {
        class: "other"
    },
    ft = F({
        __name: "index",
        setup(a) {
            const {
                t: o
            } = R(), _ = te(), m = he(), c = we().getUserInfo;
            let r = b(o("pwdVerify")),
                i = b(0),
                g = b(!1);
            const l = b(""),
                y = b(!1),
                k = b([]),
                O = {
                    text: "name",
                    value: "code"
                },
                {
                    isGoogleVerifySms: h,
                    isGoogleVerifyEmail: T,
                    registerState: A
                } = be();
            A();
            const p = async d => {
                var I, D;
                const s = await M($e({
                    verifyCode: l.value.toString(),
                    verifyType: d
                }));
                console.log(s), (I = s == null ? void 0 : s.data) != null && I.secret && _.push({
                    name: "GoogleVerify-BindGoogle",
                    query: {
                        secret: (D = s.data) == null ? void 0 : D.secret,
                        type: 0
                    }
                })
            };
            oe(() => {});
            const v = b(!1),
                B = () => {
                    l.value = "", m.setCountDown(0), c.regType === 1 ? h.value ? (i.value = 1, g.value = !0) : c.verifyMethods.email !== "" && T.value ? (i.value = 2, g.value = !0) : i.value = 0 : T.value ? (i.value = 2, g.value = !0) : c.verifyMethods.mobile !== "" && h.value ? (i.value = 1, g.value = !0) : i.value = 0, r.value = f(i.value), v.value = !0
                },
                f = d => {
                    let s = "";
                    switch (d) {
                        case 0:
                            s = o("pwdVerify");
                            break;
                        case 1:
                            s = o("SMSVerify");
                            break;
                        case 2:
                            s = o("emailverification");
                            break;
                        default:
                            s = o("pwdVerify");
                            break
                    }
                    return s
                },
                P = () => {
                    if (i.value === 1 || i.value === 2) {
                        if (!l.value) return J(o("noVerifyCodeFound"))
                    } else if (!l.value) return J(o("pwdNull"));
                    let d = ae(i.value);
                    p(d)
                },
                ae = d => {
                    let s = 1;
                    switch (d) {
                        case 0:
                            s = 2;
                            break;
                        case 1:
                            s = 1;
                            break;
                        case 2:
                            s = 4;
                            break;
                        default:
                            s = 2;
                            break
                    }
                    return s
                },
                le = () => {
                    y.value = !0, T.value && c.verifyMethods.email !== "" && h.value && c.verifyMethods.mobile !== "" ? k.value = [{
                        name: o("SMSVerify"),
                        code: 1
                    }, {
                        name: o("emailverification"),
                        code: 2
                    }] : T.value && c.verifyMethods.email !== "" ? k.value = [{
                        name: o("emailverification"),
                        code: 2
                    }] : h.value && c.verifyMethods.mobile !== "" && (k.value = [{
                        name: o("SMSVerify"),
                        code: 1
                    }])
                },
                ce = ({
                    selectedOptions: d
                }) => {
                    r.value = f(d[0].code), i.value = d[0].code, y.value = !1
                },
                q = async () => {
                    if (i.value === 1)
                        if (await M(Se({
                                phone: c.verifyMethods.mobile,
                                codeType: W.openGoogle
                            }))) H(o("sendSuccess"));
                        else return -1;
                    else if (await M(Ve({
                            email: c.verifyMethods.email,
                            emailType: W.openGoogle
                        }))) H(o("sendSuccess"));
                    else return -1
                };

            function re() {
                _.push({
                    name: "CustomerService"
                })
            }

            function de() {
                _.push({
                    name: "rpwd"
                })
            }
            return (d, s) => {
                const I = V("NavBar"),
                    D = V("svg-icon"),
                    ue = V("van-icon"),
                    ve = V("van-picker"),
                    fe = V("van-popup"),
                    E = U("lazy");
                return C(), $(ne, null, [e("div", Ue, [e("div", Ke, [u(I, {
                    title: t(o)("googleAuthenticator"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: s[0] || (s[0] = w => t(_).go(-1))
                }, null, 8, ["title"]), e("div", Le, [x(e("img", qe, null, 512), [
                    [E, t(K)("main", "googleVerifyBg")]
                ])])]), e("div", Ee, [e("div", Ye, [e("div", Je, [x(e("img", He, null, 512), [
                    [E, t(N)("wallet", "hint")]
                ]), e("span", null, n(t(o)("googleIllustrate")), 1)]), e("div", Qe, [u(D, {
                    name: "hint"
                }), e("span", null, n(t(o)("googleTip1")), 1)]), e("div", We, [u(D, {
                    name: "hint"
                }), e("span", null, n(t(o)("googleTip2")), 1)])])]), e("div", {
                    class: "gverify-container-button",
                    onClick: B
                }, n(t(o)("turnGoogle")), 1)]), se(" 修改 短信&&密码验证弹窗修改 "), e("div", Xe, [u(Re, {
                    show: v.value,
                    "onUpdate:show": s[6] || (s[6] = w => v.value = w),
                    onConfirm: P,
                    onCancel: le,
                    showCancelBtn: t(g),
                    cancelText: t(o)("otherverificationmethods"),
                    title: t(r)
                }, {
                    content: z(() => {
                        var w, Y;
                        return [e("div", Ze, [t(i) === 1 ? (C(), $("div", et, [e("div", tt, [e("p", ot, n(t(o)("googleTip3")), 1), e("p", st, n(t(o)("googleTip4", [t(Ce)()])), 1)]), u(Q, {
                            value: l.value,
                            "onUpdate:value": s[1] || (s[1] = S => l.value = S),
                            isShowVerifyT: !1,
                            sendFunc: q,
                            typeP: "updatePhone"
                        }, null, 8, ["value"])])) : t(i) === 2 ? (C(), $("div", nt, [e("div", it, [e("p", at, n(t(o)("googleTip3")), 1), e("p", lt, n(t(o)("googleTip7", [t(xe)((Y = (w = t(c)) == null ? void 0 : w.verifyMethods) == null ? void 0 : Y.email)])), 1)]), u(Q, {
                            value: l.value,
                            "onUpdate:value": s[2] || (s[2] = S => l.value = S),
                            isShowVerifyT: !1,
                            sendFunc: q,
                            typeP: "updatePhone"
                        }, null, 8, ["value"])])) : (C(), $("div", ct, [e("label", rt, [u(D, {
                            name: "editPswIcon",
                            class: "img"
                        }), pe(" " + n(t(o)("withdrawDialogDesc2")), 1)]), x(e("input", {
                            class: "input",
                            maxlength: "20",
                            "onUpdate:modelValue": s[3] || (s[3] = S => l.value = S),
                            type: "password",
                            placeholder: t(o)("withdrawDialogPh")
                        }, null, 8, dt), [
                            [_e, l.value]
                        ]), e("p", ut, [u(ue, {
                            class: "icon",
                            name: "warning-o"
                        }), e("span", null, n(t(o)("withdrawDialogDesc3")), 1)]), e("div", vt, [e("span", {
                            class: "pwd",
                            onClick: s[4] || (s[4] = S => de())
                        }, n(t(o)("withdrawDialogDesc4")), 1), e("span", {
                            class: "service",
                            onClick: s[5] || (s[5] = S => re())
                        }, n(t(o)("withdrawDialogDesc5")), 1)])]))])]
                    }),
                    _: 1
                }, 8, ["show", "showCancelBtn", "cancelText", "title"])]), u(fe, {
                    show: y.value,
                    "onUpdate:show": s[8] || (s[8] = w => y.value = w),
                    round: "",
                    position: "bottom"
                }, {
                    default: z(() => [u(ve, {
                        "columns-field-names": O,
                        columns: k.value,
                        onCancel: s[7] || (s[7] = w => y.value = !1),
                        onConfirm: ce
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])], 64)
            }
        }
    });
const pt = L(ft, [
        ["__scopeId", "data-v-1911143a"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/main/GoogleVerify/index.vue"]
    ]),
    qt = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: pt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    _t = a => (Z("data-v-85031541"), a = a(), ee(), a),
    gt = {
        class: "gverify-container"
    },
    yt = {
        class: "gverify-container-header"
    },
    mt = {
        class: "gverify-container-header-belly"
    },
    ht = {
        alt: ""
    },
    wt = {
        class: "gverify-container-content"
    },
    bt = {
        class: "gverify-container-content-item"
    },
    $t = _t(() => e("div", {
        class: "gverify-container-content-code"
    }, [e("canvas", {
        id: "qr-code"
    })], -1)),
    Ct = {
        class: "gverify-container-content-item-title"
    },
    xt = {
        alt: ""
    },
    St = {
        class: "gverify-container-content-item-text"
    },
    Vt = {
        class: "gverify-container-content-item-tip"
    },
    kt = {
        class: "gverify-container-footer"
    },
    Tt = {
        class: "gverify-container-content-item footer-wrapper"
    },
    Dt = {
        class: "gverify-container-content-item-title"
    },
    Gt = {
        alt: ""
    },
    Bt = {
        class: "gverify-container-content-item-steps"
    },
    Pt = {
        alt: ""
    },
    It = {
        class: "gverify-container-content-item-steps"
    },
    Mt = {
        class: "gverify-container-content-item-steps"
    },
    Nt = {
        class: "gverify-container-content-item-steps"
    },
    Ot = {
        class: "gverify-container-content-item-steps"
    },
    At = {
        key: 0
    },
    jt = {
        key: 1
    },
    zt = F({
        __name: "index",
        setup(a) {
            const {
                t: o
            } = R(), _ = te(), m = ge(), {
                maxDate: G
            } = ke(0), c = ye(G).startOf("day").format("YYYY-MM-DD"), r = m.query.secret, i = X(() => Te().getProjectName), g = `otpauth://totp/${c}?secret=${m.query.secret}&issuer=${i.value}`, l = Number(m.query.type), y = async (p, v) => {
                const B = v == 0 ? Ge({
                        googleCode: p
                    }) : Be({
                        googleCode: p
                    }),
                    f = await M(B);
                (f == null ? void 0 : f.code) == 0 && _.push({
                    name: "main"
                })
            }, k = () => {
                De("https://support.google.com/accounts/answer/1066447", 1)
            }, O = () => {
                h.value = !0
            }, h = b(!1), T = p => {
                y(p, l)
            };

            function A() {
                Ie.toCanvas(document.getElementById("qr-code"), g, p => {
                    p && console.error(p)
                })
            }
            return oe(() => {
                A()
            }), (p, v) => {
                const B = V("NavBar"),
                    f = U("lazy");
                return C(), $(ne, null, [e("div", gt, [e("div", yt, [u(B, {
                    title: t(o)("googleVerify"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: v[0] || (v[0] = P => t(_).go(-1))
                }, null, 8, ["title"]), e("div", mt, [x(e("img", ht, null, 512), [
                    [f, t(K)("main", "googleVerifyBg")]
                ])])]), e("div", wt, [e("div", bt, [$t, e("div", Ct, [x(e("img", xt, null, 512), [
                    [f, t(N)("main", "googleKey")]
                ]), e("span", null, n(t(o)("safeKey")), 1)]), e("div", St, n(t(r)), 1), e("div", {
                    class: "gverify-container-content-item-button",
                    onClick: v[1] || (v[1] = P => t(Pe)(t(r)))
                }, n(t(o)("copyKey")), 1), e("div", Vt, n(t(o)("tipSaveKeyProperly")), 1)])]), e("div", kt, [e("div", Tt, [e("div", Dt, [x(e("img", Gt, null, 512), [
                    [f, t(N)("main", "privacyIcon")]
                ]), e("span", null, n(t(o)("bindStep")), 1)]), e("div", Bt, " 1." + n(t(o)("tipDownloadGoogleVerify")), 1), e("div", {
                    class: "footer-wrapper-button",
                    onClick: k
                }, [x(e("img", Pt, null, 512), [
                    [f, t(N)("main", "gverifyDownload")]
                ]), e("span", null, n(t(o)("downloadGoogleVerify")), 1)]), e("div", It, " 2." + n(t(o)("tipCopyKeyToBind")), 1), e("div", Mt, " 3." + n(t(o)("tipAddNewAccount")), 1), e("div", Nt, " 4." + n(t(o)("tipNametheAccountPasteTheKey")), 1), e("div", Ot, " 5." + n(t(o)("tipGenerateSuccessCode")), 1)])]), e("div", {
                    class: "gverify-container-button",
                    onClick: O
                }, [t(l) === 0 ? (C(), $("span", At, n(t(o)("confirmBinding")), 1)) : (C(), $("span", jt, n(t(o)("closeGoogle")), 1))])]), se(" 验证弹窗 "), u(me, {
                    showPopup: h.value,
                    onOnConfirm: T,
                    onOnBack: v[2] || (v[2] = P => h.value = !1)
                }, null, 8, ["showPopup"])], 64)
            }
        }
    });
const Ft = L(zt, [
        ["__scopeId", "data-v-85031541"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/main/GoogleVerify/BindGoogle/index.vue"]
    ]),
    Et = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ft
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    Re as D, Et as a, qt as i
};