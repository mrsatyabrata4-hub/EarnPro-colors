import {
    G as te,
    z as me,
    aW as Ot,
    C as _e,
    I as c,
    J as e,
    O as $,
    ao as b,
    aB as L,
    P as t,
    F as Fe,
    N as l,
    aw as wt,
    r as g,
    H as V,
    ar as at,
    Q as p,
    au as fe,
    av as Z,
    Z as ya,
    u as E,
    aC as Se,
    aD as Ie,
    R as ve,
    A as he,
    K as Q,
    M as ke,
    ap as oe,
    B as j,
    ax as le,
    ay as pt,
    aF as ye,
    T as Ae,
    aA as ze,
    $ as je,
    E as ft,
    b1 as Bt,
    t as ga,
    bC as ba,
    bG as ka,
    b6 as Mt,
    p as _t,
    X as $a,
    az as Ut,
    bF as Ca
} from "./common.modules-2b973f29.js";
import {
    bc as Je,
    a4 as Be,
    A as X,
    cr as Dt,
    g as be,
    c as ce,
    b as rt,
    _ as ae,
    d0 as Ta,
    dS as Xe,
    bS as Na,
    bT as Sa,
    L as Ke,
    dT as Ia,
    dU as Lt,
    d7 as Aa,
    y as Ue,
    dV as De,
    a1 as qt,
    dW as Wa,
    a5 as jt,
    a3 as yt,
    G as Ft,
    dj as Ba,
    aa as Ze,
    dX as Ua,
    dY as Da,
    ab as Pa,
    h as lt,
    dZ as zt,
    d_ as Ra,
    d$ as Ge,
    c$ as Ee,
    bF as $e,
    e0 as Va,
    cn as st,
    e1 as Et,
    e2 as Oa,
    e3 as Ma,
    e4 as xt,
    e5 as dt,
    e6 as La,
    e7 as qa,
    e8 as ja,
    e9 as Fa,
    ea as za,
    eb as Ea,
    ec as xa,
    ed as Ht,
    dF as Kt,
    ee as Ha,
    ef as Ka,
    df as Za,
    eg as Ga,
    d1 as Qa,
    eh as Ya,
    bZ as Xa,
    ei as Ja
} from "./page-activity-ActivityDetail-1c76e86f.js";
import {
    P as en,
    v as Zt,
    c as Gt
} from "./page-login-index.vue_vue_type_script_setup_true_lang.ts-12836d84.js";
import {
    E as et
} from "./page-activity-Bonus-ec30a0e1.js";
import {
    L as tn
} from "./page-activity-DailySignIn-21caa23c.js";
import {
    D as mt
} from "./page-activity-Championship-96fd1a73.js";
import {
    N as an
} from "./page-wallet-Recharge-3513c457.js";
import {
    u as nn,
    a as xe,
    S as He
} from "./page-test-index.vue_vue_type_script_setup_true_lang.tsx-0c94ec49.js";
import {
    S as sn
} from "./page-promotion-MyInvitation-d2e26086.js";
const on = {
        class: "balanceAssets"
    },
    ln = {
        class: "balanceAssets__header"
    },
    rn = {
        class: "balanceAssets__header__left"
    },
    dn = ["src"],
    cn = {
        class: "balanceAssets__main"
    },
    un = ["src"],
    vn = te({
        __name: "BalanceAssetsW",
        props: {
            data_NewSetWithdrawal: {
                type: null,
                required: !0
            },
            withdrawalsrule: {
                type: null,
                required: !0
            }
        },
        setup(f) {
            const n = f,
                {
                    t: o
                } = me();
            Je();
            const {
                setLoading: m
            } = Be(), i = Ot(n, "withdrawalsrule");
            async function r() {
                m(!0);
                const d = await X(Dt());
                d && (i.value.amount = d.data.amount, Fe(o("refreshSuccess"))), m(!1)
            }
            return _e(async () => {
                const d = await X(Dt());
                d && (i.value.amount = d.data.amount)
            }), (d, s) => (l(), c("div", on, [e("div", ln, [e("div", rn, [e("img", {
                src: $(be)("wallet", "balance")
            }, null, 8, dn), b(" 可用余额 "), L(" " + t(d.$t("vailableBalance")), 1)])]), e("div", cn, [e("p", null, t($(ce)(i.value.amount)), 1), e("img", {
                src: $(rt)("wallet/recharge", "refresh"),
                alt: "",
                onClick: r
            }, null, 8, un)])]))
        }
    });
const pn = ae(vn, [
        ["__scopeId", "data-v-0879c174"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/BalanceAssetsW.vue"]
    ]),
    gt = f => (Se("data-v-6981cc49"), f = f(), Ie(), f),
    _n = {
        class: "otp"
    },
    mn = {
        class: "otp-header"
    },
    hn = gt(() => e("span", {
        class: "otp-header-left"
    }, null, -1)),
    wn = gt(() => e("span", {
        class: "otp-header-right"
    }, null, -1)),
    fn = {
        class: "otp-content"
    },
    yn = {
        class: "otp-hit"
    },
    gn = {
        key: 0
    },
    bn = {
        class: "otp-title"
    },
    kn = {
        key: 0,
        class: "otp-title"
    },
    $n = {
        class: "otp-title"
    },
    Cn = {
        class: "otp-btns"
    },
    Tn = {
        class: "otp-footer"
    },
    Nn = gt(() => e("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none"
    }, [e("path", {
        d: "M30 57C44.9117 57 57 44.9117 57 30C57 15.0883 44.9117 3 30 3C15.0883 3 3 15.0883 3 30C3 44.9117 15.0883 57 30 57Z",
        stroke: "white",
        "stroke-width": "4",
        "stroke-linejoin": "round"
    }), e("path", {
        d: "M43 17L17 43",
        stroke: "white",
        "stroke-width": "4",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    }), e("path", {
        d: "M17 17L43 43",
        stroke: "white",
        "stroke-width": "4",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    })], -1)),
    Sn = [Nn],
    In = te({
        __name: "otp",
        props: {
            code: {
                type: String,
                default: ""
            },
            mobile: {
                type: String,
                default: ""
            },
            bank: {
                type: String,
                default: ""
            },
            upi: {
                type: String,
                default: ""
            },
            bid: {
                type: Number
            },
            withdrawalId: {
                type: Number
            },
            withdrawalAmount: {
                type: Number
            }
        },
        emits: ["update:code", "confirm", "close"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                {
                    code: m
                } = wt(o, n),
                i = g(""),
                {
                    t: r
                } = me(),
                {
                    close: d
                } = nn(),
                {
                    getOTPCode: s,
                    getWithdrawalOTPCode: h,
                    getWithdrawalUsendOtpByWithdrawId: w,
                    isCount: a,
                    seconds: _
                } = Ta({
                    time: 60
                }),
                u = async () => {
                    if (o.withdrawalId) {
                        await w({
                            withdrawId: o.withdrawalId,
                            categoryId: 27
                        });
                        return
                    }
                    if (o.bid) {
                        await h({
                            categoryId: 27,
                            bid: o.bid
                        });
                        return
                    }
                    await s({
                        categoryId: 27,
                        mobileNo: o.mobile,
                        accountNo: o.upi,
                        bankCode: o.bank
                    })
                },
                U = () => {
                    d(), n("close")
                },
                v = async () => {
                    if (m.value) {
                        if (o.bank === "slice" && !i.value) return E(r("enterPin"));
                        n("confirm", i.value)
                    }
                };
            return (I, y) => {
                const A = V("van-field"),
                    T = V("van-button");
                return l(), c("div", _n, [e("div", mn, [hn, at(I.$slots, "header", {}, () => [e("h5", null, t($(r)("verifyOpt")), 1)], !0), wn]), e("div", fn, [e("div", null, [e("div", yn, [e("p", null, t(f.withdrawalAmount !== 0 ? I.$t("paymentTips") : I.$t("currentPaymentTips")) + "！", 1), e("p", null, t(I.$t("paymentMethod")) + "：" + t($(Xe)(f.bank)), 1), e("p", null, "UPI ID ： " + t(f.upi), 1), f.withdrawalAmount ? (l(), c("p", gn, t(I.$t("withdrawalA")) + " : " + t($(ce)(f.withdrawalAmount)), 1)) : b("v-if", !0)]), e("div", bn, t(I.$t("phoneN")), 1), p(A, {
                    center: "",
                    type: "digit",
                    placeholder: I.$t("phoneN"),
                    disabled: !0,
                    "model-value": f.mobile
                }, null, 8, ["placeholder", "model-value"]), f.bank === "slice" ? (l(), c("div", kn, t(I.$t("pin")), 1)) : b("v-if", !0), f.bank === "slice" ? (l(), fe(A, {
                    key: 1,
                    center: "",
                    type: "digit",
                    modelValue: i.value,
                    "onUpdate:modelValue": y[0] || (y[0] = N => i.value = N),
                    maxlength: 4,
                    min: 0,
                    max: 9999,
                    placeholder: I.$t("enterPin")
                }, null, 8, ["modelValue", "placeholder"])) : b("v-if", !0), e("div", $n, t(I.$t("VerificationCode")), 1), p(A, {
                    center: "",
                    type: "digit",
                    placeholder: I.$t("phEnterVerificationCode"),
                    maxlength: 6,
                    modelValue: $(m),
                    "onUpdate:modelValue": y[1] || (y[1] = N => ya(m) ? m.value = N : null)
                }, {
                    button: Z(() => [p(T, {
                        class: "otp-code",
                        disabled: $(a),
                        size: "small",
                        type: "primary",
                        onClick: u
                    }, {
                        default: Z(() => [L(t($(a) ? `${$(_)}S` : I.$t("send")), 1)]),
                        _: 1
                    }, 8, ["disabled"])]),
                    _: 1
                }, 8, ["placeholder", "modelValue"])]), e("div", Cn, [p(T, {
                    type: "primary",
                    disabled: !$(m),
                    onClick: v
                }, {
                    default: Z(() => [L(t(I.$t("submit")), 1)]),
                    _: 1
                }, 8, ["disabled"]), p(T, {
                    onClick: U
                }, {
                    default: Z(() => [L(t(I.$t("cancel")), 1)]),
                    _: 1
                })])]), e("div", Tn, [at(I.$slots, "footer", {}, () => [e("span", {
                    onClick: U
                }, Sn)], !0)])])
            }
        }
    });
const ct = ae(In, [
        ["__scopeId", "data-v-6981cc49"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/otp.vue"]
    ]),
    An = {
        class: "rechargeh__container"
    },
    Wn = {
        class: "rechargeh__container-head"
    },
    Bn = {
        class: "rechargeh__container-content"
    },
    Un = {
        class: "rechargeh__container-content__item-header ar-1px-b"
    },
    Dn = {
        class: "rechargeh__container-content__item-body"
    },
    Pn = {
        key: 0
    },
    Rn = {
        class: "rechargeh__container-footer"
    },
    Vn = te({
        __name: "WithdrawHistory",
        setup(f, {
            expose: n
        }) {
            const o = ve(),
                {
                    setLoading: m
                } = Be(),
                {
                    t: i
                } = me(),
                r = g([]),
                d = he({
                    pageNo: 1,
                    pageSize: 5,
                    startDate: "",
                    endDate: "",
                    state: -1,
                    type: -1
                }),
                s = g({}),
                h = g(""),
                w = g(!1),
                a = v => {
                    s.value = Object.assign({}, v.upiAccountInfo || {}, {
                        withdrawID: v.withdrawID
                    }), w.value = !0
                };

            function _() {
                o.push({
                    name: "WithdrawHistory"
                })
            }
            async function u() {
                m(!0);
                const v = await X(Ia(d));
                v && (r.value = v.data.list), m(!1)
            }
            const U = async () => {
                var I;
                await X(Lt({
                    withdrawId: (I = s.value) == null ? void 0 : I.withdrawID,
                    smsCode: h.value,
                    categoryId: 27
                })) && (w.value = !1, Fe({
                    type: "success",
                    message: i("verifySuccess"),
                    duration: 2e3
                }), await u())
            };
            return _e(async () => {
                await u()
            }), n({
                getWithdrawLog: u
            }), (v, I) => {
                const y = V("svg-icon"),
                    A = V("van-button"),
                    T = V("van-dialog");
                return l(), c("div", An, [e("div", Wn, [p(y, {
                    name: "historyHead"
                }), e("h1", null, t(v.$t("whTitle5")), 1)]), e("div", Bn, [r.value.length > 0 ? (l(!0), c(Q, {
                    key: 0
                }, ke(r.value, (N, q) => (l(), c("div", {
                    class: "rechargeh__container-content__item",
                    key: q
                }, [b(' <div class="rechargeh__container-content__item-header ar-1px-b" @click="onToDetail(item.state)"> '), e("div", Un, [e("span", null, t(v.$t("withdraw")), 1), e("span", {
                    class: oe({
                        stateR: N.state === 0,
                        stateG: N.state === 1
                    })
                }, [L(t($(Na)($(Sa).WithdrawState, N.state)) + " ", 1), b(' <van-icon name="arrow" /> ')], 2)]), e("div", Dn, [e("div", null, [e("span", null, t(v.$t("amount")), 1), e("span", null, t($(ce)(N.price)), 1)]), e("div", null, [e("span", null, t(v.$t("type")), 1), e("span", null, t(N.withdrawName), 1)]), e("div", null, [e("span", null, t(v.$t("time")), 1), e("span", null, t(N.addTime), 1)]), e("div", null, [e("span", null, t(v.$t("orderNo")), 1), e("span", null, t(N.withdrawNumber), 1), p(y, {
                    onClick: S => $(Ke)(N.withdrawNumber.toString()),
                    name: "copy"
                }, null, 8, ["onClick"])]), N.needKycConnect && N.state === 3 && N.type == 27 ? (l(), c("div", Pn, [p(A, {
                    size: "small",
                    onClick: S => a(N),
                    type: "danger",
                    block: ""
                }, {
                    default: Z(() => [L(t(v.$t("verifyOpt")), 1)]),
                    _: 2
                }, 1032, ["onClick"])])) : b("v-if", !0)])]))), 128)) : (l(), fe(et, {
                    key: 1
                }))]), e("div", Rn, [e("button", {
                    onClick: _
                }, t(v.$t("allRecords")), 1)]), p(T, {
                    teleport: "body",
                    show: w.value,
                    "onUpdate:show": I[2] || (I[2] = N => w.value = N),
                    showConfirmButton: !1,
                    width: "fit-content",
                    "lazy-render": ""
                }, {
                    default: Z(() => [p(ct, {
                        withdrawalId: s.value.withdrawID,
                        bank: s.value.bankCode,
                        upi: s.value.accountNo,
                        mobile: s.value.mobileNO,
                        code: h.value,
                        "onUpdate:code": I[0] || (I[0] = N => h.value = N),
                        onConfirm: U,
                        onClose: I[1] || (I[1] = N => w.value = !1)
                    }, null, 8, ["withdrawalId", "bank", "upi", "mobile", "code"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const ht = ae(Vn, [
        ["__scopeId", "data-v-30972a14"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/WithdrawHistory.vue"]
    ]),
    On = {
        class: "withdrawWay"
    },
    Mn = ["src"],
    Ln = ["src"],
    qn = {
        key: 0,
        class: "gift"
    },
    jn = ["src"],
    Fn = ["src"],
    zn = ["src"],
    En = ["src"],
    xn = ["onClick"],
    Hn = ["src"],
    Kn = ["src"],
    Zn = te({
        __name: "withdrawalTypes",
        props: {
            data_NewSetWithdrawal: {
                type: null,
                required: !0
            },
            withdrawalTypeslist: {
                type: Array,
                required: !0
            },
            c2cAward: {
                type: Number,
                required: !0
            },
            maxRechargeRifts: {
                type: Number,
                required: !0
            },
            ArRechargeRifts: {
                type: Number,
                required: !0
            }
        },
        emits: ["onSelectWithdrawalType"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                m = j(() => o.withdrawalTypeslist.find(s => s.withdrawID == 20)),
                i = j(() => o.withdrawalTypeslist.find(s => s.withdrawID == 21)),
                r = j(() => o.withdrawalTypeslist.find(s => s.withdrawID == 22));

            function d(s) {
                n("onSelectWithdrawalType", s)
            }
            return (s, h) => (l(), c("div", On, [m.value ? (l(), c("div", {
                key: 0,
                class: oe(["c2c", {
                    active: s.data_NewSetWithdrawal.type == 20
                }]),
                onClick: h[0] || (h[0] = w => d({
                    withdrawID: 20
                }))
            }, [s.data_NewSetWithdrawal.type != m.value.withdrawID ? (l(), c("img", {
                key: 0,
                src: m.value.withBeforeImgUrl
            }, null, 8, Mn)) : (l(), c("img", {
                key: 1,
                src: m.value.withAfterImgUrl
            }, null, 8, Ln)), e("div", null, [e("div", null, t(m.value.name), 1), s.c2cAward > 0 ? (l(), c(Q, {
                key: 0
            }, [L(t(s.$t("c2cEGReward", [s.c2cAward ? $(Aa)(s.c2cAward, 100) : 0])), 1)], 64)) : b("v-if", !0)])], 2)) : b("v-if", !0), i.value ? (l(), c("div", {
                key: 1,
                class: oe(["c2c Ar", {
                    active: s.data_NewSetWithdrawal.type == 21
                }]),
                onClick: h[1] || (h[1] = w => d({
                    withdrawID: 21
                }))
            }, [s.maxRechargeRifts > 0 || s.ArRechargeRifts > 0 ? (l(), c("div", qn, [e("span", null, t(s.maxRechargeRifts > 0 ? `${s.maxRechargeRifts}%` : "") + t(s.ArRechargeRifts > 0 ? `+${s.ArRechargeRifts}%` : ""), 1)])) : b("v-if", !0), s.data_NewSetWithdrawal.type != i.value.withdrawID ? (l(), c("img", {
                key: 1,
                src: i.value.withBeforeImgUrl
            }, null, 8, jn)) : (l(), c("img", {
                key: 2,
                src: i.value.withAfterImgUrl
            }, null, 8, Fn)), e("div", null, [e("div", null, t(i.value.name), 1), e("p", null, t(i.value.withdrawTip || s.$t("withdrawTip5")), 1)])], 2)) : b("v-if", !0), r.value ? (l(), c("div", {
                key: 2,
                class: oe(["c2c Ar", {
                    active: s.data_NewSetWithdrawal.type == 22
                }]),
                onClick: h[2] || (h[2] = w => d({
                    withdrawID: 22
                }))
            }, [s.data_NewSetWithdrawal.type != r.value.withdrawID ? (l(), c("img", {
                key: 0,
                src: r.value.withBeforeImgUrl
            }, null, 8, zn)) : (l(), c("img", {
                key: 1,
                src: r.value.withAfterImgUrl
            }, null, 8, En)), e("div", null, [e("div", null, t(r.value.name), 1)])], 2)) : b("v-if", !0), (l(!0), c(Q, null, ke(s.withdrawalTypeslist, w => (l(), c(Q, {
                key: w.withdrawID
            }, [
                [20, 21, 22].includes(w.withdrawID) ? b("v-if", !0) : (l(), c("div", {
                    key: 0,
                    class: oe({
                        select: s.data_NewSetWithdrawal.type == w.withdrawID
                    }),
                    onClick: a => d(w)
                }, [e("div", null, [s.data_NewSetWithdrawal.type != w.withdrawID ? (l(), c("img", {
                    key: 0,
                    src: w.withBeforeImgUrl
                }, null, 8, Hn)) : (l(), c("img", {
                    key: 1,
                    src: w.withAfterImgUrl
                }, null, 8, Kn))]), e("span", null, t(w.name), 1)], 10, xn))
            ], 64))), 128))]))
        }
    });
const Gn = ae(Zn, [
        ["__scopeId", "data-v-9bae072d"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/withdrawalTypes.vue"]
    ]),
    Qn = {
        class: "quickWay"
    },
    Yn = {
        class: "quickWay-title"
    },
    Xn = {
        class: "quickWay-list"
    },
    Jn = ["onClick"],
    es = te({
        __name: "upiQuickTypes",
        props: {
            bankList: {
                type: Array,
                required: !0
            },
            bankCode: {
                type: String,
                required: !0
            }
        },
        emits: ["onSelectWithdrawalType"],
        setup(f, {
            emit: n
        }) {
            function o(m) {
                n("onSelectWithdrawalType", m.bankCode)
            }
            return (m, i) => {
                const r = V("svg-icon");
                return l(), c("div", Qn, [e("div", Yn, [p(r, {
                    name: "bankCard"
                }), e("p", null, t(m.$t("paymentMethods")), 1)]), e("div", Xn, [(l(!0), c(Q, null, ke(m.bankList, d => (l(), c("div", {
                    class: oe(["quickWay-item", {
                        select: m.bankCode == d.bankCode
                    }]),
                    onClick: s => o(d),
                    key: d.bankCode
                }, [e("div", null, [p(r, {
                    name: d.bankCode
                }, null, 8, ["name"])]), e("span", null, t(d.bankName), 1)], 10, Jn))), 128))])])
            }
        }
    });
const ts = ae(es, [
        ["__scopeId", "data-v-f10a2e73"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/upiQuickTypes.vue"]
    ]),
    as = {
        class: "explain"
    },
    ns = {
        key: 0,
        class: "Withdraw__content-paymoney"
    },
    ss = {
        class: "Withdraw__content-paymoney__title"
    },
    os = {
        class: "Withdraw__content-paymoney__money-list"
    },
    is = ["onClick"],
    ls = {
        class: "amount"
    },
    rs = {
        class: "input"
    },
    ds = {
        class: "place-div"
    },
    cs = ["placeholder"],
    us = {
        key: 1,
        class: "verify"
    },
    vs = {
        class: "balance bank"
    },
    ps = {
        class: "yellow"
    },
    _s = ["value"],
    ms = {
        class: "rightD"
    },
    hs = {
        class: "yellow"
    },
    ws = {
        class: "explain usdt"
    },
    fs = {
        class: "head"
    },
    ys = ["src"],
    gs = {
        key: 0
    },
    bs = {
        key: 1
    },
    ks = {
        class: "input"
    },
    $s = {
        class: "place-div"
    },
    Cs = ["placeholder"],
    Ts = {
        key: 0,
        class: "verify"
    },
    Ns = {
        key: 1,
        class: "verify"
    },
    Ss = {
        key: 2,
        class: "input"
    },
    Is = ["placeholder"],
    As = {
        class: "place-div"
    },
    Ws = {
        class: "place-icon"
    },
    Bs = ["src"],
    Us = {
        class: "balance usdt"
    },
    Ds = {
        class: "yellow"
    },
    Ps = ["value"],
    Rs = te({
        __name: "withdrawField",
        props: {
            data_NewSetWithdrawal: {
                type: null,
                required: !0
            },
            withdrawalsrule: {
                type: null,
                required: !0
            },
            withdrawalslist: {
                type: Array,
                required: !0
            },
            verify100: {
                type: Boolean,
                required: !0
            }
        },
        setup(f, {
            expose: n
        }) {
            const o = f,
                {
                    t: m
                } = me(),
                i = j(() => Ue().getDollarSign),
                r = g(0),
                d = j({
                    get() {
                        return r.value != 0 ? r.value : ""
                    },
                    set(P) {
                        r.value = P
                    }
                }),
                s = Ot(o, "data_NewSetWithdrawal"),
                h = j({
                    get() {
                        return s.value.amount != 0 ? s.value.amount : ""
                    },
                    set(P) {
                        s.value.amount = P
                    }
                }),
                {
                    withdrawalTypeslist: w
                } = De(),
                a = j(() => {
                    var ie;
                    const P = w.value.find(C => C.withdrawID == 2);
                    return P ? P.recommandWithAmount ? (ie = P.recommandWithAmount) == null ? void 0 : ie.split(",").map(C => Number(C)) : [] : []
                }),
                _ = g(null),
                u = P => {
                    _.value = P;
                    const ie = a.value[P];
                    h.value = ie
                },
                U = P => P >= 1e6 ? (P / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : P >= 1e3 ? (P / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : P + "",
                v = j(() => !!(s.value.amount != 0 && (o.verify100 && s.value.amount % 100 !== 0 || s.value.amount > o.withdrawalsrule.canWithdrawAmount || s.value.amount > o.withdrawalsrule.maxPrice || s.value.amount < o.withdrawalsrule.minPrice || o.withdrawalsrule.amountofCode > 0))),
                I = j(() => {
                    if (s.value.amount != 0) {
                        if (o.verify100 && s.value.amount % 100 !== 0) return m("withdrawAmount");
                        if (o.withdrawalsrule.amountofCode > 0) return m("code128");
                        if (s.value.amount > o.withdrawalsrule.canWithdrawAmount) return m("cashBalanceInsufficient");
                        if (s.value.amount > o.withdrawalsrule.maxPrice || s.value.amount < o.withdrawalsrule.minPrice) return m("wordWithdrawal", [ce(o.withdrawalsrule.minPrice), ce(o.withdrawalsrule.maxPrice)])
                    }
                }),
                y = j(() => s.value.type === 3 && s.value.amount != 0 && Number(s.value.amount) < 10);

            function A(P) {
                P.keyCode != 46 && (P.keyCode < 48 || P.keyCode > 57) && (P.returnValue = !1)
            }

            function T(P) {
                (P.keyCode < 48 || P.keyCode > 57) && (P.returnValue = !1)
            }

            function N() {
                s.value.amount = Number(s.value.amount.toString().replace(/[^\d.]/g, "").replace(/^\./g, "").replace(/\.{2,}/g, ".").replace(".", "$#$").replace(/\./g, "").replace("$#$", ".")), s.value.amount.toString().length > 11 && (s.value.amount = Number(s.value.amount.toString().slice(0, 11)))
            }

            function q() {
                s.value.amount = Math.floor(o.withdrawalsrule.canWithdrawAmount), s.value.type === 3 && D()
            }

            function S() {
                r.value = Math.floor(r.value)
            }

            function D() {
                if (s.value.amount = Number(s.value.amount.toString().replace(/[^\d.]/g, "").replace(/\.{2,}/g, ".").replace(".", "$#$").replace(/\./g, "").replace("$#$", ".").replace(/^(\-)*(\d+)\.(\d\d).*$/, "$1$2.$3").replace(/^\./g, "")), s.value.amount.toString().length > 11 && (s.value.amount = Number(s.value.amount.toString().slice(0, 11))), s.value.amount > 0) {
                    let P = Number(s.value.amount) / o.withdrawalsrule.uRate;
                    r.value = Math.floor(P * 100) / 100
                } else r.value = 0
            }

            function H() {
                if (r.value.toString().length > 11 && (r.value = Number(r.value.toString().slice(0, 11))), r.value > 0) {
                    let P = r.value * o.withdrawalsrule.uRate;
                    s.value.amount = Math.floor(Math.floor(P * 100) / 100)
                } else s.value.amount = 0
            }
            const ee = j(() => {
                if (!s.value.amount) return 0;
                const {
                    withMinPrice: P = 0,
                    withMaxPrice: ie = 0,
                    fee: C
                } = o.withdrawalsrule;
                return C > 0 && P <= s.value.amount && s.value.amount <= ie ? s.value.amount - s.value.amount * C : s.value.amount
            });
            return n({
                usdtCount: r,
                data: s,
                showValidate: v,
                showValidateUB: y
            }), (P, ie) => {
                const C = V("svg-icon");
                return l(), c(Q, null, [le(e("div", as, [a.value.length > 0 && s.value.type === 2 && P.withdrawalslist.length > 0 ? (l(), c("div", ns, [e("div", ss, [p(C, {
                    name: "saveWallet"
                }), e("p", null, t(P.$t("withdrawalA")), 1)]), e("div", os, [(l(!0), c(Q, null, ke(a.value, (J, x) => (l(), c("div", {
                    class: oe(["Withdraw__content-paymoney__money-list__item", _.value === x ? "active" : ""]),
                    key: x,
                    onClick: W => u(x)
                }, [e("div", ls, t(U(Number(J))), 1)], 10, is))), 128))])])) : b("v-if", !0), e("div", rs, [e("div", ds, t(i.value), 1), le(e("input", {
                    placeholder: P.$t("enterAmount"),
                    onInput: ie[0] || (ie[0] = J => N()),
                    class: "inp",
                    "onUpdate:modelValue": ie[1] || (ie[1] = J => h.value = J),
                    onKeypress: ie[2] || (ie[2] = J => A(J))
                }, null, 40, cs), [
                    [ye, h.value]
                ])]), v.value ? (l(), c("div", us, t(I.value), 1)) : b("v-if", !0), e("div", vs, [e("div", null, [e("span", null, [L(t(P.$t("wfDesc1")) + " ", 1), e("h6", ps, t($(ce)(P.withdrawalsrule.canWithdrawAmount || 0)), 1)]), e("input", {
                    type: "button",
                    value: P.$t("all"),
                    onClick: q
                }, null, 8, _s)]), e("div", null, [e("span", null, t(P.$t("wfDesc2")), 1), e("div", ms, [e("span", hs, t($(ce)(ee.value)), 1)])])])], 512), [
                    [pt, [1, 2, 27, 6, 8, 5].includes(s.value.type)]
                ]), le(e("div", ws, [e("div", fs, [e("img", {
                    src: $(be)("wallet/withdrawType", String(s.value.type))
                }, null, 8, ys), s.value.type == 3 ? (l(), c("h1", gs, t(P.$t("selectUSDTNum")), 1)) : b("v-if", !0), s.value.type == 10 ? (l(), c("h1", bs, t(P.$t("selectUSDTAmount")), 1)) : b("v-if", !0)]), e("div", ks, [e("div", $s, t(i.value), 1), le(e("input", {
                    type: "number",
                    placeholder: P.$t("enterWithdrawAmount"),
                    onInput: D,
                    class: "inp",
                    "onUpdate:modelValue": ie[3] || (ie[3] = J => h.value = J),
                    onKeypress: ie[4] || (ie[4] = J => T(J))
                }, null, 40, Cs), [
                    [ye, h.value]
                ])]), v.value ? (l(), c("div", Ts, t(I.value), 1)) : b("v-if", !0), y.value ? (l(), c("div", Ns, t(P.$t("wfDesc4")), 1)) : b("v-if", !0), [3].includes(s.value.type) ? (l(), c("div", Ss, [le(e("input", {
                    type: "number",
                    placeholder: P.$t("enterUSDTAmount"),
                    onInput: H,
                    class: "inp",
                    "onUpdate:modelValue": ie[5] || (ie[5] = J => d.value = J),
                    onKeypress: ie[6] || (ie[6] = J => T(J)),
                    onFocus: S
                }, null, 40, Is), [
                    [ye, d.value]
                ]), e("div", As, [e("div", Ws, [e("img", {
                    src: $(be)("wallet/withdrawType", "3")
                }, null, 8, Bs)])])])) : b("v-if", !0), e("div", Us, [e("div", null, [e("span", null, [L(t(P.$t("wfDesc5")) + " ", 1), e("h6", Ds, t($(ce)(P.withdrawalsrule.canWithdrawAmount || 0)), 1)]), e("input", {
                    type: "button",
                    value: P.$t("all"),
                    onClick: q
                }, null, 8, Ps)])])], 512), [
                    [pt, [3, 10].includes(s.value.type)]
                ])], 64)
            }
        }
    });
const Vs = ae(Rs, [
        ["__scopeId", "data-v-cb5583fe"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/withdrawField.vue"]
    ]),
    Os = {
        key: 0,
        class: "addWithdrawType"
    },
    Ms = ["src"],
    Ls = {
        key: 0,
        class: "addWithdrawType-text"
    },
    qs = te({
        __name: "AddWithdrawType",
        props: {
            isShowhintTextO: {
                type: Boolean,
                required: !1,
                default: !1
            },
            hintTextO: {
                type: String,
                required: !1,
                default: ""
            },
            type: {
                type: null,
                required: !1,
                default: ""
            }
        },
        setup(f) {
            const n = f,
                o = ve(),
                m = Ae(),
                {
                    t: i
                } = me(),
                r = Je(),
                d = i("addAddr");
            let s = i("paymentMethodRequired");
            const {
                getSelfCustomerServiceLink: h
            } = qt({
                ServerType: 2
            }), w = j(() => !([3, 10].includes(n.type) && r.getADDUSTD == 0)), a = () => {
                h("addUSTD")
            };

            function _() {
                const U = {
                    1: "Withdraw-AddBankCard",
                    2: "Withdraw-AddUpi",
                    3: "Withdraw-AddUSDT",
                    4: "Withdraw-AddType4",
                    5: "Withdraw-AddPIX",
                    6: "Withdraw-AddWave",
                    8: "Withdraw-AddKbz",
                    10: "Withdraw-AddUSDT"
                };
                o.replace({
                    name: U[n.type],
                    query: {
                        fromV: m.name
                    }
                })
            }
            const u = j(() => ({
                1: i("titleAddBankCard"),
                2: i("addUpi"),
                3: i("addAddr"),
                4: i("addWallet"),
                5: i("upiAddPaymentMethod"),
                6: i("addWaveType"),
                8: i("upiAddPaymentMethod"),
                10: i("addAddr")
            })[n.type]);
            return (U, v) => {
                const I = V("svg-icon");
                return w.value ? (l(), c("div", Os, [e("div", {
                    class: "addWithdrawType-top",
                    onClick: _
                }, [e("img", {
                    src: $(rt)("wallet/withdraw", "add")
                }, null, 8, Ms), e("span", null, t(u.value || $(d)), 1)]), U.isShowhintTextO ? (l(), c("div", Ls, t(U.hintTextO || $(s)), 1)) : b("v-if", !0)])) : (l(), c("div", {
                    key: 1,
                    class: "canNotAdd",
                    onClick: a
                }, [p(I, {
                    name: "customer_b",
                    class: "forgetbg"
                }), L(" " + t(U.$t("contactServicer") + U.$t("titleAddUSDTAddr")), 1)]))
            }
        }
    });
const ut = ae(qs, [
        ["__scopeId", "data-v-ef5c8333"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/AddWithdrawType.vue"]
    ]),
    js = {
        class: "Recharge__container-intro"
    },
    Fs = {
        class: "br"
    },
    zs = ["innerHTML"],
    Es = {
        class: "red"
    },
    xs = {
        class: "red"
    },
    Hs = {
        class: "red"
    },
    Ks = {
        key: 0
    },
    Zs = ["innerHTML"],
    Gs = {
        key: 0
    },
    Qs = ["innerHTML"],
    Ys = ["innerHTML"],
    Xs = ["innerHTML"],
    Js = ["innerHTML"],
    eo = ["innerHTML"],
    to = ["innerHTML"],
    ao = te({
        __name: "InstructionsW",
        props: {
            withdrawalsrule: {
                type: null,
                required: !0
            },
            withdrawType: {
                type: null,
                required: !1
            },
            award: {
                type: null,
                required: !1
            },
            name: {
                type: null,
                required: !1
            }
        },
        setup(f) {
            return (n, o) => {
                var m, i, r, d, s, h, w, a, _, u, U, v;
                return l(), c("div", js, [e("div", Fs, [n.withdrawType == 21 ? (l(), c(Q, {
                    key: 0
                }, [e("p", null, t(n.$t("arWTip1", [n.name])), 1), e("p", null, t(n.$t("arWTip2", [n.name])), 1)], 64)) : b("v-if", !0), [1, 2, 3, 4, 5, 6, 8, 10, 20, 21, 27].includes(n.withdrawType) ? (l(), c(Q, {
                    key: 1
                }, [e("p", {
                    innerHTML: n.$t("instructionDes", [$(ce)((m = n.withdrawalsrule) == null ? void 0 : m.amountofCode)])
                }, null, 8, zs), e("p", null, [L(t(n.$t("instructionTxt6")) + " ", 1), e("span", Es, t((i = n.withdrawalsrule) == null ? void 0 : i.startTime) + "-" + t((r = n.withdrawalsrule) == null ? void 0 : r.endTime), 1)]), e("p", null, [L(t(n.$t("instructionTxt7")), 1), e("span", xs, t((d = n.withdrawalsrule) == null ? void 0 : d.withdrawRemainingCount), 1)]), e("p", null, [L(t(n.$t("instructionTxt8")) + " ", 1), e("span", Hs, t($(ce)((s = n.withdrawalsrule) == null ? void 0 : s.minPrice)) + "-" + t($(ce)((h = n.withdrawalsrule) == null ? void 0 : h.maxPrice)), 1)])], 64)) : b("v-if", !0), [3, 10].includes(n.withdrawType) ? (l(), c(Q, {
                    key: 2
                }, [e("p", null, t(n.$t("instructionTxt10")), 1), e("p", null, t(n.$t("instructionTxt11")), 1)], 64)) : b("v-if", !0), n.withdrawType == 4 ? (l(), c(Q, {
                    key: 3
                }, [Number(n.award) ? (l(), c("div", Ks, [e("p", {
                    innerHTML: n.$t("c2cFTip1", [n.name, n.award * 100 || 0])
                }, null, 8, Zs)])) : b("v-if", !0)], 64)) : b("v-if", !0), n.withdrawType == 20 ? (l(), c(Q, {
                    key: 4
                }, [Number(n.award) ? (l(), c("div", Gs, [e("p", {
                    innerHTML: n.$t("c2cFTip1", [n.name, n.award * 100 || 0])
                }, null, 8, Qs)])) : b("v-if", !0), e("div", null, [e("p", {
                    innerHTML: n.$t("c2cFTip4")
                }, null, 8, Ys)]), e("div", null, [e("p", {
                    innerHTML: n.$t("c2cFTip2", [((w = n.withdrawalsrule) == null ? void 0 : w.c2cUnitAmount) || 100])
                }, null, 8, Xs)]), e("div", null, [e("p", {
                    innerHTML: n.$t("c2cFTip3")
                }, null, 8, Js)])], 64)) : b("v-if", !0), n.withdrawType != 21 ? (l(), c(Q, {
                    key: 5
                }, [(a = n.withdrawalsrule) != null && a.fee ? (l(), c(Q, {
                    key: 0
                }, [((_ = n.withdrawalsrule) == null ? void 0 : _.withMinPrice) + ((u = n.withdrawalsrule) == null ? void 0 : u.withMaxPrice) ? (l(), c("p", {
                    key: 0,
                    innerHTML: n.$t("sxf", [$(ce)((U = n.withdrawalsrule) == null ? void 0 : U.withMinPrice), $(ce)((v = n.withdrawalsrule) == null ? void 0 : v.withMaxPrice)])
                }, null, 8, eo)) : b("v-if", !0), e("p", {
                    innerHTML: n.$t("sxf1", [Math.floor(n.withdrawalsrule.fee * 1e4 / 100).toFixed(2)])
                }, null, 8, to)], 64)) : b("v-if", !0), e("p", null, t(n.$t("withdrwsTip5")), 1), e("p", null, t(n.$t("withdrwsTip6")), 1)], 64)) : b("v-if", !0)])])
            }
        }
    });
const vt = ae(ao, [
        ["__scopeId", "data-v-76eb7f31"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/InstructionsW.vue"]
    ]),
    Qe = f => (Se("data-v-391308ac"), f = f(), Ie(), f),
    no = {
        class: "c2cConfirm"
    },
    so = Qe(() => e("p", null, [L("*You must click "), e("span", null, "【Confirm Receipt】")], -1)),
    oo = Qe(() => e("p", null, "*After receiving the transfer, go to order details and click 【Confirm Receipt】to receive the reward.", -1)),
    io = Qe(() => e("h6", null, [L("How to "), e("span", null, "【Confirm Receipt】")], -1)),
    lo = {
        class: "imgBox"
    },
    ro = {
        class: "box"
    },
    co = Qe(() => e("div", null, [e("h6", null, "01、"), L("Open my withdrawal record")], -1)),
    uo = {
        class: "box"
    },
    vo = Qe(() => e("div", null, "02、Select New-UPI Click Order", -1)),
    po = {
        class: "box"
    },
    _o = Qe(() => e("div", null, "03、Click to Money received", -1)),
    mo = {
        class: "box"
    },
    ho = Qe(() => e("div", null, "04、Complete the order and get rewards", -1)),
    wo = Qe(() => e("span", null, "[Money received]", -1)),
    fo = te({
        __name: "c2cConfirm",
        props: {
            showC2c: {
                type: Boolean,
                default: !1,
                required: !0
            }
        },
        emits: ["update:showC2c"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                {
                    showC2c: m
                } = wt(o, n),
                i = g(!1);

            function r() {
                if (!i.value) return E({
                    message: "Please read the process and check the box to agree",
                    wordBreak: "break-word"
                });
                localStorage.setItem("isC2cCheck", "1"), m.value = !1
            }
            return _e(() => {
                localStorage.getItem("isC2cCheck") != null && (i.value = localStorage.getItem("isC2cCheck") == "1")
            }), (d, s) => {
                const h = V("van-checkbox"),
                    w = ze("lazy");
                return l(), c("div", no, [so, oo, io, e("div", lo, [e("div", ro, [co, le(e("img", null, null, 512), [
                    [w, $(be)("wallet/withdraw/c2c", "1")]
                ])]), e("div", uo, [vo, le(e("img", null, null, 512), [
                    [w, $(be)("wallet/withdraw/c2c", "2")]
                ])]), e("div", po, [_o, le(e("img", null, null, 512), [
                    [w, $(be)("wallet/withdraw/c2c", "3")]
                ])]), e("div", mo, [ho, le(e("img", null, null, 512), [
                    [w, $(be)("wallet/withdraw/c2c", "4")]
                ])])]), p(h, {
                    modelValue: i.value,
                    "onUpdate:modelValue": s[0] || (s[0] = a => i.value = a)
                }, {
                    default: Z(() => [L("I already understand the process and agree to come back and click "), wo]),
                    _: 1
                }, 8, ["modelValue"]), e("div", {
                    class: oe(["btn", {
                        active: i.value
                    }]),
                    onClick: r
                }, "confirm", 2)])
            }
        }
    });
const yo = ae(fo, [
        ["__scopeId", "data-v-391308ac"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/c2cConfirm.vue"]
    ]),
    go = {
        class: "c2cWithdraw__C"
    },
    bo = {
        class: "c2cWithdraw__C-input"
    },
    ko = {
        class: "place-div"
    },
    $o = {
        class: "unit"
    },
    Co = {
        key: 0,
        class: "verify"
    },
    To = {
        class: "can-withdraw"
    },
    No = {
        class: "c2cWithdraw__C-tip"
    },
    So = {
        class: "c2cWithdraw__C-tip-l"
    },
    Io = {
        class: "c2cWithdraw__C-tip-r"
    },
    Ao = {
        class: "c2cWithdraw__T"
    },
    Wo = {
        class: "c2cWithdraw__T-h"
    },
    Bo = 20,
    Uo = te({
        __name: "c2cField",
        props: {
            c2crule: {
                type: null,
                required: !0
            },
            c2cAward: {
                type: null,
                required: !0
            },
            c2cName: {
                type: String,
                required: !0
            }
        },
        emits: ["setc2cAmount"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                {
                    t: m
                } = me(),
                i = g(0),
                r = j(() => Ue().getDollarSign),
                d = j(() => Number(i.value) ? Number(i.value) * (o.c2crule.c2cUnitAmount || 100) : 0),
                s = j(() => d.value * o.c2cAward),
                h = () => {
                    const _ = Math.floor(o.c2crule.canWithdrawAmount / 100),
                        u = Math.floor(o.c2crule.maxPrice / 100);
                    i.value = _ > u ? u : _
                },
                w = _ => {
                    n("setc2cAmount", _ * (o.c2crule.c2cUnitAmount || 100))
                },
                a = j(() => {
                    if (d.value != 0) {
                        if (d.value > o.c2crule.canWithdrawAmount) return console.log("1", d.value, o.c2crule.canWithdrawAmount), m("cashBalanceInsufficient");
                        if (d.value > o.c2crule.maxPrice || d.value < o.c2crule.minPrice) return console.log("0"), m("wordWithdrawal", [ce(o.c2crule.minPrice), ce(o.c2crule.maxPrice)])
                    }
                    return ""
                });
            return _e(() => {}), (_, u) => {
                var I;
                const U = V("van-field"),
                    v = V("svg-icon");
                return l(), c(Q, null, [e("div", go, [e("div", bo, [e("div", ko, t(r.value), 1), p(U, {
                    modelValue: i.value,
                    "onUpdate:modelValue": [u[0] || (u[0] = y => i.value = y), w],
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    placeholder: _.$t("plsEnterQuantity"),
                    class: "amount-input"
                }, null, 8, ["modelValue", "placeholder"]), e("div", $o, t(((I = _.c2crule.c2cUnitAmount) == null ? void 0 : I.toString().substring(1)) || "00"), 1)]), a.value ? (l(), c("div", Co, t(a.value), 1)) : b("v-if", !0), e("div", To, [L(t(_.$t("wfDesc1")) + " " + t($(ce)(_.c2crule.canWithdrawAmount || 0)) + " ", 1), e("div", {
                    onClick: h
                }, t(_.$t("all")), 1)]), e("div", No, [e("div", So, [e("div", null, t(_.$t("wfDesc2")), 1), e("div", null, t(_.$t("savedForYou")), 1)]), e("div", Io, [e("div", null, t($(ce)(d.value)), 1), e("div", null, t($(ce)(s.value)), 1)])]), at(_.$slots, "default", {}, void 0, !0)]), e("div", Ao, [e("div", Wo, [p(v, {
                    name: "shuoming"
                }), L(" " + t(_.$t("withdrawalInstructions")), 1)]), p(vt, {
                    withdrawType: Bo,
                    withdrawalsrule: _.c2crule,
                    award: _.c2cAward,
                    name: _.c2cName
                }, null, 8, ["withdrawalsrule", "award", "name"])])], 64)
            }
        }
    });
const Do = ae(Uo, [
        ["__scopeId", "data-v-472a2df8"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/c2cField.vue"]
    ]),
    Po = {
        class: "title"
    },
    Ro = {
        class: "name"
    },
    Vo = te({
        __name: "c2cUpi",
        props: {
            withdrawalslist: {
                type: Array,
                default: () => []
            },
            withdrawalType: {
                type: Number,
                default: 2
            },
            bid: {
                default: -0
            },
            bankCode: {
                type: String,
                default: ""
            }
        },
        setup(f) {
            const n = f,
                o = Ae(),
                m = ve(),
                i = j(() => n.withdrawalslist.find(d => d.bid == n.bid)),
                r = (d = {}) => {
                    const s = n.withdrawalType == 2 ? "Withdraw-Upi" : "Withdraw-FastUpi";
                    m.replace({
                        name: s,
                        query: {
                            bid: (d == null ? void 0 : d.bid) || "",
                            fromV: o.name,
                            bankCode: n.bankCode || ""
                        }
                    })
                };
            return (d, s) => {
                const h = V("svg-icon"),
                    w = V("van-icon");
                return l(), c("div", {
                    class: oe(["c2cUpi", {
                        noUpi: !i.value
                    }]),
                    onClick: s[0] || (s[0] = a => r(i.value))
                }, [i.value ? (l(), c(Q, {
                    key: 0
                }, [e("div", Po, [p(h, {
                    name: i.value.bankCode || "upi"
                }, null, 8, ["name"]), e("span", null, t($(Xe)(i.value.bankCode) || i.value.upiName), 1)]), e("div", Ro, t(i.value.upiAccount), 1), p(w, {
                    name: "arrow",
                    class: "right-icon",
                    size: "12"
                })], 64)) : (l(), c(Q, {
                    key: 1
                }, [L(t(d.$t("addUpi")), 1)], 64))], 2)
            }
        }
    });
const Pt = ae(Vo, [
        ["__scopeId", "data-v-fe54ed07"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/c2cUpi.vue"]
    ]),
    Oo = f => (Se("data-v-15989e8c"), f = f(), Ie(), f),
    Mo = ["onClick"],
    Lo = {
        class: "c2cRecord__C-item-h"
    },
    qo = {
        class: "title"
    },
    jo = {
        key: 0
    },
    Fo = {
        key: 1
    },
    zo = {
        class: "c2cRecord__C-item-a"
    },
    Eo = {
        class: "title"
    },
    xo = {
        class: "c2cRecord__C-item-u"
    },
    Ho = Oo(() => e("span", {
        class: "title"
    }, "UTR", -1)),
    Ko = {
        class: "c2cRecord__C-item-t"
    },
    Zo = {
        class: "title"
    },
    Go = {
        class: "c2cRecord__C-item-id"
    },
    Qo = {
        class: "title"
    },
    Yo = te({
        __name: "c2cRecordList",
        props: {
            list: {
                type: Array,
                required: !0
            }
        },
        setup(f) {
            const n = f,
                {
                    t: o
                } = me(),
                m = ve(),
                i = [o("c2cState0"), o("c2cState1"), o("c2cState2"), o("c2cState3"), o("c2cState4"), o("c2cTip9"), o("c2cState6"), o("c2cState7"), o("c2cState8"), o("c2cState9"), o("c2cState10"), o("c2cState11"), o("c2cState11"), o("c2cState13"), o("c2cState14")],
                r = g(null),
                d = g(0),
                s = g("00:00"),
                h = g("00:00"),
                w = g(null),
                a = g(null),
                _ = (I, y) => {
                    localStorage.setItem("c2cOrderNo", I), m.push({
                        name: "Withdraw-C2cDetail",
                        query: {
                            order: I,
                            state: y
                        }
                    })
                };
            je(() => n.list, I => {
                if (r.value = I.findIndex(A => A.state === 1), r.value != -1) {
                    const A = I[r.value].serviceTime.replace(/-/g, "/"),
                        T = I[r.value].confrimEndTime.replace(/-/g, "/");
                    d.value = new Date(T).getTime() - new Date(A).getTime(), d.value > 0 ? (clearInterval(w.value), U()) : s.value = "00:00"
                } else s.value = "00:00";
                let y = I.find(A => A.state === 11 || A.state === 12);
                if (y) {
                    const A = y.auditEndTime.replace(/-/g, "/"),
                        T = y.serviceTime.replace(/-/g, "/");
                    d.value = new Date(T).getTime() - new Date(A).getTime(), clearInterval(a.value), v()
                } else h.value = "00:00"
            });
            const u = I => {
                const y = Math.floor(I / 36e5),
                    A = Math.floor((I - y * 36e5) / 6e4),
                    T = Math.floor((I - y * 36e5 - A * 6e4) / 1e3);
                return console.log("hours", y), `${y?y.toString().padStart(2,"0")+":":""}${A.toString().padStart(2,"0")}:${T.toString().padStart(2,"0")}`
            };

            function U() {
                w.value = setInterval(() => {
                    d.value -= 1e3, s.value = u(d.value), d.value <= 0 && clearInterval(w.value)
                }, 1e3)
            }

            function v() {
                a.value = setInterval(() => {
                    d.value += 1e3, h.value = u(d.value)
                }, 1e3)
            }
            return ft(() => {
                clearInterval(w.value), clearInterval(a.value)
            }), (I, y) => {
                const A = V("van-icon"),
                    T = V("svg-icon");
                return l(!0), c(Q, null, ke(I.list, (N, q) => (l(), c("div", {
                    key: q,
                    class: "c2cRecord__C-item",
                    onClick: S => _(N.orderNo, N.state)
                }, [e("div", Lo, [e("div", qo, t(I.$t("withdraw")), 1), e("div", {
                    class: oe(["state" + N.state])
                }, [L(t(i[N.state]) + " ", 1), N.state === 1 ? (l(), c("span", jo, t(s.value), 1)) : b("v-if", !0), [11, 12].includes(N.state) ? (l(), c("span", Fo, ": " + t(h.value), 1)) : b("v-if", !0), N.state != 2 ? (l(), fe(A, {
                    key: 2,
                    name: "arrow",
                    size: "14"
                })) : b("v-if", !0)], 2)]), e("div", zo, [e("span", Eo, t(I.$t("amount")), 1), L(" " + t($(ce)(N.orderAmount)), 1)]), e("div", xo, [Ho, e("span", null, [L(t(N.transactionNo), 1), p(T, {
                    name: "copy",
                    onClick: Bt(S => $(Ke)(N.transactionNo), ["stop"])
                }, null, 8, ["onClick"])])]), e("div", Ko, [e("span", Zo, t(I.$t("time")), 1), L(t(N.createTime), 1)]), e("div", Go, [e("span", Qo, t(I.$t("orderNo")), 1), e("span", null, [L(t(N.orderNo), 1), p(T, {
                    name: "copy",
                    onClick: Bt(S => $(Ke)(N.orderNo), ["stop"])
                }, null, 8, ["onClick"])])])], 8, Mo))), 128)
            }
        }
    });
const Xo = ae(Yo, [
        ["__scopeId", "data-v-15989e8c"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/c2cRecordList.vue"]
    ]),
    Jo = {
        class: "c2cRecord__C"
    },
    ei = {
        class: "c2cRecord__C-head"
    },
    ti = {
        class: "c2cRecord__C-body"
    },
    ai = te({
        __name: "c2cRecord",
        setup(f, {
            expose: n
        }) {
            const o = ve(),
                m = g(),
                i = g({
                    startDate: "",
                    endDate: "",
                    type: -1,
                    state: -1,
                    category: -1
                }),
                r = g([]),
                d = () => {
                    o.push({
                        name: "WithdrawHistory"
                    })
                };
            return n({
                resetRefresh: () => {
                    m.value.resetRefresh()
                }
            }), (h, w) => (l(), c("div", Jo, [e("div", ei, t(h.$t("c2CWithdrawalRecord")), 1), e("div", ti, [p(tn, {
                list: r.value,
                "onUpdate:list": w[0] || (w[0] = a => r.value = a),
                "page-query": i.value,
                "onUpdate:pageQuery": w[1] || (w[1] = a => i.value = a),
                api: $(Wa),
                distance: 100,
                ref_key: "listRef",
                ref: m,
                "is-auto-load": !0,
                showNoM: !1
            }, {
                content: Z(() => [p(Xo, {
                    list: r.value
                }, null, 8, ["list"])]),
                _: 1
            }, 8, ["list", "page-query", "api"])]), e("div", {
                class: "c2cRecord__C-allrecord",
                onClick: d
            }, t(h.$t("allRecords")), 1)]))
        }
    });
const ni = ae(ai, [
        ["__scopeId", "data-v-824a4891"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/c2cRecord.vue"]
    ]),
    si = {
        class: "WC4__C"
    },
    oi = {
        class: "WC4__C-input"
    },
    ii = {
        class: "place-div"
    },
    li = {
        key: 0,
        class: "verify"
    },
    ri = {
        class: "can-withdraw"
    },
    di = {
        class: "amount"
    },
    ci = {
        class: "num"
    },
    ui = 4,
    vi = te({
        __name: "wC4Field",
        props: {
            rule: {
                type: null,
                required: !0
            },
            award: {
                type: null,
                required: !0
            },
            name: {
                type: String,
                required: !0
            },
            wtype: {
                type: Number,
                required: !0
            },
            verify100: {
                type: Boolean,
                required: !0
            }
        },
        emits: ["setc2cAmount"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                {
                    t: m
                } = me(),
                i = g(0),
                r = j(() => Ue().getDollarSign);
            je(() => o.wtype, a => {
                console.log("1232"), i.value = 0
            });
            const d = j(() => {
                    if (!i.value) return 0;
                    const {
                        withMinPrice: a = 0,
                        withMaxPrice: _ = 0,
                        fee: u
                    } = o.rule;
                    return u > 0 && a <= i.value && i.value <= _ ? i.value - i.value * u : i.value
                }),
                s = () => {
                    const a = o.rule.canWithdrawAmount,
                        _ = o.rule.maxPrice;
                    i.value = a > _ ? _ : a
                },
                h = a => {
                    n("setc2cAmount", a)
                },
                w = j(() => {
                    if (i.value != 0) {
                        if (o.verify100 && i.value % 100 !== 0) return m("withdrawAmount");
                        if (i.value > o.rule.canWithdrawAmount) return m("cashBalanceInsufficient");
                        if (i.value > o.rule.maxPrice || i.value < o.rule.minPrice) return m("wordWithdrawal", [ce(o.rule.minPrice), ce(o.rule.maxPrice)])
                    }
                    return ""
                });
            return _e(() => {}), (a, _) => {
                const u = V("van-field");
                return l(), c("div", si, [e("div", oi, [e("div", ii, t(r.value), 1), p(u, {
                    modelValue: i.value,
                    "onUpdate:modelValue": [_[0] || (_[0] = U => i.value = U), h],
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    placeholder: a.$t("plsEnterQuantity"),
                    class: "amount-input"
                }, null, 8, ["modelValue", "placeholder"])]), w.value ? (l(), c("div", li, t(w.value), 1)) : b("v-if", !0), e("div", ri, [L(t(a.$t("wfDesc1")) + " " + t($(ce)(a.rule.canWithdrawAmount || 0)) + " ", 1), e("div", {
                    onClick: s
                }, t(a.$t("all")), 1)]), e("div", di, [e("div", null, t(a.$t("wfDesc2")), 1), e("div", ci, t($(ce)(d.value)), 1)]), at(a.$slots, "default", {}, void 0, !0), p(vt, {
                    withdrawType: ui,
                    withdrawalsrule: a.rule,
                    award: a.award,
                    name: a.name
                }, null, 8, ["withdrawalsrule", "award", "name"])])
            }
        }
    });
const pi = ae(vi, [
        ["__scopeId", "data-v-81d3a4d3"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/wC4Field.vue"]
    ]),
    _i = {
        class: "name"
    },
    mi = {
        class: "title"
    },
    hi = {
        class: "name"
    },
    wi = te({
        __name: "wC4Id",
        props: {
            withdrawalslist: {
                type: Array,
                default: () => []
            },
            bid: {
                default: -0
            },
            withdrawType: {
                default: 4
            },
            name: {
                default: ""
            }
        },
        setup(f) {
            const n = f,
                o = Ae(),
                m = ve(),
                i = j(() => n.withdrawalslist.find(s => s.bid == n.bid) || {}),
                r = j(() => n.withdrawalslist.length > 0 ? n.withdrawalslist[0] : {}),
                d = s => {
                    if (n.withdrawType === 22) n.bid || m.replace({
                        name: "Withdraw-AddRsnPay",
                        query: {
                            Type4name: n.name
                        }
                    });
                    else {
                        if ([23, 24].includes(n.withdrawType) && n.withdrawalslist.length) return;
                        m.replace({
                            name: "Withdraw-Type4",
                            query: {
                                bid: s,
                                fromV: o.name,
                                Type4name: n.name,
                                withdrawType: n.withdrawType
                            }
                        })
                    }
                };
            return _e(() => {}), (s, h) => {
                const w = V("van-icon");
                return [4, 23, 24].includes(f.withdrawType) ? (l(), c("div", {
                    key: 0,
                    class: oe(["wC4Id", {
                        noUpi: !f.withdrawalslist.length
                    }]),
                    onClick: h[0] || (h[0] = a => d(i.value.bid))
                }, [f.withdrawalslist.length ? (l(), c(Q, {
                    key: 0
                }, [e("div", {
                    class: oe(["title", `${i.value.walletName}`])
                }, t(i.value.walletName), 3), e("div", _i, t(i.value.mobileNO), 1), p(w, {
                    name: "arrow",
                    class: "right-icon",
                    size: "12"
                })], 64)) : (l(), c(Q, {
                    key: 1
                }, [L(t(s.$t("addto")), 1)], 64))], 2)) : (l(), c("div", {
                    key: 1,
                    class: oe(["wC4Id rnsData", {
                        noUpi: !f.withdrawalslist.length
                    }]),
                    onClick: h[1] || (h[1] = a => d(r.value.bid))
                }, [f.withdrawalslist.length ? (l(), c(Q, {
                    key: 0
                }, [e("div", mi, t(r.value.bankName), 1), e("div", hi, t(r.value.mobileNo), 1)], 64)) : (l(), c(Q, {
                    key: 1
                }, [L(t(s.$t("addto")), 1)], 64))], 2))
            }
        }
    });
const fi = ae(wi, [
        ["__scopeId", "data-v-8fab5987"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/wC4Id.vue"]
    ]),
    yi = f => (Se("data-v-b6d0c70a"), f = f(), Ie(), f),
    gi = {
        class: "arCard"
    },
    bi = {
        class: "left"
    },
    ki = ["src"],
    $i = {
        key: 0,
        class: "tip"
    },
    Ci = {
        class: "tit"
    },
    Ti = {
        class: "wallet_amount"
    },
    Ni = yi(() => e("em", null, "rsn", -1)),
    Si = te({
        __name: "RsnType",
        props: {
            withdrawalslist: {
                type: Array,
                default: () => []
            },
            currentType: {
                type: Object,
                default: {
                    withBeforeImgUrl: ""
                }
            },
            rsnInfo: {
                type: Object,
                default: {
                    balance: 0,
                    walletActivationStatus: 0,
                    walletAddress: ""
                }
            },
            bid: {
                default: -0
            },
            withdrawType: {
                default: 4
            },
            name: {
                default: ""
            }
        },
        emits: ["getRnsTypeInfo"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                {
                    goActive: m,
                    goWallet: i
                } = jt(),
                r = () => {
                    o.rsnInfo.walletActivationStatus === 0 ? m("wallet/recharge", "RSN") : i("wallet/recharge", "RSN")
                };
            return _e(() => {
                n("getRnsTypeInfo")
            }), (d, s) => {
                var h, w, a;
                return l(), c("div", gi, [e("div", bi, [e("img", {
                    src: (h = f.currentType) == null ? void 0 : h.withBeforeImgUrl
                }, null, 8, ki), e("div", null, [((w = f.rsnInfo) == null ? void 0 : w.walletActivationStatus) === 0 ? (l(), c("div", $i, t(d.$t("rnsNoActive")), 1)) : (l(), c(Q, {
                    key: 1
                }, [e("div", Ci, t(d.$t("RSNTip")), 1), e("div", Ti, [e("em", null, t(d.$t("balance")) + ":", 1), L(t(((a = f.rsnInfo) == null ? void 0 : a.balance) || 0) + " ", 1), Ni])], 64))])]), e("div", {
                    class: "right",
                    onClick: r
                }, t(f.rsnInfo.walletActivationStatus === 0 ? d.$t("RNSActive") : d.$t("comminWallet")), 1)])
            }
        }
    });
const Ii = ae(Si, [
        ["__scopeId", "data-v-b6d0c70a"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/RsnType.vue"]
    ]),
    Ai = {
        class: "c2cWithdraw__C"
    },
    Wi = {
        class: "head"
    },
    Bi = {
        class: "c2cWithdraw__C-input"
    },
    Ui = {
        class: "place-div"
    },
    Di = {
        key: 0,
        class: "verify"
    },
    Pi = {
        class: "can-withdraw"
    },
    Ri = {
        class: "c2cWithdraw__C-tip"
    },
    Vi = {
        class: "c2cWithdraw__C-tip-l"
    },
    Oi = {
        class: "c2cWithdraw__C-tip-r"
    },
    Mi = {
        class: "c2cWithdraw__T"
    },
    Li = {
        class: "c2cWithdraw__T-h"
    },
    Rt = 21,
    qi = te({
        __name: "arField",
        setup(f, {
            expose: n
        }) {
            const {
                withdrawalsrule: o,
                withdrawalTypeslist: m,
                setc2cAmount: i
            } = De(), {
                t: r
            } = me(), d = g(0), s = j(() => Ue().getDollarSign), h = j(() => Number(d.value) ? Number(d.value) : 0);
            j(() => {
                var U;
                const u = m.value.find(v => v.withdrawID == Rt);
                return u ? u.recommandWithAmount ? (U = u.recommandWithAmount) == null ? void 0 : U.split(",").map(v => Number(v)) : [] : []
            }), g(null);
            const w = () => {
                    const u = Math.floor(o.value.canWithdrawAmount),
                        U = Math.floor(o.value.maxPrice);
                    d.value = u > U ? U : u
                },
                a = u => {
                    i(u)
                },
                _ = j(() => {
                    if (h.value != 0) {
                        if (h.value > o.value.canWithdrawAmount) return r("cashBalanceInsufficient");
                        if (h.value > o.value.maxPrice || h.value < o.value.minPrice) return r("wordWithdrawal", [ce(o.value.minPrice), ce(o.value.maxPrice)])
                    }
                    return ""
                });
            return n({
                validateTxt: _
            }), (u, U) => {
                var y;
                const v = V("svg-icon"),
                    I = V("van-field");
                return l(), c(Q, null, [e("div", Ai, [e("div", Wi, [p(v, {
                    name: "saveWallet"
                }), L(" " + t(u.$t("enterA")), 1)]), b('		<div class="Withdraw__content-paymoney" v-if="quickList.length > 0">'), b('			<div class="Withdraw__content-paymoney__money-list">'), b("				<div"), b('					class="Withdraw__content-paymoney__money-list__item"'), b(`					:class="currentQuickIndex === index ? 'active' : ''"`), b('					v-for="(item, index) in quickList"'), b('					:key="index"'), b('					@click="handleQuickSelect(index)"'), b("				>"), b('					<div class="amount" >'), b("						{{formatNum(Number(item))}}"), b("					</div>"), b("				</div>"), b("			</div>"), b("		</div>"), e("div", Bi, [e("div", Ui, t(s.value), 1), p(I, {
                    modelValue: d.value,
                    "onUpdate:modelValue": [U[0] || (U[0] = A => d.value = A), a],
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    placeholder: u.$t("plsEnterQuantity"),
                    class: "amount-input"
                }, null, 8, ["modelValue", "placeholder"]), e("div", {
                    class: "all",
                    onClick: w
                }, t(u.$t("all")), 1)]), _.value ? (l(), c("div", Di, t(_.value), 1)) : b("v-if", !0), e("div", Pi, t(u.$t("wfDesc1")) + " " + t($(ce)($(o).canWithdrawAmount || 0)), 1), e("div", Ri, [e("div", Vi, [e("div", null, t(u.$t("wfDesc2")), 1)]), e("div", Oi, [e("div", null, t($(ce)(h.value)), 1)])]), at(u.$slots, "default", {}, void 0, !0)]), e("div", Mi, [e("div", Li, [p(v, {
                    name: "shuoming"
                }), L(t(u.$t("withdrawalInstructions")), 1)]), p(vt, {
                    withdrawType: Rt,
                    withdrawalsrule: $(o),
                    name: ((y = $(m).find(A => A.withdrawID == 21)) == null ? void 0 : y.name) || ""
                }, null, 8, ["withdrawalsrule", "name"])])], 64)
            }
        }
    });
const ji = ae(qi, [
        ["__scopeId", "data-v-7dcfb9e1"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/Ar/arField.vue"]
    ]),
    Fi = {
        class: "arType"
    },
    zi = {
        class: "left"
    },
    Ei = {
        class: "right"
    },
    xi = {
        key: 0,
        class: "arCard"
    },
    Hi = {
        class: "left"
    },
    Ki = ["src"],
    Zi = {
        class: "amount"
    },
    Gi = {
        class: "recycleBtnD c2c"
    },
    Qi = te({
        __name: "card",
        emits: ["onShowPwdD"],
        setup(f, {
            expose: n,
            emit: o
        }) {
            const {
                data_NewSetWithdrawalH: m
            } = De(), {
                getInfo: i,
                arWallet: r,
                goWallet: d,
                onTradRule: s
            } = jt(), h = g(), w = j(() => {
                var _, u;
                if ([21].includes(m.value.type) && m.value.amount > 0) return !(m.value.amount < 1 || ((_ = h.value) == null ? void 0 : _.validateTxt.length) > 0 || m.value.bid == 0 || ((u = r.value) == null ? void 0 : u.walletActivationStatus) != 1)
            });
            return _e(() => {
                i()
            }), n({
                isActiveC: w
            }), (a, _) => {
                var v, I;
                const u = V("svg-icon"),
                    U = V("van-icon");
                return l(), c("div", Fi, [e("div", {
                    class: "rule",
                    onClick: _[0] || (_[0] = y => $(s)())
                }, [e("div", zi, [p(u, {
                    name: "arpay1"
                }), e("p", null, t(a.$t("arbTip1")), 1)]), e("div", Ei, [L(t(a.$t("checkOver")), 1), p(U, {
                    name: "arrow"
                })])]), ((v = $(r)) == null ? void 0 : v.walletActivationStatus) == 1 ? (l(), c(Q, {
                    key: 0
                }, [
                    [21].includes($(m).type) ? (l(), c("div", xi, [e("div", Hi, [e("img", {
                        src: $(be)("wallet/withdrawType", `${$(m).type}`)
                    }, null, 8, Ki), e("p", null, [e("span", null, t(a.$t("arbTip13")), 1), e("span", Zi, t(((I = $(r)) == null ? void 0 : I.balance) || 0) + " ARB", 1)])]), e("div", {
                        class: "right",
                        onClick: _[1] || (_[1] = y => $(d)("wallet/withdraw"))
                    }, t(a.$t("comminWallet")), 1)])) : b("v-if", !0), p(ji, {
                        ref_key: "arFieldRef",
                        ref: h
                    }, {
                        default: Z(() => [e("div", Gi, [e("button", {
                            class: oe(["recycleBtn", {
                                active: w.value
                            }]),
                            onClick: _[2] || (_[2] = () => {
                                o("onShowPwdD")
                            })
                        }, t(a.$t("withdraw")), 3)])]),
                        _: 1
                    }, 512), p(ht)
                ], 64)) : (l(), fe(an, {
                    key: 1,
                    pageType: "wallet/Withdraw"
                }))])
            }
        }
    });
const Yi = ae(Qi, [
        ["__scopeId", "data-v-69845b27"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/Ar/card.vue"]
    ]),
    Xi = {
        class: "noRightTimeDialog"
    },
    Ji = {
        class: "fail"
    },
    el = {
        class: "van-dialog__content-title title1"
    },
    tl = {
        class: "van-dialog__content-note"
    },
    al = {
        class: "red"
    },
    nl = te({
        __name: "noRightTimeDialog",
        setup(f) {
            const {
                withdrawalsrule: n
            } = De(), o = j(() => n.value ? n.value.startTime : "00:00"), m = j(() => n.value ? n.value.endTime : "23:59");
            return (i, r) => {
                const d = ze("lazy");
                return l(), c("div", Xi, [le(e("img", Ji, null, 512), [
                    [d, $(be)("wallet", "tip")]
                ]), e("div", el, t(i.$t("noRightTime")), 1), e("div", tl, [e("p", null, [L(t(i.$t("wTimeInterval")), 1), e("span", al, t(o.value) + "-" + t(m.value), 1), L(", ")]), e("p", null, t(i.$t("later")), 1)])])
            }
        }
    });
const sl = ae(nl, [
        ["__scopeId", "data-v-415fa4b1"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/noRightTimeDialog.vue"]
    ]),
    Qt = f => (Se("data-v-80a607a5"), f = f(), Ie(), f),
    ol = {
        class: "withdraw__container"
    },
    il = {
        class: "withdraw__container-content"
    },
    ll = {
        class: "recycleBtnD c2c"
    },
    rl = {
        class: "recycleBtnD c2c"
    },
    dl = {
        key: 1,
        class: "bankInfoItem usdt"
    },
    cl = ["src"],
    ul = {
        key: 2,
        class: "bankInfoItem usdt KBZ"
    },
    vl = ["src"],
    pl = {
        key: 0
    },
    _l = {
        key: 1
    },
    ml = {
        key: 0
    },
    hl = {
        key: 1
    },
    wl = {
        class: "recycleBtnD"
    },
    fl = {
        class: "succeed"
    },
    yl = {
        class: "van-dialog__content-title"
    },
    gl = {
        class: "van-dialog__content-note"
    },
    bl = {
        class: "succeedImg"
    },
    kl = {
        class: "c2cTip"
    },
    $l = ["innerHTML"],
    Cl = ["innerHTML"],
    Tl = {
        class: "pwd"
    },
    Nl = {
        class: "pwd-head ar-1px-b"
    },
    Sl = Qt(() => e("input", {
        type: "text",
        class: "is-hidden"
    }, null, -1)),
    Il = Qt(() => e("input", {
        type: "password",
        class: "is-hidden"
    }, null, -1)),
    Al = {
        class: "red"
    },
    Wl = {
        class: "forgetPwd"
    },
    Bl = {
        class: "btnD"
    },
    Ul = ["innerHTML"],
    Dl = {
        class: "question"
    },
    Pl = {
        class: "button"
    },
    Rl = {
        class: "arupiAmount"
    },
    Vl = {
        class: "title1"
    },
    Ol = ["innerHTML"],
    Ml = {
        class: "button"
    },
    Ll = {
        class: "arupiAmount"
    },
    ql = {
        class: "title1"
    },
    jl = {
        class: "title2"
    },
    Fl = {
        class: "button"
    },
    zl = te({
        __name: "index",
        setup(f) {
            const {
                setWithdrawal: n,
                setWithdrawalsrule: o,
                setWithdrawalTypeslist: m
            } = De(), i = g(!1), r = g(!1), d = g(!1), {
                t: s
            } = me(), {
                setLoading: h
            } = Be(), {
                getUserInfo: w,
                getRegisterState: a,
                $state: _
            } = yt(), u = ve(), U = Ae(), v = Je(), I = g(), y = g(), A = g(), T = g({}), N = g({
                balance: 0,
                walletActivationStatus: 0,
                walletAddress: ""
            }), q = g(), S = g(0), D = g(!1), H = g(!1), ee = j(() => _.isOpenForgetPasswordSMSState), P = Ft(), ie = Ue(), C = j(() => P.userInfo), J = j(() => {
                var k;
                return R.type === 22 && ((k = N.value) == null ? void 0 : k.walletActivationStatus) === 0
            }), x = g(""), W = g(!1), Y = g(!1), M = j(() => {
                var K, Te;
                const k = [4, 20, 22, 23, 24];
                return R.bid == 0 || R.amount < 1 ? !1 : Y.value && R.amount > 0 ? R.amount % 100 !== 0 : k.includes(R.type) && R.amount > 0 ? !(F.value.withdrawalslist.length == 0 || R.amount > F.value.withdrawalsrule.canWithdrawAmount) : !(![1, 2, 3, 5, 6, 8, 10, 27].includes(R.type) || (K = I.value) != null && K.showValidate || (Te = I.value) != null && Te.showValidateUB || R.type == 1 && R.amount.toString().indexOf(".") != -1)
            }), B = g(!1), z = g(!1), G = g(!1), ne = g(!1), pe = g(!1), R = he({
                amount: 0,
                pwd: "",
                type: 0,
                bid: 0,
                name: "",
                tip: ""
            }), we = g(null), Oe = g(""), F = g({
                withdrawalslist: [],
                withdrawalsrule: {}
            }), re = j(() => {
                var k, O;
                return (O = (k = F.value.withdrawalsrule) == null ? void 0 : k.arbWithdrawRecommand) == null ? void 0 : O.popupContent
            }), We = j(() => {
                var k, O;
                return ((O = (k = F.value.withdrawalsrule) == null ? void 0 : k.arbWithdrawRecommand) == null ? void 0 : O.giftPercent) || 0
            }), Ne = j(() => {
                var k, O;
                return ((O = (k = F.value.withdrawalsrule) == null ? void 0 : k.arbWithdrawRecommand) == null ? void 0 : O.arbGiftPercent) || 0
            }), Pe = g([]), ue = g(""), Re = g(""), Me = g(!1), Le = g(!1), tt = g([]), de = g({}), Ve = j(() => R.type !== 27 ? F.value.withdrawalslist || [] : F.value.withdrawalslist.filter(k => k.bankCode === ue.value)), Ce = g([]), Ye = g("");

            function na() {
                u.back()
            }
            const sa = () => {
                if (i.value = !i.value, i.value) {
                    const k = new Date().getTime() + 2592e6;
                    localStorage.setItem("popupHideUntil", k.toString())
                } else localStorage.removeItem("popupHideUntil")
            };
            async function oa() {
                we.value && clearTimeout(we.value), we.value = setTimeout(async () => {
                    if (C.value.isAllowWithdraw == 0) {
                        H.value = !0, G.value = !1;
                        return
                    }
                    let k = F.value.withdrawalsrule;
                    R.amount = Number(R.amount);
                    var O = /^\d+(\.\d{1,2})?$/;
                    if (!O.test(R.amount.toString())) {
                        E(s("showDialogTip1")), G.value = !1;
                        return
                    }
                    if (R.amount > k.maxPrice || R.amount < k.minPrice) {
                        E(s("wordWithdrawal", [ce(k.minPrice), ce(k.maxPrice)])), G.value = !1;
                        return
                    }
                    if (!R.pwd) {
                        E(s("emptyPassword")), G.value = !1;
                        return
                    }
                    h(!0);
                    const K = await la(Pa(R));
                    K && (K.code !== 0 && K.msgCode == 220 ? (ne.value = !0, setTimeout(function() {
                        ne.value = !1
                    }, 3e3)) : K.code !== 0 && K.msgCode == 280 ? setTimeout(function() {
                        R.type == 20 && (K != null && K.data) && (localStorage.setItem("c2cOrderNo", K == null ? void 0 : K.data), u.push({
                            name: "Withdraw-C2cDetail",
                            query: {
                                order: K == null ? void 0 : K.data
                            }
                        }))
                    }, 2e3) : K.code !== 0 && K.msgCode === 1009 ? await ga({
                        message: s("code1009")
                    }) : K.code !== 0 && K.msgCode === 287 ? it() : R.type == 20 ? (z.value = !0, Oe.value = K == null ? void 0 : K.data) : B.value = !0), G.value = !1, h(!1)
                }, 500)
            }

            function ia() {
                const k = {
                    1: "Withdraw-BankCard",
                    3: "Withdraw-USDT",
                    10: "Withdraw-USDT",
                    5: "Withdraw-PIX"
                };
                u.replace({
                    name: k[R.type]
                })
            }
            const la = async k => await k.then(K => K && K.code !== 0 ? [220, 1009].includes(K.msgCode) ? K : [280, 287].includes(K.msgCode) ? (lt(K), K) : (lt(K), null) : K).catch(K => (lt(K), null));
            async function $t(k) {
                k == "c2c" ? (z.value = !1, (R.type == 20 || R.type == 2) && Oe.value && (localStorage.setItem("c2cOrderNo", Oe.value), u.push({
                    name: "Withdraw-C2cDetail",
                    query: {
                        order: Oe.value
                    }
                }))) : (B.value = !1, await u.push({
                    name: "WithdrawHistory"
                }))
            }
            async function ra() {
                Me.value = !1, R.pwd = "", G.value = !0
            }
            async function da(k) {
                var O, K;
                if (!pe.value) try {
                    pe.value = !0;
                    const Te = typeof((O = de.value) == null ? void 0 : O.withdrawNumber) == "string",
                        qe = Te ? Lt({
                            withdrawId: (K = de.value) == null ? void 0 : K.withdrawID,
                            smsCode: Re.value,
                            categoryId: 27,
                            pin: k
                        }) : zt({
                            bid: R.bid,
                            smsCode: Re.value,
                            categoryId: 27,
                            pin: k
                        }),
                        ge = await X(qe);
                    Re.value = "", ge && (Le.value = !1, Te ? (Ct(), it()) : Me.value = !0)
                } finally {
                    pe.value = !1
                }
            }

            function ot() {
                var k;
                if (R.type == 27 && ie.getNeedFastKycValidIsOpen) {
                    const O = Ve.value.find(K => K.bid == R.bid);
                    if (O && !O.isKycOnline) return de.value = O, Le.value = !0;
                    if (O && O.isKycOnline) return Me.value = !0
                }
                R.type == 21 ? (k = y.value) != null && k.isActiveC && (R.pwd = "", G.value = !0) : M.value && (R.pwd = "", G.value = !0)
            }
            async function ca() {
                var O, K;
                h(!0);
                const k = await X(Ua());
                if (k) {
                    Ce.value = (k == null ? void 0 : k.data.withdrawlist) || [], m(Ce.value), v.getWithdrawal.type && Ce.value.find(ge => ge.withdrawID == v.getWithdrawal.type) ? R.type = v.getWithdrawal.type : Ce.value.find(ge => ge.withdrawID == v.getWithdrawal.type) || (R.type = 0), R.type == 0 && (R.type = Ce.value[0].withdrawID, Ye.value = Ce.value[0].name, R.type == 20 && (D.value = !0)), [4, 23, 24].includes(R.type) && (Ye.value = ((O = Ce.value.find(ge => ge.withdrawID == R.type)) == null ? void 0 : O.name) || ""), R.type == 22 && (Ye.value = ((K = Ce.value.find(ge => ge.withdrawID == 22)) == null ? void 0 : K.name) || "");
                    let Te = localStorage.getItem("popupHideUntil") || void 0;
                    const qe = new Date().getTime();
                    if (W.value = k.data.isOpenSafeGuide, W.value) {
                        const ge = parseInt(Te, 10);
                        qe < ge && (W.value = !1), x.value = k.data.safeGuideContent || ""
                    }
                }
                h(!1)
            }
            const ua = async () => {
                    try {
                        const k = await Ba();
                        (k == null ? void 0 : k.code) === 0 ? N.value = k.data : E({
                            message: k == null ? void 0 : k.msg
                        })
                    } catch (k) {
                        console.log("error", k)
                    }
                },
                Ct = async () => {
                    try {
                        const k = await Ra({
                            categoryId: 27
                        });
                        if ((k == null ? void 0 : k.code) === 0 && (tt.value = k == null ? void 0 : k.data, tt.value.length)) {
                            const O = k.data[0];
                            de.value = O, Le.value = !0, Re.value = ""
                        }
                    } catch {}
                };
            async function Tt(k) {
                R.type != k.withdrawID && (u.replace(), k.withdrawID == 20 && (D.value = !0), Y.value = k.need100 === !0, R.type = k.withdrawID, T.value = {}, await it(), Ye.value = k.name || "", R.bid = Ve.value.length > 0 ? Ve.value[0].bid : 0, R.amount = 0, I.value && (I.value.usdtCount = 0))
            }

            function va() {
                T.value = F.value.withdrawalslist.find(O => O.bid == R.bid);
                const k = R.type === 27 ? Ve.value : F.value.withdrawalslist || [];
                !T.value && k.length && (R.bid = k[0].bid, T.value = k[0])
            }
            async function it() {
                var O, K, Te, qe;
                h(!0);
                const k = await X(Ze({
                    withdrawid: R.type
                }));
                h(!1), k && (F.value = k.data, Pe.value = (k == null ? void 0 : k.data.arUpiRecommandBankList) || [], R.type === 27 && (Pe.value.length > 0 && !U.query.bankCode ? ue.value = Pe.value[0].bankCode : ue.value = U.query.bankCode), v.setWithdrawalslist(k.data.withdrawalslist), o((O = k.data) == null ? void 0 : O.withdrawalsrule), (Te = (K = k.data) == null ? void 0 : K.withdrawalsrule) != null && Te.arbWithdrawRecommand && !d.value && (r.value = !0), k.data.lastBandCarkName ? localStorage.setItem("lastBandCarkName", (qe = k.data) == null ? void 0 : qe.lastBandCarkName) : localStorage.removeItem("lastBandCarkName"), va())
            }

            function pa() {
                u.push({
                    name: "CustomerService"
                })
            }

            function _a() {
                u.push({
                    name: "rpwd"
                })
            }
            const ma = () => {
                    u.push({
                        name: "StrongBox"
                    })
                },
                ha = async () => {
                    const k = await X(Da({
                            key: "C2CWithdrawRewardRate"
                        })),
                        O = (k == null ? void 0 : k.data.value1) || 0;
                    S.value = Number(O)
                },
                Nt = k => {
                    R.amount = k
                };
            je(R, k => {
                v.setWithdrawal({ ...k
                }), n(k)
            }), je(() => R.type, k => {
                k === 27 && Ct()
            });
            const wa = async () => {
                var O, K;
                const k = (K = (O = u.currentRoute.value) == null ? void 0 : O.query) == null ? void 0 : K.bid;
                v.getWithdrawal.type && (R.type = v.getWithdrawal.type), w({
                    signature: P.token
                }), a(), k && (R.bid = Number(k)), await ca(), await it(), await ha()
            };
            return _e(() => {
                wa()
            }), (k, O) => {
                var It, At;
                const K = V("NavBar"),
                    Te = V("svg-icon"),
                    qe = V("van-icon"),
                    ge = V("van-dialog"),
                    fa = V("van-popup"),
                    St = ze("lazy");
                return l(), c(Q, null, [e("div", ol, [p(K, {
                    title: k.$t("withdraw"),
                    "left-arrow": "",
                    onClickLeft: na,
                    onClickRight: O[0] || (O[0] = se => $(u).push({
                        name: "WithdrawHistory"
                    }))
                }, {
                    right: Z(() => [e("span", null, t(k.$t("withdrawRecords")), 1)]),
                    _: 1
                }, 8, ["title"]), e("div", il, [b("资产余额"), p(pn, {
                    data_NewSetWithdrawal: R,
                    withdrawalsrule: F.value.withdrawalsrule
                }, null, 8, ["data_NewSetWithdrawal", "withdrawalsrule"]), b("提款方式"), p(Gn, {
                    data_NewSetWithdrawal: R,
                    withdrawalTypeslist: Ce.value,
                    c2cAward: S.value,
                    onOnSelectWithdrawalType: Tt,
                    maxRechargeRifts: We.value,
                    ArRechargeRifts: Ne.value
                }, null, 8, ["data_NewSetWithdrawal", "withdrawalTypeslist", "c2cAward", "maxRechargeRifts", "ArRechargeRifts"]), b(" upi "), [27, 2].includes(R.type) ? (l(), c(Q, {
                    key: 0
                }, [Pe.value.length && R.type !== 2 ? (l(), fe(ts, {
                    key: 0,
                    bankList: Pe.value,
                    "bank-code": ue.value,
                    onOnSelectWithdrawalType: O[1] || (O[1] = se => {
                        var Wt;
                        ue.value = se, R.bid = ((Wt = Ve.value[0]) == null ? void 0 : Wt.bid) || 0
                    })
                }, null, 8, ["bankList", "bank-code"])) : b("v-if", !0), p(Pt, {
                    bankCode: ue.value,
                    withdrawalType: R.type,
                    withdrawalslist: Ve.value,
                    bid: R.bid
                }, null, 8, ["bankCode", "withdrawalType", "withdrawalslist", "bid"])], 64)) : b("v-if", !0), b(" c2cupi "), R.type == 20 ? (l(), c(Q, {
                    key: 1
                }, [p(Pt, {
                    withdrawalslist: F.value.withdrawalslist,
                    bid: R.bid
                }, null, 8, ["withdrawalslist", "bid"]), p(Do, {
                    c2crule: F.value.withdrawalsrule,
                    c2cAward: S.value,
                    onSetc2cAmount: Nt,
                    verify100: Y.value,
                    c2cName: ((It = Ce.value.find(se => se.withdrawID == 20)) == null ? void 0 : It.name) || ""
                }, {
                    default: Z(() => [e("div", ll, [e("button", {
                        class: oe(["recycleBtn", {
                            active: M.value
                        }]),
                        onClick: ot
                    }, t(k.$t("withdraw")), 3)])]),
                    _: 1
                }, 8, ["c2crule", "c2cAward", "verify100", "c2cName"]), p(ni, {
                    ref_key: "c2cRecordRef",
                    ref: q
                }, null, 512)], 64)) : R.type == 21 ? (l(), fe(Yi, {
                    key: 2,
                    onOnShowPwdD: O[2] || (O[2] = se => ot()),
                    ref_key: "ArCardRef",
                    ref: y
                }, null, 512)) : [4, 23, 24, 22].includes(R.type) ? (l(), c(Q, {
                    key: 3
                }, [R.type === 22 ? (l(), fe(Ii, {
                    key: 0,
                    withdrawalslist: F.value.withdrawalslist,
                    withdrawType: R.type,
                    bid: R.bid,
                    name: Ye.value,
                    rsnInfo: N.value,
                    currentType: Ce.value.find(se => se.withdrawID == 22),
                    onGetRnsTypeInfo: ua
                }, null, 8, ["withdrawalslist", "withdrawType", "bid", "name", "rsnInfo", "currentType"])) : (l(), fe(fi, {
                    key: 1,
                    withdrawalslist: F.value.withdrawalslist,
                    withdrawType: R.type,
                    bid: R.bid,
                    name: Ye.value
                }, null, 8, ["withdrawalslist", "withdrawType", "bid", "name"])), J.value ? b("v-if", !0) : (l(), fe(pi, {
                    key: 2,
                    rule: F.value.withdrawalsrule,
                    award: S.value,
                    wtype: R.type,
                    onSetc2cAmount: Nt,
                    name: ((At = Ce.value.find(se => se.withdrawID == 20)) == null ? void 0 : At.name) || "",
                    verify100: Y.value
                }, {
                    default: Z(() => [e("div", rl, [e("button", {
                        class: oe(["recycleBtn", {
                            active: M.value
                        }]),
                        onClick: ot
                    }, t(k.$t("withdraw")), 3)])]),
                    _: 1
                }, 8, ["rule", "award", "wtype", "name", "verify100"])), b("提现记录"), J.value ? b("v-if", !0) : (l(), fe(ht, {
                    key: 3,
                    ref_key: "withdrawHistory",
                    ref: A
                }, null, 512))], 64)) : (l(), c(Q, {
                    key: 4
                }, [b("银行卡模块"), F.value.withdrawalslist.length ? (l(), c("div", {
                    key: 0,
                    class: "bankInfo",
                    onClick: O[3] || (O[3] = se => ia())
                }, [
                    [1, 5].includes(R.type) ? (l(), c("div", {
                        key: 0,
                        class: oe(["bankInfoItem", `type${R.type}`])
                    }, [e("div", null, [p(Te, {
                        name: R.type
                    }, null, 8, ["name"]), e("span", null, t(T.value.bankName), 1)]), e("div", null, [e("span", null, t(T.value.beneficiaryName), 1), e("span", null, t(T.value.accountNo), 1)]), p(qe, {
                        name: "arrow"
                    })], 2)) : b("v-if", !0), [3, 10].includes(R.type) ? (l(), c("div", dl, [e("div", null, [e("img", {
                        src: $(be)("wallet/withdrawType", `${R.type}`)
                    }, null, 8, cl), e("span", null, t(T.value.bankName), 1)]), e("div", null, [e("span", null, t(T.value.accountNo), 1), p(qe, {
                        name: "arrow"
                    })]), e("div", null, [e("span", null, t(T.value.usdtRemarkName), 1)])])) : b("v-if", !0), [6, 8].includes(R.type) ? (l(), c("div", ul, [e("div", null, [e("img", {
                        src: $(be)("wallet/withdrawType", `${R.type}`)
                    }, null, 8, vl), R.type == 6 ? (l(), c("span", pl, t(T.value.bankName), 1)) : b("v-if", !0), R.type == 8 ? (l(), c("span", _l, t(T.value.walletName), 1)) : b("v-if", !0)]), e("div", null, [R.type == 6 ? (l(), c("span", ml, t(T.value.accountNo), 1)) : b("v-if", !0), R.type == 8 ? (l(), c("span", hl, t(T.value.mobileNO), 1)) : b("v-if", !0)])])) : b("v-if", !0)
                ])) : b("v-if", !0), le(p(ut, {
                    type: R.type,
                    isShowhintTextO: !0
                }, null, 8, ["type"]), [
                    [pt, [1, 3, 6, 8, 5, 10].includes(R.type) && F.value.withdrawalslist.length == 0]
                ]), b("输入区"), p(Vs, {
                    data_NewSetWithdrawal: R,
                    withdrawalsrule: F.value.withdrawalsrule,
                    withdrawalslist: F.value.withdrawalslist,
                    verify100: Y.value,
                    ref_key: "withdrawField",
                    ref: I
                }, null, 8, ["data_NewSetWithdrawal", "withdrawalsrule", "withdrawalslist", "verify100"]), e("div", wl, [e("button", {
                    class: oe(["recycleBtn", {
                        active: M.value
                    }]),
                    onClick: ot
                }, t(k.$t("withdraw")), 3)]), b("提现说明组件"), p(vt, {
                    withdrawType: R.type,
                    withdrawalsrule: F.value.withdrawalsrule
                }, null, 8, ["withdrawType", "withdrawalsrule"]), b("提现记录"), p(ht, {
                    ref_key: "withdrawHistory",
                    ref: A
                }, null, 512)], 64))]), b("提现成功弹窗"), p(ge, {
                    show: B.value,
                    "onUpdate:show": O[5] || (O[5] = se => B.value = se),
                    "show-confirm-button": !1,
                    "z-index": "100"
                }, {
                    default: Z(() => [le(e("img", fl, null, 512), [
                        [St, $(be)("public", "succeed")]
                    ]), e("div", yl, t(k.$t("tipWithdrawalApplicationSuccess")), 1), e("div", gl, [e("span", null, t(k.$t("tipWithdrawWillBeCompletedIn2Hours")), 1), e("span", null, t(k.$t("tipPlaWaitPaciently")) + "...", 1)]), e("div", {
                        class: "van-dialog__content-btn",
                        onClick: O[4] || (O[4] = se => $t())
                    }, t(k.$t("confirm")), 1)]),
                    _: 1
                }, 8, ["show"]), p(mt, {
                    class: "c2c",
                    show: z.value,
                    "onUpdate:show": O[6] || (O[6] = se => z.value = se),
                    showCancelBtn: !1,
                    onConfirm: O[7] || (O[7] = se => $t("c2c")),
                    title: k.$t("withdrawTip2")
                }, {
                    header: Z(() => [le(e("img", bl, null, 512), [
                        [St, $(be)("public", "succeed")]
                    ])]),
                    content: Z(() => [e("div", kl, [e("h1", {
                        innerHTML: k.$t("withdrawTip3")
                    }, null, 8, $l), e("p", {
                        innerHTML: k.$t("withdrawTip4")
                    }, null, 8, Cl)])]),
                    _: 1
                }, 8, ["show", "title"]), b("输入密码弹窗"), G.value ? (l(), fe(fa, {
                    key: 0,
                    show: G.value,
                    "onUpdate:show": O[10] || (O[10] = se => G.value = se),
                    position: "bottom",
                    closeable: "",
                    round: ""
                }, {
                    default: Z(() => [e("div", Tl, [e("div", Nl, [p(Te, {
                        name: "safeIcon"
                    }), e("h1", null, t(k.$t("withdrawDialogDesc1")), 1)]), Sl, Il, p(en, {
                        value: R.pwd,
                        "onUpdate:value": O[8] || (O[8] = se => R.pwd = se),
                        label: k.$t("withdrawDialogPh"),
                        maxlength: 32
                    }, null, 8, ["value", "label"]), e("span", Al, t(k.$t("withdrawDialogDesc3")), 1), e("div", Wl, [ee.value ? (l(), c("span", {
                        key: 0,
                        onClick: _a
                    }, t(k.$t("withdrawDialogDesc4")), 1)) : b("v-if", !0), e("div", {
                        class: "red",
                        onClick: pa
                    }, t(k.$t("withdrawDialogDesc5")), 1)]), e("div", Bl, [e("button", {
                        onClick: O[9] || (O[9] = () => G.value = !1)
                    }, t(k.$t("withdrawDialogDesc6")), 1), e("button", {
                        onClick: oa
                    }, t(k.$t("withdrawDialogDesc7")), 1)])])]),
                    _: 1
                }, 8, ["show"])) : b("v-if", !0), b("不在提现时间内提示"), p(ge, {
                    show: ne.value,
                    "onUpdate:show": O[11] || (O[11] = se => ne.value = se),
                    "show-confirm-button": !1,
                    "z-index": "100"
                }, {
                    default: Z(() => [p(sl)]),
                    _: 1
                }, 8, ["show"]), p(ge, {
                    show: D.value,
                    "onUpdate:show": O[13] || (O[13] = se => D.value = se),
                    showConfirmButton: !1,
                    class: "c2cconfirm",
                    width: "100%"
                }, {
                    default: Z(() => [D.value ? (l(), fe(yo, {
                        key: 0,
                        showC2c: D.value,
                        "onUpdate:showC2c": O[12] || (O[12] = se => D.value = se)
                    }, null, 8, ["showC2c"])) : b("v-if", !0)]),
                    _: 1
                }, 8, ["show"]), p(mt, {
                    show: H.value,
                    "onUpdate:show": O[14] || (O[14] = se => H.value = se),
                    showCancelBtn: !1,
                    showCloseIcon: !0,
                    clickOutSide: !0,
                    onConfirm: O[15] || (O[15] = () => H.value = !1)
                }, {
                    content: Z(() => [e("h1", null, t(k.$t("withdrwsTip1")), 1)]),
                    _: 1
                }, 8, ["show"])]), p(ge, {
                    "class-name": "safebox-dialog",
                    show: W.value,
                    "onUpdate:show": O[17] || (O[17] = se => W.value = se)
                }, {
                    footer: Z(() => [e("div", Dl, t(k.$t("safeG")), 1), e("div", {
                        class: oe(["active", {
                            a: i.value
                        }]),
                        onClick: sa
                    }, [p(Te, {
                        name: "active"
                    }), L(t(k.$t("checkSafeBox")), 1)], 2), e("div", Pl, [e("div", {
                        onClick: O[16] || (O[16] = se => W.value = !1)
                    }, t(k.$t("no")), 1), e("div", {
                        onClick: ma
                    }, t(k.$t("go")), 1)])]),
                    default: Z(() => [e("div", {
                        class: "content",
                        innerHTML: x.value
                    }, null, 8, Ul)]),
                    _: 1
                }, 8, ["show"]), p(ge, {
                    class: "arupiAmount-dialog",
                    closeOnClickOverlay: !0,
                    show: r.value,
                    "onUpdate:show": O[20] || (O[20] = se => r.value = se),
                    "show-confirm-button": !1,
                    width: 327
                }, {
                    default: Z(() => [e("div", Rl, [e("div", Vl, t(k.$t("arupiTitle")), 1), e("div", {
                        class: "title2",
                        innerHTML: re.value
                    }, null, 8, Ol), e("div", Ml, [e("div", {
                        class: "goBuy",
                        onClick: O[18] || (O[18] = () => {
                            Tt({
                                withdrawID: 21
                            }), r.value = !1, d.value = !0
                        })
                    }, t(k.$t("goarWithdraw")), 1), e("div", {
                        class: "clance",
                        onClick: O[19] || (O[19] = () => {
                            r.value = !1, d.value = !0
                        })
                    }, t(k.$t("cancel")), 1)])])]),
                    _: 1
                }, 8, ["show"]), p(ge, {
                    class: "arupiAmount-dialog",
                    closeOnClickOverlay: !0,
                    show: Me.value,
                    "onUpdate:show": O[22] || (O[22] = se => Me.value = se),
                    "show-confirm-button": !1,
                    width: 327
                }, {
                    default: Z(() => [e("div", Ll, [e("div", ql, t(k.$t("kindTips")), 1), e("div", jl, [e("p", null, t(k.$t("quickTips")), 1), e("p", null, t(k.$t("quickTips2")), 1)]), e("div", Fl, [e("div", {
                        class: "clance",
                        onClick: O[21] || (O[21] = se => Me.value = !1)
                    }, t(k.$t("changeAccount")), 1), e("div", {
                        class: "goBuy",
                        onClick: ra
                    }, t(k.$t("continueAccount")), 1)])])]),
                    _: 1
                }, 8, ["show"]), p(ge, {
                    show: Le.value,
                    "onUpdate:show": O[25] || (O[25] = se => Le.value = se),
                    showConfirmButton: !1,
                    width: "fit-content",
                    "lazy-render": ""
                }, {
                    default: Z(() => [p(ct, {
                        bid: de.value.bid,
                        bank: de.value.bankCode,
                        upi: de.value.upiAccount || de.value.accountNo,
                        mobile: de.value.mobileNo,
                        code: Re.value,
                        "onUpdate:code": O[23] || (O[23] = se => Re.value = se),
                        withdrawalId: de.value.withdrawID,
                        withdrawalAmount: de.value.price,
                        onConfirm: da,
                        onClose: O[24] || (O[24] = () => {
                            Le.value = !1, Re.value = ""
                        })
                    }, null, 8, ["bid", "bank", "upi", "mobile", "code", "withdrawalId", "withdrawalAmount"])]),
                    _: 1
                }, 8, ["show"])], 64)
            }
        }
    });
const El = ae(zl, [
        ["__scopeId", "data-v-80a607a5"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/index.vue"]
    ]),
    w_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: El
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    xl = {
        class: "chooseBank__container"
    },
    Hl = {
        class: "search"
    },
    Kl = ["placeholder"],
    Zl = {
        class: "chooseBank__container-content"
    },
    Gl = {
        class: "chooseBank__container-content-items"
    },
    Ql = {
        class: "ar-1px-b"
    },
    Yl = ["onClick"],
    Xl = {
        class: "chooseBank__container-content-items__title"
    },
    Jl = ["src"],
    er = te({
        __name: "index",
        props: {
            bankList: {
                type: Array,
                required: !0
            }
        },
        emits: ["onSelectItem"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                m = g("");
            let i = he([]),
                r = g([]);

            function d(h) {
                n("onSelectItem", h)
            }
            async function s() {
                if (console.log("----------->", Array.isArray(o.bankList)), Array.isArray(o.bankList) && o.bankList.length > 0) {
                    i = o.bankList, r.value = i;
                    return
                }
                const h = await X(Ge({
                    withdrawid: 1
                }));
                h && (i = h.data.banklist, r.value = i)
            }
            return je(m, () => {
                i.length > 0 && (r.value = i.filter(h => h.bankName.toLowerCase().indexOf(m.value.toLowerCase()) !== -1))
            }), _e(() => {
                s()
            }), (h, w) => {
                const a = V("van-icon");
                return l(), c("div", xl, [e("div", Hl, [p(a, {
                    name: "search",
                    size: "35"
                }), le(e("input", {
                    placeholder: h.$t("phSearchBank"),
                    "onUpdate:modelValue": w[0] || (w[0] = _ => m.value = _)
                }, null, 8, Kl), [
                    [ye, m.value, void 0, {
                        trim: !0
                    }]
                ])]), e("div", Zl, [e("div", Gl, [e("div", Ql, t(h.$t("selectBank")), 1), (l(!0), c(Q, null, ke($(r), _ => (l(), c("div", {
                    key: _.bankID,
                    class: "chooseBank__container-content-items__item ar-1px-b",
                    onClick: u => d(_)
                }, [e("div", Xl, [e("img", {
                    src: _.bankLogo,
                    alt: ""
                }, null, 8, Jl), e("span", null, t(_.bankName), 1)])], 8, Yl))), 128))])])])
            }
        }
    });
const Yt = ae(er, [
        ["__scopeId", "data-v-c1c91417"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/ChooseBank/index.vue"]
    ]),
    f_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Yt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    tr = {
        class: "banks-mask"
    },
    ar = {
        class: "choose-bank"
    },
    nr = {
        class: "choose-title"
    },
    sr = {
        class: "choose-list"
    },
    or = {
        class: "warm-tips"
    },
    ir = {
        class: "bank-radio-group"
    },
    lr = te({
        __name: "banks",
        props: {
            modelValue: {
                type: Boolean,
                default: !1
            },
            list: {
                type: Array,
                default: () => []
            }
        },
        emits: ["update:modelValue", "changeBank"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                m = g({
                    name: "",
                    code: 0
                }),
                i = () => {
                    const d = m.value.code,
                        s = o.list.find(h => h.code == d);
                    d !== 0 && s && (n("changeBank", s), n("update:modelValue", !1))
                },
                r = () => {
                    n("update:modelValue", !1)
                };
            return (d, s) => {
                const h = V("van-radio"),
                    w = V("van-radio-group"),
                    a = V("svg-icon");
                return o.modelValue ? (l(), fe(ba, {
                    key: 0,
                    to: "body"
                }, [e("div", tr, [e("div", ar, [e("div", nr, t(d.$t("selectBank")), 1), e("div", sr, [e("p", or, t(d.$t("chooseBankWarmTips")), 1), e("div", ir, [p(w, {
                    class: "bank-radio-group-van",
                    modelValue: m.value.code,
                    "onUpdate:modelValue": s[0] || (s[0] = _ => m.value.code = _)
                }, {
                    default: Z(() => [(l(!0), c(Q, null, ke(o.list, _ => (l(), fe(h, {
                        class: "bank-radio-item",
                        name: _.code
                    }, {
                        default: Z(() => [L(t(_.name), 1)]),
                        _: 2
                    }, 1032, ["name"]))), 256))]),
                    _: 1
                }, 8, ["modelValue"])]), e("button", {
                    class: "confirm-button",
                    onClick: i
                }, t(d.$t("confirm")), 1)])]), e("div", {
                    class: "close",
                    onClick: r
                }, [p(a, {
                    class: "img",
                    name: "close"
                })])])])) : b("v-if", !0)
            }
        }
    });
const rr = ae(lr, [
        ["__scopeId", "data-v-6db521fb"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddBankCard/banks.vue"]
    ]),
    dr = {
        class: "addBankCard__container"
    },
    cr = {
        key: 0,
        class: "addBankCard__container-content"
    },
    ur = {
        class: "addBankCard__container-content-top"
    },
    vr = ["src"],
    pr = {
        class: "addBankCard__container-content-item"
    },
    _r = {
        class: "label"
    },
    mr = {
        class: "addBankCard__container-content-item"
    },
    hr = {
        class: "label"
    },
    wr = ["placeholder", "readonly"],
    fr = {
        key: 0,
        class: "red"
    },
    yr = {
        key: 1,
        class: "red"
    },
    gr = {
        class: "addBankCard__container-content-item"
    },
    br = {
        class: "label"
    },
    kr = ["placeholder"],
    $r = {
        class: "addBankCard__container-content-item"
    },
    Cr = {
        class: "label phone_icon"
    },
    Tr = ["placeholder"],
    Nr = {
        key: 0,
        class: "addBankCard__container-content-item"
    },
    Sr = {
        class: "label"
    },
    Ir = ["placeholder"],
    Ar = {
        key: 1,
        class: "addBankCard__container-content-item"
    },
    Wr = {
        class: "label"
    },
    Br = ["placeholder"],
    Ur = {
        key: 2,
        class: "addBankCard__container-content-item"
    },
    Dr = {
        class: "label"
    },
    Pr = ["placeholder"],
    Rr = {
        key: 3,
        class: "addBankCard__container-content-item"
    },
    Vr = {
        class: "label"
    },
    Or = ["placeholder"],
    Mr = {
        class: "addBankCard__container-content-btn"
    },
    Lr = {
        key: 1
    },
    qr = te({
        __name: "index",
        setup(f) {
            const n = g(!1),
                {
                    t: o
                } = me(),
                m = g(0),
                {
                    setLoading: i
                } = Be(),
                r = yt(),
                d = ve(),
                {
                    isOpenWithdraw: s,
                    isOpenAddBankCardOpenEmail: h
                } = Ee(),
                w = d.currentRoute.value.query.fromV || "Withdraw-BankCard",
                a = g(),
                _ = g([]),
                {
                    iseditor: u,
                    onInput: U,
                    setUL: v,
                    onLoad: I,
                    makeTxt: y
                } = De(),
                A = j(() => a.value ? a.value : o("addCardMsg1"));

            function T(F) {
                C.bankid = F.bankID, a.value = F.bankName, m.value = 0
            }
            const N = j(() => m.value == 0 ? o("titleAddBankCard") : o("selectBank")),
                q = g(!1),
                S = g(!1),
                D = g(!1);
            let H = he([]);
            const ee = Ue(),
                P = j(() => ee.getDollarSign);
            P.value && (q.value = ["₫", "K"].includes(P.value), S.value = P.value == "₹", D.value = P.value == "৳");

            function ie() {
                if (m.value > 0) return m.value = 0;
                d.replace({
                    name: w,
                    query: {
                        type: "Add"
                    }
                })
            }
            const C = he({
                smsCode: "",
                ifsccode: "",
                bankid: 0,
                beneficiaryname: "",
                accountno: "",
                email: "",
                mobileno: "",
                bankcitycode: "",
                bankprovincecode: "",
                bankbranchaddress: "",
                type: "",
                codeType: $e.addBankCard
            });
            _e(() => {
                J()
            });
            async function J() {
                const F = await X(Ge({
                    withdrawid: 1
                }));
                F && (H = F.data.banklist, C.ifsccode && C.ifsccode.length >= 4 && R())
            }
            const W = xe({
                    content: () => p(He, {
                        type: C.type,
                        "onUpdate:type": F => C.type = F,
                        code: C.smsCode,
                        "onUpdate:code": F => C.smsCode = F,
                        onConfirm: z,
                        codeType: $e.addBankCard
                    }, null),
                    beforeClose: () => {
                        C.smsCode = ""
                    }
                }),
                Y = j(() => !(C.beneficiaryname.trim().length == 0 || C.accountno.trim().length == 0 || C.mobileno.trim().length == 0 || !S.value && !D.value && C.bankbranchaddress.trim().length == 0 || C.bankid == 0 || S.value == !0 && C.ifsccode.trim().length == 0 || D.value == !0 && C.ifsccode.trim().length == 0)),
                M = () => {
                    const F = localStorage.getItem("numberType") || r.userForm.numberType;
                    if (!Y.value) return !1;
                    if (C.bankid == 0) return E({
                        message: o("addCardMsg1"),
                        wordBreak: "break-word"
                    });
                    if (C.beneficiaryname.toString().trim().length == 0) return E({
                        message: o("addCardMsg2"),
                        wordBreak: "break-word"
                    });
                    if (C.accountno.toString().trim().length == 0) return E({
                        message: o("addCardMsg3"),
                        wordBreak: "break-word"
                    }); {
                        let re;
                        if (P.value == "R$") {
                            if (re = /^[0-9\-]{6,25}$/, C.accountno.indexOf("-") == -1) return E({
                                message: o("code212"),
                                wordBreak: "break-word"
                            })
                        } else re = /^[0-9]{6,25}$/;
                        if (!re.test(C.accountno)) return E({
                            message: o("code212"),
                            wordBreak: "break-word"
                        })
                    }
                    if (A.value.toUpperCase() == "STATE BANK OF INDIA" && C.accountno.toString().trim().charAt(0) == "0") return E({
                        message: o("addBC1", [A.value]),
                        wordBreak: "break-word"
                    });
                    if (C.mobileno.toString().trim().length == 0) return E({
                        message: o("addCardMsg4"),
                        wordBreak: "break-word"
                    });
                    if (!st(F, C.mobileno.trim().length)) return E({
                        message: o("wrongTel"),
                        wordBreak: "break-word"
                    });
                    if (C.bankbranchaddress.toString().trim().length == 0 && !S.value && !D.value) return E({
                        message: o("addCardMsg5"),
                        wordBreak: "break-word"
                    });
                    if (h.value && C.email.toString().trim().length == 0) return E({
                        message: o("addCardMsg6"),
                        wordBreak: "break-word"
                    });
                    if (S.value == !0) {
                        if (C.ifsccode.trim().length == 0) return E({
                            message: o("phEnter") + o("IFSCCode"),
                            wordBreak: "break-word"
                        });
                        if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(C.ifsccode)) return E({
                            message: o("IFSCCode") + o("formatErr"),
                            wordBreak: "break-word"
                        })
                    }
                    return h.value && !Zt.email1.test(C.email) ? E({
                        message: o(Gt.email),
                        wordBreak: "break-word"
                    }) : D.value == !0 && C.ifsccode.trim().length == 0 ? E({
                        message: o("phEnter") + " Routing Number",
                        wordBreak: "break-word"
                    }) : !0
                };
            async function B() {
                if (C.smsCode = "", M() === !0) {
                    if (s.value) return W.open();
                    await z()
                }
            }
            async function z() {
                const F = localStorage.getItem("numberType") || r.userForm.numberType;
                i(!0), C.beneficiaryname = C.beneficiaryname.trim(), await X(Va(Object.assign({}, C, {
                    mobileno: F + C.mobileno
                }))) && (Fe(o("addedSuccessfully")), W.close(), await d.replace({
                    name: w,
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), i(!1)
            }

            function G() {
                P.value == "R$" ? C.accountno = C.accountno.replace(/[^\d\-]+/g, "") : C.accountno = C.accountno.replace(/[^\d]+/g, "")
            }

            function ne(F) {
                const re = F.substring(0, 4).toUpperCase();
                return H.filter(We => We.ifscCode.toUpperCase() === re).map(We => ({
                    name: We.bankName,
                    code: We.bankID
                }))
            }
            const pe = () => {
                    C.ifsccode = C.ifsccode.replace(/[^a-zA-Z0-9]/g, ""), v(C, "ifsccode")
                },
                R = () => {
                    const F = ne(C.ifsccode.substring(0, 4));
                    if (F.length > 1 && C.ifsccode.length >= 4) return _.value = F, n.value = !0;
                    const re = F[0] || {
                        name: "",
                        code: 0
                    };
                    re && re.code && C.ifsccode ? (a.value = re.name, C.bankid = re.code) : (a.value = o("addCardMsg1"), C.bankid = 0), v(C, "ifsccode")
                },
                we = F => {
                    a.value = F.name, C.bankid = F.code
                };
            j(() => {
                const F = ne(C.ifsccode);
                return !(S.value && F.code != 0 && C.ifsccode)
            });

            function Oe() {
                m.value = 2
            }
            return I(C, "beneficiaryname"), (F, re) => {
                const We = V("NavBar"),
                    Ne = V("svg-icon"),
                    Pe = V("van-icon");
                return l(), c(Q, null, [e("div", dr, [p(We, {
                    title: N.value,
                    "left-arrow": "",
                    onClickLeft: ie
                }, null, 8, ["title"]), m.value == 0 ? (l(), c("div", cr, [e("div", ur, [e("img", {
                    src: $(be)("wallet", "hint")
                }, null, 8, vr), e("span", null, t(F.$t("tipBindUrOwnCardToEnsureFundSafety")), 1)]), e("div", pr, [e("div", _r, [p(Ne, {
                    name: "bank"
                }), L(" " + t(F.$t("selectBank")), 1)]), e("div", {
                    class: "selectB",
                    onClick: Oe
                }, [L(t(A.value) + " ", 1), p(Pe, {
                    name: "arrow"
                })])]), b("验证收款人姓名"), e("div", mr, [e("div", hr, [p(Ne, {
                    name: "name"
                }), L(" " + t(F.$t("payeeName")), 1)]), le(e("input", {
                    placeholder: F.$t("phEnterPayeeName"),
                    "onUpdate:modelValue": re[0] || (re[0] = ue => C.beneficiaryname = ue),
                    maxlength: "50",
                    onInput: re[1] || (re[1] = ue => $(y)(C, "beneficiaryname")),
                    readonly: $(u)
                }, null, 40, wr), [
                    [ye, C.beneficiaryname, void 0, {
                        trim: !0
                    }]
                ]), q.value ? (l(), c("span", fr, t(F.$t("validateDesc21")), 1)) : b("v-if", !0), q.value ? (l(), c("p", yr, t(F.$t("example")) + " : DINH THI HUYEN", 1)) : b("v-if", !0)]), e("div", gr, [e("div", br, [p(Ne, {
                    name: "bankCard"
                }), L(" " + t(F.$t("bankcardNo")), 1)]), le(e("input", {
                    placeholder: F.$t("phEnterBankcardNo"),
                    "onUpdate:modelValue": re[2] || (re[2] = ue => C.accountno = ue),
                    maxlength: "25",
                    onInput: G
                }, null, 40, kr), [
                    [ye, C.accountno, void 0, {
                        trim: !0
                    }]
                ])]), e("div", $r, [e("div", Cr, [p(Ne, {
                    name: "phone"
                }), L(" " + t(F.$t("tel")), 1)]), le(e("input", {
                    placeholder: F.$t("phEnterPayeeTel"),
                    "onUpdate:modelValue": re[3] || (re[3] = ue => C.mobileno = ue),
                    maxlength: "12",
                    onInput: re[4] || (re[4] = ue => $(U)(C, "mobileno"))
                }, null, 40, Tr), [
                    [ye, C.mobileno, void 0, {
                        trim: !0
                    }]
                ])]), $(h) ? (l(), c("div", Nr, [e("div", Sr, [p(Ne, {
                    name: "email"
                }), L(" " + t(F.$t("email")), 1)]), le(e("input", {
                    type: "text",
                    placeholder: F.$t("inputemail"),
                    "onUpdate:modelValue": re[5] || (re[5] = ue => C.email = ue),
                    maxlength: "250"
                }, null, 8, Ir), [
                    [ye, C.email, void 0, {
                        trim: !0
                    }]
                ])])) : b("v-if", !0), S.value ? (l(), c("div", Ar, [e("div", Wr, [p(Ne, {
                    name: "ifscCode"
                }), L(" " + t(F.$t("IFSCCode")), 1)]), le(e("input", {
                    placeholder: F.$t("phEnter") + F.$t("IFSCCode"),
                    "onUpdate:modelValue": re[6] || (re[6] = ue => C.ifsccode = ue),
                    onBlur: R,
                    onInput: pe,
                    maxlength: "11"
                }, null, 40, Br), [
                    [ye, C.ifsccode, void 0, {
                        trim: !0
                    }]
                ])])) : b("v-if", !0), D.value ? (l(), c("div", Ur, [e("div", Dr, [p(Ne, {
                    name: "address"
                }), L(" Routing Number ")]), le(e("input", {
                    placeholder: F.$t("phEnter") + " Routing Number",
                    "onUpdate:modelValue": re[7] || (re[7] = ue => C.ifsccode = ue)
                }, null, 8, Pr), [
                    [ye, C.ifsccode, void 0, {
                        trim: !0
                    }]
                ])])) : b("v-if", !0), !S.value && !D.value ? (l(), c("div", Rr, [e("div", Vr, [p(Ne, {
                    name: "address"
                }), L(" " + t(F.$t("branchBankAddr")), 1)]), le(e("textarea", {
                    class: "textarea",
                    name: "remark",
                    id: "",
                    cols: "30",
                    rows: "10",
                    placeholder: F.$t("phEnterBranchAddr"),
                    "onUpdate:modelValue": re[8] || (re[8] = ue => C.bankbranchaddress = ue),
                    maxlength: "100"
                }, null, 8, Or), [
                    [ye, C.bankbranchaddress, void 0, {
                        trim: !0
                    }]
                ])])) : b("v-if", !0), e("div", Mr, [e("button", {
                    class: oe({
                        active: Y.value
                    }),
                    onClick: B
                }, t(F.$t("save")), 3)])])) : (l(), c("div", Lr, [b("选择银行卡"), p(Yt, {
                    bankList: $(H),
                    onOnSelectItem: T
                }, null, 8, ["bankList"])]))]), p(rr, {
                    modelValue: n.value,
                    "onUpdate:modelValue": re[9] || (re[9] = ue => n.value = ue),
                    list: _.value,
                    onChangeBank: we
                }, null, 8, ["modelValue", "list"])], 64)
            }
        }
    });
const jr = ae(qr, [
        ["__scopeId", "data-v-1726638e"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddBankCard/index.vue"]
    ]),
    y_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: jr
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    nt = document.createElement("canvas"),
    Vt = nt.getContext("2d");
nt.width = 1920;
nt.height = 1080;
class Fr extends Error {
    constructor() {
        super("can't process cross-origin image"), this.name = "DropImageFetchError"
    }
}
class zr extends Error {
    constructor() {
        super("drag-and-dropped file is not of type image and can't be decoded"), this.name = "DropImageDecodeError"
    }
}

function Xt(f, n, o) {
    let m, i;
    const r = new Promise((d, s) => {
        m = d, i = s
    });
    return f.addEventListener(n, m), f.addEventListener(o, i), r.finally(() => {
        f.removeEventListener(n, m), f.removeEventListener(o, i)
    }), r
}

function Er(f, n, o) {
    const m = Math.min(1, nt.width / n, nt.height / o),
        i = m * n,
        r = m * o;
    return Vt.drawImage(f, 0, 0, i, r), Vt.getImageData(0, 0, i, r)
}

function xr(f) {
    const n = f.naturalWidth,
        o = f.naturalHeight;
    return Er(f, n, o)
}
async function Hr(f) {
    if (f.startsWith("http") && f.includes(location.host) === !1) throw new Fr;
    const n = document.createElement("img");
    return n.src = f, await Xt(n, "load"), xr(n)
}
async function Kr(f) {
    if (/image.*/.test(f.type)) {
        const n = new FileReader;
        n.readAsDataURL(f);
        const m = (await Xt(n, "load")).target.result,
            i = await Hr(m);
        return ka(i.data, i.width, i.height)
    } else throw new zr
}
const Jt = f => (Se("data-v-b3c0cdff"), f = f(), Ie(), f),
    Zr = {
        class: "addupi_C"
    },
    Gr = {
        class: "addupi_C-header wallet_18"
    },
    Qr = Jt(() => e("div", {
        class: "addupi_C-title"
    }, "UPI Name", -1)),
    Yr = {
        class: "addupi_C-title"
    },
    Xr = {
        class: "addupi_C_number"
    },
    Jr = {
        class: "tip"
    },
    ed = Jt(() => e("div", {
        class: "addupi_C-title"
    }, "UPI ID", -1)),
    td = {
        key: 0,
        class: "addupi_C-title"
    },
    ad = {
        key: 2,
        class: "addupi_C-title"
    },
    nd = {
        key: 3,
        class: "addupi_C-uploader"
    },
    sd = {
        class: "addupi_C-uploader-btn"
    },
    od = {
        key: 4,
        class: "addupi_C-title"
    },
    id = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                o = Ae(),
                {
                    isOpenWithdraw: m
                } = Ee(),
                i = Ue(),
                r = g("91"),
                d = g(""),
                {
                    t: s
                } = me(),
                h = g(""),
                w = g([]),
                a = g(),
                _ = j(() => n.currentRoute.value.query.bankCode || ""),
                {
                    iseditor: u,
                    onLoad: U,
                    makeTxt: v
                } = De(),
                I = () => {
                    n.replace({
                        name: "Withdraw-FastUpi",
                        query: {
                            type: "Add",
                            bankCode: _.value,
                            bid: o.query.bid || ""
                        }
                    })
                },
                y = he({
                    beneficiaryName: "",
                    accountNo: "",
                    smsCode: "",
                    type: "",
                    bankCode: _.value,
                    categoryId: _.value ? 27 : null,
                    mobileNo: "",
                    codeType: $e.addNewUPI_N,
                    confirmAccountNo: "",
                    pin: ""
                }),
                T = xe({
                    content: () => _.value && i.getNeedFastKycValidIsOpen ? p(ct, {
                        code: y.smsCode,
                        "onUpdate:code": M => y.smsCode = M,
                        mobile: y.mobileNo,
                        onConfirm: W,
                        bank: _.value,
                        upi: y.accountNo
                    }, null) : p(He, {
                        type: y.type,
                        "onUpdate:type": M => y.type = M,
                        code: y.smsCode,
                        "onUpdate:code": M => y.smsCode = M,
                        onConfirm: W,
                        codeType: y.codeType
                    }, null),
                    beforeClose: () => {
                        y.smsCode = ""
                    }
                }),
                N = M => (M.preventDefault(), !1);

            function q(M) {
                const B = M.target,
                    z = /[^0-9]/g;
                B.value = B.value.replace(z, "")
            }
            const S = M => {
                    y.accountNo = M.target.value.replace(/[\u4e00-\u9fa5]/g, "")
                },
                D = (M, B) => {
                    let z = "";
                    if (M.includes("://")) return z = new URL(M).searchParams.get("pa") || "", z === B; {
                        const G = M.match(/pa=([^&\s]+)/);
                        return z = G ? G[1] : "", z === B
                    }
                },
                H = async M => {
                    const B = w.value[0] || M,
                        z = y.accountNo || "";
                    if (!i.getNeedFastKycValidIsOpen && !_.value) return !0;
                    if (!z) return E(s("phEnterUPIID"));
                    if (!B) return E(s("withdrawQrcodeTips"));
                    try {
                        const G = await Kr(B.file);
                        return D(G.data, z.trim()) ? !0 : E(s("qrupiId"))
                    } catch (G) {
                        return console.log(G), E(s("upiUploadImg"))
                    }
                },
                ee = async M => typeof await H(M) == "boolean";

            function P(M) {
                var ne;
                const B = sessionStorage.getItem("areaPhoneLenList");
                let G = (ne = JSON.parse(B).find(pe => M.indexOf(pe.area.replace("+", "")) == 0)) == null ? void 0 : ne.area.replace("+", "");
                G && (r.value = G, d.value = M.substring(G.length))
            }
            const ie = j(() => y.beneficiaryName && y.accountNo && d && r),
                C = g(!1),
                J = async () => {
                    const M = await X(Et());
                    h.value = (M == null ? void 0 : M.data) || "", h.value != "" && P(h.value)
                },
                x = async () => {
                    if (!i.getNeedKycValid) return !1;
                    const M = await X(Ma({
                        categoryId: 27,
                        accountNo: y.accountNo
                    }));
                    return M ? (M.data && E({
                        message: s("code254"),
                        wordBreak: "break-word"
                    }), M.data) : !1
                },
                W = async () => {
                    const {
                        confirmAccountNo: M,
                        ...B
                    } = y;
                    if (C.value) return;
                    C.value = !0;
                    const z = await X(Oa(B));
                    C.value = !1, z && (Fe(s("addedSuccessfully")), T.close(), await n.replace({
                        name: "Withdraw-FastUpi",
                        query: {
                            bankCode: _.value,
                            bid: o.query.bid || ""
                        }
                    }))
                };
            U(y, "beneficiaryName");
            const Y = async () => {
                const M = /^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*$/;
                if (!y.mobileNo) return E(s("pphone"));
                if (!st(r.value, `${y.mobileNo}`.trim().length)) return E({
                    message: s("wrongTel"),
                    wordBreak: "break-word"
                });
                if (_.value === "slice" && !/^\d{4}$/.test(y.pin)) return E(s("pinFormatError"));
                if (!M.test(y.accountNo)) return E(s("UPIID"));
                if (typeof await H() == "boolean" && !await x()) {
                    if (!M.test(y.confirmAccountNo) && !_.value) return E(s("confirmAccountNo"));
                    if (y.accountNo !== y.confirmAccountNo && !_.value) return E(s("UPIIDNotSame"));
                    if (_.value && i.getNeedFastKycValidIsOpen || m.value) return T.open();
                    W()
                }
            };
            return Mt(a, () => {
                a.value.close()
            }), J(), (M, B) => {
                const z = V("NavBar"),
                    G = V("svg-icon"),
                    ne = V("van-field"),
                    pe = V("van-icon"),
                    R = V("van-uploader");
                return l(), c("div", Zr, [p(z, {
                    title: `${$(Xe)(_.value)} ${M.$t("paymentMethod")}`,
                    "left-arrow": "",
                    onClickLeft: I
                }, null, 8, ["title"]), e("div", Gr, [p(G, {
                    name: _.value || "upi"
                }, null, 8, ["name"]), L(t(M.$t("UPIInformation")), 1)]), Qr, p(ne, {
                    class: "upi-input",
                    modelValue: y.beneficiaryName,
                    "onUpdate:modelValue": B[0] || (B[0] = we => y.beneficiaryName = we),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    placeholder: M.$t("phEnterUPIName"),
                    readonly: $(u),
                    onInput: B[1] || (B[1] = we => $(v)(y, "beneficiaryName")),
                    rules: [{
                        required: !0,
                        message: M.$t("phEnterUPIName")
                    }]
                }, null, 8, ["modelValue", "placeholder", "readonly", "rules"]), e("div", Yr, t(M.$t("phoneN")), 1), e("div", Xr, [p(ne, {
                    class: "upi-input number",
                    modelValue: y.mobileNo,
                    "onUpdate:modelValue": B[2] || (B[2] = we => y.mobileNo = we),
                    modelModifiers: {
                        number: !0,
                        trim: !0
                    },
                    type: "text",
                    onInput: q,
                    maxlength: $(xt)(r.value),
                    placeholder: M.$t("plsEnterTel")
                }, null, 8, ["modelValue", "maxlength", "placeholder"])]), e("div", Jr, [p(pe, {
                    name: "warning-o",
                    size: "14"
                }), L(t(M.$t("upiTip1")), 1)]), ed, p(ne, {
                    class: "upi-input",
                    modelValue: y.accountNo,
                    "onUpdate:modelValue": B[3] || (B[3] = we => y.accountNo = we),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    onInput: S,
                    placeholder: M.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"]), _.value === "slice" ? (l(), c("div", td, t(M.$t("pin")), 1)) : b("v-if", !0), _.value === "slice" ? (l(), fe(ne, {
                    key: 1,
                    class: "upi-input",
                    modelValue: y.pin,
                    "onUpdate:modelValue": B[4] || (B[4] = we => y.pin = we),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 4,
                    min: 0,
                    max: 9999,
                    type: "digit",
                    placeholder: M.$t("enterPin")
                }, null, 8, ["modelValue", "placeholder"])) : b("v-if", !0), _.value ? (l(), c("div", ad, t(M.$t("withdrawQrcode")), 1)) : b("v-if", !0), _.value ? (l(), c("div", nd, [p(R, {
                    ref: "uploadRef",
                    "max-size": 5e3 * 1024,
                    accept: "image/*",
                    "after-read": ee,
                    "preview-full-image": !1,
                    modelValue: w.value,
                    "onUpdate:modelValue": B[5] || (B[5] = we => w.value = we),
                    "max-count": 1,
                    onOversize: B[6] || (B[6] = () => $(_t)(M.$t("sellTip14")))
                }, {
                    default: Z(() => [e("div", sd, [p(G, {
                        name: "uploadIcon"
                    }), e("span", null, t(w.value.length === 0 ? M.$t("uploadImage") : M.$t("changeImage")), 1)])]),
                    _: 1
                }, 8, ["modelValue"])])) : b("v-if", !0), _.value ? b("v-if", !0) : (l(), c("div", od, t(M.$t("confirm")) + " UPI ID", 1)), _.value ? b("v-if", !0) : (l(), fe(ne, {
                    key: 5,
                    onPaste: N,
                    class: "upi-input",
                    modelValue: y.confirmAccountNo,
                    "onUpdate:modelValue": B[7] || (B[7] = we => y.confirmAccountNo = we),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    placeholder: M.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"])), e("div", {
                    class: oe(["bind-bank-sumbit", {
                        disable: !ie.value
                    }]),
                    onClick: Y
                }, t(M.$t("save")), 3)])
            }
        }
    });
const ld = ae(id, [
        ["__scopeId", "data-v-b3c0cdff"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddFastUpi/index.vue"]
    ]),
    g_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ld
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    rd = {
        class: "addKBZ"
    },
    dd = {
        class: "addKBZ-top"
    },
    cd = ["src"],
    ud = {
        class: "addKBZ-item"
    },
    vd = {
        class: "label"
    },
    pd = {
        class: "selectB"
    },
    _d = {
        class: "addKBZ-item"
    },
    md = {
        class: "label"
    },
    hd = ["placeholder", "readonly"],
    wd = {
        class: "addKBZ-item"
    },
    fd = {
        class: "label"
    },
    yd = ["placeholder"],
    gd = te({
        __name: "index",
        setup(f) {
            const {
                iseditor: n,
                onInput: o,
                checkAccoutNo: m,
                onLoad: i,
                makeTxt: r
            } = De(), {
                t: d
            } = me(), s = ve(), {
                setLoading: h
            } = Be();
            let w = he([]);
            const a = g(""),
                {
                    isOpenWithdraw: _
                } = Ee(),
                u = he({
                    smsCode: "",
                    withdrawId: 8,
                    bankId: 0,
                    mobileNo: "",
                    beneficiaryName: "",
                    type: "",
                    codeType: $e.addKBZ
                }),
                U = j(() => !(u.mobileNo.trim().length == 0 || u.bankId == 0 || u.beneficiaryName.trim().length == 0));
            async function v() {
                const S = await X(Ge({
                    withdrawid: 8
                }));
                S && (w = S.data.banklist, a.value = w.length > 0 ? w[0].bankName : "", u.bankId = w.length > 0 ? w[0].bankID : 0)
            }
            _e(async () => {
                await v()
            });
            const I = () => !U.value || !localStorage.getItem("numberType") ? !1 : u.bankId == 0 ? E({
                    message: d("addCardMsg1"),
                    wordBreak: "break-word"
                }) : u.beneficiaryName.toString().trim().length == 0 ? E({
                    message: d("phEnterName"),
                    wordBreak: "break-word"
                }) : u.mobileNo.toString().trim().length == 0 ? E({
                    message: d("addCardMsg4"),
                    wordBreak: "break-word"
                }) : m(u.mobileNo, d("tel") + d("formatErr")) ? st(localStorage.getItem("numberType"), u.mobileNo.trim().length) ? !0 : E({
                    message: d("wrongTel"),
                    wordBreak: "break-word"
                }) : void 0,
                A = xe({
                    content: () => p(He, {
                        type: u.type,
                        "onUpdate:type": S => u.type = S,
                        code: u.smsCode,
                        "onUpdate:code": S => u.smsCode = S,
                        onConfirm: N,
                        codeType: $e.addKBZ
                    }, null),
                    beforeClose: () => {
                        u.smsCode = ""
                    }
                });
            async function T() {
                if (I() === !0) {
                    if (u.smsCode = "", _.value) return A.open();
                    await N()
                }
            }
            async function N() {
                h(!0), await X(dt(u)) && (A.close(), s.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), h(!1)
            }

            function q() {
                s.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    }
                })
            }
            return i(u, "beneficiaryName"), (S, D) => {
                const H = V("NavBar"),
                    ee = V("svg-icon");
                return l(), c("div", rd, [p(H, {
                    title: `${S.$t("addto")} KBZPay`,
                    "left-arrow": "",
                    onClickLeft: q
                }, null, 8, ["title"]), e("div", dd, [e("img", {
                    src: $(be)("wallet", "hint")
                }, null, 8, cd), e("span", null, t(S.$t("WaveTip1")), 1)]), e("div", ud, [e("div", vd, [p(ee, {
                    name: "bank"
                }), L(" " + t(S.$t("bankname")), 1)]), e("div", pd, t(a.value), 1)]), e("div", _d, [e("div", md, [p(ee, {
                    name: "name"
                }), L(" " + t(S.$t("name")), 1)]), le(e("input", {
                    placeholder: S.$t("phEnterName"),
                    "onUpdate:modelValue": D[0] || (D[0] = P => u.beneficiaryName = P),
                    maxlength: "50",
                    onInput: D[1] || (D[1] = P => $(r)(u, "beneficiaryName")),
                    readonly: $(n)
                }, null, 40, hd), [
                    [ye, u.beneficiaryName, void 0, {
                        trim: !0
                    }]
                ])]), e("div", wd, [e("div", fd, [p(ee, {
                    name: "phone"
                }), L(" " + t(S.$t("tel")), 1)]), le(e("input", {
                    placeholder: S.$t("phEnterPayeeTel"),
                    "onUpdate:modelValue": D[2] || (D[2] = P => u.mobileNo = P),
                    maxlength: 12,
                    onInput: D[3] || (D[3] = P => $(o)(u, "mobileNo"))
                }, null, 40, yd), [
                    [ye, u.mobileNo, void 0, {
                        trim: !0
                    }]
                ])]), e("div", {
                    class: oe(["addKBZ-btn", {
                        active: U.value
                    }]),
                    onClick: T
                }, t(S.$t("save")), 3)])
            }
        }
    });
const bd = ae(gd, [
        ["__scopeId", "data-v-ee22f671"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddKbz/index.vue"]
    ]),
    b_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: bd
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    kd = f => (Se("data-v-9694f22e"), f = f(), Ie(), f),
    $d = {
        class: "addBankCard__container"
    },
    Cd = {
        class: "addBankCard__container-content"
    },
    Td = {
        class: "addBankCard__container-content-top"
    },
    Nd = {
        class: "addBankCard__container-content-top-item"
    },
    Sd = {
        class: "label"
    },
    Id = ["readonly", "placeholder"],
    Ad = {
        class: "addBankCard__container-content-top-item"
    },
    Wd = kd(() => e("div", {
        class: "label"
    }, "CPF", -1)),
    Bd = ["readonly", "placeholder"],
    Ud = {
        class: "addBankCard__container-content-top-item"
    },
    Dd = {
        class: "label"
    },
    Pd = {
        class: "ar-searchbar"
    },
    Rd = {
        class: "addBankCard__container-content-top-item"
    },
    Vd = {
        class: "label"
    },
    Od = {
        class: "accountNo"
    },
    Md = {
        key: 0
    },
    Ld = ["placeholder"],
    qd = ["placeholder"],
    jd = {
        class: "addBankCard__container-content-btn"
    },
    Fd = {
        class: "search"
    },
    zd = te({
        __name: "index",
        setup(f) {
            const {
                getSelfCustomerServiceLink: n
            } = qt({
                ServerType: 2
            }), {
                t: o
            } = me(), {
                setLoading: m
            } = Be(), i = ve(), r = g(""), d = g(!1), s = i.currentRoute.value.query.fromV || "Withdraw-PIX";

            function h() {
                i.replace({
                    name: s,
                    query: {
                        type: "Add"
                    }
                })
            }
            const {
                isOpenWithdraw: w
            } = Ee(), a = he({
                bankId: 0,
                accountNo: "",
                name: "",
                cpf: "",
                smsCode: "",
                type: "",
                codeType: $e.addPIX,
                pixType: ""
            }), _ = g(localStorage.getItem("numberType")), u = g("");
            let U = g([]),
                v = he([]);
            const I = j(() => !(a.accountNo.trim().length == 0 || a.name.trim().length == 0 || a.cpf.trim().length == 0 || a.bankId == 0)),
                y = () => {
                    n()
                };

            function A(W) {
                W.preventDefault();
                const M = W.clipboardData.getData("text").replace(/[^\d]/g, "");
                W.target.value = M, W.target.id == "cpf" ? a.cpf = M : W.target.id == "accountNo" && (a.accountNo = M)
            }
            const T = () => {
                if (I.value) return a.name.trim().length == 0 ? E({
                    message: o("phEnterPayeeName"),
                    wordBreak: "break-word"
                }) : a.cpf.trim().length == 0 ? E({
                    message: o("enterCpf"),
                    wordBreak: "break-word"
                }) : C(a.cpf.trim()) ? a.bankId == 0 ? E({
                    message: o("tipsCpf2"),
                    wordBreak: "break-word"
                }) : a.accountNo.trim().length == 0 ? E({
                    message: o("tipsCpf3"),
                    wordBreak: "break-word"
                }) : (r.value.toUpperCase().indexOf("PHONE") != -1 || r.value.toUpperCase().indexOf("CPF") != -1) && a.accountNo.trim().length != 11 ? E({
                    message: o("tipsCpf4"),
                    wordBreak: "break-word"
                }) : r.value.toUpperCase().indexOf("CPF") != -1 && a.accountNo != a.cpf ? E({
                    message: o("pixTip1"),
                    wordBreak: "break-word"
                }) : ["EMALL", "EMAIL"].includes(r.value.toUpperCase()) && !Zt.email1.test(a.accountNo.trim()) ? E({
                    message: o(Gt.email),
                    wordBreak: "break-word"
                }) : !0 : E({
                    message: o("tipsCpf1"),
                    wordBreak: "break-word"
                })
            };
            async function N() {
                if (T() === !0) {
                    if (a.smsCode = "", w.value) return x.open();
                    await q()
                }
            }
            async function q() {
                m(!0);
                let W = a;
                if (r.value.toUpperCase().indexOf("PHONE") != -1) {
                    const M = _.value + a.accountNo;
                    W = Object.assign({}, a, {
                        accountNo: M
                    })
                }
                await X(La(W)) && (Fe(o("addedSuccessfully")), x.close(), a.accountNo = "", await i.replace({
                    name: s,
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), m(!1)
            }
            const S = g(!0);
            async function D() {
                const W = await X(qa());
                W && W.data != null ? (S.value = !0, a.name = W.data.realName, a.cpf = W.data.idCard) : S.value = !1
            }
            async function H() {
                const W = await X(Ge({
                    withdrawid: 5
                }));
                W && (v = W.data.banklist, r.value = v.length > 0 ? v[0].bankName : "", a.bankId = v.length > 0 ? v[0].bankID : 0, U.value = v, ee())
            }
            je(u, () => {
                v.length > 0 && (U.value = v.filter(W => W.bankName.toLowerCase().indexOf(u.value.toLowerCase()) !== -1))
            });

            function ee() {
                a.accountNo = "", a.pixType = "", r.value.toUpperCase().indexOf("CPF") != -1 && (a.pixType = "cpf", a.cpf.trim().length != 0 && (a.accountNo = a.cpf))
            }
            je(d, () => {
                d.value && (u.value = "")
            });

            function P() {
                d.value = !0
            }
            const ie = ({
                selectedOptions: W
            }) => {
                d.value = !1, W[0] && (r.value = W[0].bankName, a.bankId = W[0].bankID, ee())
            };

            function C(W) {
                if (W = W.replace(/[^\d]+/g, ""), W == "" || W.length != 11 || W == "00000000000" || W == "11111111111" || W == "22222222222" || W == "33333333333" || W == "44444444444" || W == "55555555555" || W == "66666666666" || W == "77777777777" || W == "88888888888" || W == "99999999999") return !1;
                let Y = 0;
                for (let B = 0; B < 9; B++) Y += parseInt(W.charAt(B)) * (10 - B);
                let M = 11 - Y % 11;
                if ((M == 10 || M == 11) && (M = 0), M != parseInt(W.charAt(9))) return !1;
                Y = 0;
                for (let B = 0; B < 10; B++) Y += parseInt(W.charAt(B)) * (11 - B);
                return M = 11 - Y % 11, (M == 10 || M == 11) && (M = 0), M == parseInt(W.charAt(10))
            }
            _e(async () => {
                await D(), await H()
            });
            const x = xe({
                content: () => p(He, {
                    type: a.type,
                    "onUpdate:type": W => a.type = W,
                    code: a.smsCode,
                    "onUpdate:code": W => a.smsCode = W,
                    onConfirm: q,
                    codeType: $e.addPIX
                }, null),
                beforeClose: () => {
                    a.smsCode = ""
                }
            });
            return (W, Y) => {
                const M = V("NavBar"),
                    B = V("svg-icon"),
                    z = V("ArSelect"),
                    G = V("van-picker"),
                    ne = V("van-popup");
                return l(), c("div", $d, [p(M, {
                    title: W.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: h
                }, null, 8, ["title"]), e("div", Cd, [e("h1", null, [p(B, {
                    name: "pix"
                }), L(t(W.$t("pixInfo")), 1)]), e("div", Td, [e("div", Nd, [e("div", Sd, t(W.$t("payeeName")), 1), le(e("input", {
                    readonly: S.value,
                    placeholder: W.$t("phEnterPayeeName"),
                    "onUpdate:modelValue": Y[0] || (Y[0] = pe => a.name = pe)
                }, null, 8, Id), [
                    [ye, a.name]
                ])]), e("div", Ad, [Wd, le(e("input", {
                    readonly: S.value,
                    placeholder: W.$t("enterCpf"),
                    "onUpdate:modelValue": Y[1] || (Y[1] = pe => a.cpf = pe),
                    maxlength: "11",
                    oninput: "value=value.replace(/\\D/g,'')",
                    onPaste: A,
                    id: "cpf"
                }, null, 40, Bd), [
                    [ye, a.cpf]
                ])]), e("div", Ud, [e("div", Dd, t(W.$t("pixType")), 1), e("div", Pd, [p(z, {
                    onClickSelect: P,
                    selectName: r.value
                }, null, 8, ["selectName"])])]), e("div", Rd, [e("div", Vd, t(W.$t("pixAccount")), 1), e("div", Od, [r.value.toUpperCase().indexOf("PHONE") != -1 ? (l(), c("div", Md, "+" + t(_.value), 1)) : b("v-if", !0), b("phone只能输入数字"), r.value.toUpperCase().indexOf("PHONE") != -1 || r.value.toUpperCase().indexOf("CPF") != -1 ? le((l(), c("input", {
                    key: 1,
                    placeholder: W.$t("enterPixAccount"),
                    "onUpdate:modelValue": Y[2] || (Y[2] = pe => a.accountNo = pe),
                    oninput: "value=value.replace(/\\D/g,'')",
                    maxlength: "11",
                    onPaste: A,
                    id: "accountNo"
                }, null, 40, Ld)), [
                    [ye, a.accountNo, void 0, {
                        trim: !0
                    }]
                ]) : le((l(), c("input", {
                    key: 2,
                    placeholder: W.$t("enterPixAccount"),
                    "onUpdate:modelValue": Y[3] || (Y[3] = pe => a.accountNo = pe),
                    oninput: "value=value.replace(/\\s+/g,'')",
                    maxlength: "40"
                }, null, 8, qd)), [
                    [ye, a.accountNo, void 0, {
                        trim: !0
                    }]
                ])])])])]), e("div", jd, [e("button", {
                    class: oe({
                        active: I.value
                    }),
                    onClick: N
                }, t(W.$t("save")), 3), e("div", {
                    onClick: y
                }, [p(B, {
                    name: "iconservr-r"
                }), L(t(W.$t("withdrawDialogDesc5")), 1)])]), p(ne, {
                    show: d.value,
                    "onUpdate:show": Y[6] || (Y[6] = pe => d.value = pe),
                    round: "",
                    position: "bottom"
                }, {
                    default: Z(() => [e("div", Fd, [p(sn, {
                        placeholder: W.$t("searchPixType"),
                        value: u.value,
                        "onUpdate:value": Y[4] || (Y[4] = pe => u.value = pe),
                        isShowClose: !0
                    }, null, 8, ["placeholder", "value"])]), p(G, {
                        "columns-field-names": {
                            text: "bankName",
                            value: "bankID",
                            children: "children"
                        },
                        columns: $(U),
                        onCancel: Y[5] || (Y[5] = pe => d.value = !1),
                        onConfirm: ie
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const Ed = ae(zd, [
        ["__scopeId", "data-v-9694f22e"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddPIX/index.vue"]
    ]),
    k_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ed
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    xd = {
        class: "addtype4_C"
    },
    Hd = {
        class: "addtype4_C-header"
    },
    Kd = {
        class: "addtype4_C-title"
    },
    Zd = {
        class: "selectB"
    },
    Gd = {
        class: "addtype4_C-title"
    },
    Qd = {
        class: "successTip"
    },
    Yd = te({
        __name: "index",
        setup(f) {
            const {
                t: n
            } = me(), o = ve(), {
                isOpenWithdraw: m
            } = Ee(), i = o.currentRoute.value.query.Type4name, r = g(!1), d = he({
                withdrawId: 22,
                mobileNo: "",
                bankId: "",
                smsCode: "",
                beneficiaryName: "",
                type: "",
                codeType: $e.addEWallet
            }), s = g({
                bankName: "",
                bankID: 0,
                reserved: ""
            });
            g(!1);
            const h = () => {
                    o.replace({
                        name: "Withdraw-RsnPay",
                        query: {
                            type: "Add",
                            Type4name: i
                        }
                    })
                },
                w = j(() => d.mobileNo);
            let a = g([]);
            async function _() {
                var A;
                const y = await X(Ge({
                    withdrawid: 22
                }));
                y && (a.value = y.data.banklist, ((A = y == null ? void 0 : y.data) == null ? void 0 : A.banklist.length) > 0 && (s.value = y.data.banklist[0], d.bankId = y.data.banklist[0].bankID))
            }
            _e(async () => {
                await _()
            });
            const u = async () => {
                    await X(dt(d)) && (Fe(n("addedSuccessfully")), v.close(), o.replace({
                        name: "Withdraw",
                        query: {
                            bid: 0,
                            type: 22
                        }
                    }), o.replace({
                        name: "Withdraw-RsnPay",
                        query: {
                            type: "Add",
                            Type4name: i
                        }
                    }))
                },
                v = xe({
                    content: () => p(He, {
                        type: d.type,
                        "onUpdate:type": y => d.type = y,
                        code: d.smsCode,
                        "onUpdate:code": y => d.smsCode = y,
                        onConfirm: u,
                        codeType: $e.addEWallet
                    }, null),
                    beforeClose: () => {
                        d.smsCode = ""
                    }
                }),
                I = async () => {
                    if (m.value) return v.open();
                    await u()
                };
            return (y, A) => {
                const T = V("NavBar"),
                    N = V("van-field"),
                    q = V("van-toast");
                return l(), c(Q, null, [e("div", xd, [p(T, {
                    title: $(i) + $(n)("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: h
                }, null, 8, ["title"]), e("div", Hd, t($(i)), 1), e("div", Kd, t(y.$t("bankname")), 1), e("div", Zd, t(s.value.bankName), 1), b(` <van-field
			class="addtype4-input"
			v-model="activeBink.bankName"
			:readonly="true"
			disabled
			:placeholder="$t('tipSelectPls')"
		/> `), e("div", Gd, t(y.$t("walletAddress")), 1), p(N, {
                    class: "addtype4-input",
                    modelValue: d.mobileNo,
                    "onUpdate:modelValue": A[0] || (A[0] = S => d.mobileNo = S),
                    modelModifiers: {
                        trim: !0
                    },
                    placeholder: y.$t("phEnter") + y.$t("walletAddress")
                }, null, 8, ["modelValue", "placeholder"]), e("div", {
                    class: oe(["sumbitBtn", {
                        disable: !w.value
                    }]),
                    onClick: I
                }, t(y.$t("save")), 3), p(q, {
                    show: r.value,
                    "onUpdate:show": A[1] || (A[1] = S => r.value = S)
                }, {
                    message: Z(() => [e("div", Qd, [e("div", null, t(y.$t("addedSuccessfully")), 1)])]),
                    _: 1
                }, 8, ["show"])]), b(` <van-popup v-model:show="showPicker" round position="bottom">
		<van-picker
			:columns="originalBankList"
			:columns-field-names="customFieldName"
			@cancel="showPicker = false"
			@confirm="onConfirm"
		/>
	</van-popup> `)], 2112)
            }
        }
    });
const Xd = ae(Yd, [
        ["__scopeId", "data-v-81838f32"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddRsnPay/index.vue"]
    ]),
    $_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Xd
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Jd = {
        class: "addtype4_C"
    },
    ec = {
        class: "addtype4_C-header"
    },
    tc = {
        class: "addtype4_C-title"
    },
    ac = {
        class: "addtype4_C-title"
    },
    nc = {
        class: "selectB"
    },
    sc = {
        class: "addtype4_C-title"
    },
    oc = {
        class: "addtype4_C-title"
    },
    ic = {
        class: "successTip"
    },
    lc = te({
        __name: "index",
        setup(f) {
            const {
                iseditor: n,
                onLoad: o,
                makeTxt: m
            } = De(), {
                t: i
            } = me(), r = ve(), {
                isOpenWithdraw: d
            } = Ee(), s = r.currentRoute.value.query.Type4name, h = Number(r.currentRoute.value.query.withdrawType), w = g(!1), a = he({
                withdrawId: h,
                mobileNo: "",
                bankId: "",
                smsCode: "",
                beneficiaryName: "",
                type: "",
                codeType: $e.addEWallet
            }), _ = g({
                bankName: "",
                bankID: 0,
                reserved: ""
            }), u = g(!1), U = () => {
                r.replace({
                    name: "Withdraw-Type4",
                    query: {
                        type: "Add",
                        Type4name: s,
                        withdrawType: h
                    }
                })
            }, v = {
                text: "bankName",
                value: "bankID"
            }, I = j(() => a.mobileNo && a.bankId && a.beneficiaryName), y = {}.VITE_ADDTYPE4_ONLY_NUM === "1", A = j(() => [23, 24].includes(h) || y ? "digit" : "text");

            function T(x) {
                const W = x.target;
                if (![23, 24].includes(h)) W.value = W.value;
                else {
                    const Y = /[^0-9]/g;
                    W.value = W.value.replace(Y, "")
                }
            }
            let N = g([]);
            async function q() {
                const x = await X(Ge({
                    withdrawid: h
                }));
                x && (N.value = x.data.banklist, [23, 24].includes(h) && (_.value = x.data.banklist[0], a.bankId = x.data.banklist[0].bankID))
            }
            _e(async () => {
                await q()
            });
            const S = async () => {
                    console.log("confirm", a, A), await X(dt({ ...a
                    })) && (Fe(i("addedSuccessfully")), H.close(), r.replace({
                        name: "Withdraw-Type4",
                        query: {
                            type: "Add",
                            Type4name: s,
                            withdrawType: h
                        }
                    }))
                },
                H = xe({
                    content: () => p(He, {
                        type: a.type,
                        "onUpdate:type": x => a.type = x,
                        code: a.smsCode,
                        "onUpdate:code": x => a.smsCode = x,
                        onConfirm: S,
                        codeType: $e.addEWallet
                    }, null),
                    beforeClose: () => {
                        a.smsCode = ""
                    }
                }),
                ee = x => {
                    let W = { ...x.selectedOptions[0]
                    };
                    _.value = W, a.bankId = W.bankID, u.value = !1
                };

            function P(x) {
                return /^[A-Za-z\d]{8,15}$/.test(x) ? !0 : (E({
                    message: i("account") + i("formatErr"),
                    wordBreak: "break-word"
                }), !1)
            }

            function ie(x, W) {
                return /^[0-9]{8,15}$/.test(x) ? `${x}`.charAt(0) !== "0" ? (E({
                    message: i("charAtone"),
                    wordBreak: "break-word"
                }), !1) : !0 : (E({
                    message: W,
                    wordBreak: "break-word"
                }), !1)
            }
            const C = () => {
                    const x = y || [23, 24].includes(h);
                    if (!(a.mobileNo.toString().trim().length > 0 && !(x ? ie(a.mobileNo, i("account") + i("formatErr")) : P(a.mobileNo)))) return !0
                },
                J = async () => {
                    if (C() === !0) {
                        if (d.value) return H.open();
                        await S()
                    }
                };
            return o(a, "beneficiaryName"), (x, W) => {
                const Y = V("NavBar"),
                    M = V("van-field"),
                    B = V("van-toast"),
                    z = V("van-picker"),
                    G = V("van-popup");
                return l(), c(Q, null, [e("div", Jd, [p(Y, {
                    title: $(s) + " " + $(i)("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: U
                }, null, 8, ["title"]), e("div", ec, t($(s)), 1), $(h) == 4 ? (l(), c(Q, {
                    key: 0
                }, [e("div", tc, t(x.$t("selectType")), 1), p(M, {
                    class: "addtype4-input",
                    modelValue: _.value.bankName,
                    "onUpdate:modelValue": W[0] || (W[0] = ne => _.value.bankName = ne),
                    readonly: !0,
                    "right-icon": "arrow-down",
                    placeholder: x.$t("tipSelectPls"),
                    onClick: W[1] || (W[1] = ne => u.value = !0)
                }, null, 8, ["modelValue", "placeholder"])], 64)) : (l(), c(Q, {
                    key: 1
                }, [e("div", ac, t(x.$t("bankname")), 1), e("div", nc, t(_.value.bankName), 1)], 64)), e("div", sc, t(x.$t("name")), 1), p(M, {
                    class: "addtype4-input",
                    modelValue: a.beneficiaryName,
                    "onUpdate:modelValue": W[2] || (W[2] = ne => a.beneficiaryName = ne),
                    maxlength: 50,
                    placeholder: x.$t("phEnter") + x.$t("name"),
                    onInput: W[3] || (W[3] = ne => $(m)(a, "beneficiaryName")),
                    readonly: $(n)
                }, null, 8, ["modelValue", "placeholder", "readonly"]), e("div", oc, t(x.$t("account")), 1), p(M, {
                    class: "addtype4-input",
                    modelValue: a.mobileNo,
                    "onUpdate:modelValue": W[4] || (W[4] = ne => a.mobileNo = ne),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 15,
                    type: A.value,
                    placeholder: x.$t("phEnter") + x.$t("account"),
                    onInput: T
                }, null, 8, ["modelValue", "type", "placeholder"]), e("div", {
                    class: oe(["sumbitBtn", {
                        disable: !I.value
                    }]),
                    onClick: J
                }, t(x.$t("save")), 3), p(B, {
                    show: w.value,
                    "onUpdate:show": W[5] || (W[5] = ne => w.value = ne)
                }, {
                    message: Z(() => [e("div", ic, [e("div", null, t(x.$t("addedSuccessfully")), 1)])]),
                    _: 1
                }, 8, ["show"])]), p(G, {
                    show: u.value,
                    "onUpdate:show": W[7] || (W[7] = ne => u.value = ne),
                    round: "",
                    position: "bottom"
                }, {
                    default: Z(() => [p(z, {
                        columns: $(N),
                        "columns-field-names": v,
                        onCancel: W[6] || (W[6] = ne => u.value = !1),
                        onConfirm: ee
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])], 64)
            }
        }
    });
const rc = ae(lc, [
        ["__scopeId", "data-v-497422b6"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddType4/index.vue"]
    ]),
    C_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: rc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    dc = {
        class: "addUSDT__container"
    },
    cc = {
        class: "addUSDT__container-content"
    },
    uc = {
        class: "addUSDT__container-content-top"
    },
    vc = ["src"],
    pc = {
        class: "addUSDT__container-content-item"
    },
    _c = {
        class: "label"
    },
    mc = {
        class: "ar-searchbar"
    },
    hc = {
        class: "addUSDT__container-content-item"
    },
    wc = {
        class: "label"
    },
    fc = {
        class: "input"
    },
    yc = ["placeholder", "maxlength"],
    gc = {
        class: "addUSDT__container-content-item"
    },
    bc = {
        class: "label"
    },
    kc = ["placeholder"],
    $c = {
        class: "addUSDT__container-content-btn"
    },
    Cc = te({
        __name: "index",
        setup(f) {
            const {
                t: n
            } = me(), {
                isOpenWithdraw: o
            } = Ee(), {
                setLoading: m
            } = Be(), i = ve(), r = i.currentRoute.value.query.fromV || "Withdraw-USDT";

            function d() {
                i.replace({
                    name: r,
                    query: {
                        type: "Add"
                    }
                })
            }
            const s = g(!1);
            let h = he([]);
            async function w() {
                const D = await X(Ge({
                    withdrawid: 3
                }));
                D && (h = D.data.banklist, a.value = h.length > 0 ? h[0].bankName : "", v.bankid = h.length > 0 ? h[0].bankID : 0)
            }
            const a = g(""),
                _ = ({
                    selectedOptions: D
                }) => {
                    s.value = !1, a.value = D[0].bankName, v.bankid = D[0].bankID
                };

            function u() {
                s.value = !0
            }
            const U = j(() => a.value.toUpperCase().indexOf("TRC") != -1 ? 36 : a.value.toUpperCase().indexOf("ERC") != -1 ? 46 : 100),
                v = he({
                    withdrawid: 3,
                    bankid: 0,
                    usdtaddress: "",
                    smsCode: "",
                    usdtRemarkName: "",
                    type: "",
                    codeType: $e.addUSDT
                }),
                I = D => {
                    const H = D.target;
                    v.usdtaddress = H.value.replace(/[^\w\/]/ig, "")
                },
                y = j(() => !(v.usdtRemarkName.trim().length == 0 || v.bankid == 0 || v.usdtaddress.trim().length == 0)),
                A = () => {
                    if (y.value) return v.bankid == 0 ? E({
                        message: n("onConfirmMsg1"),
                        wordBreak: "break-word"
                    }) : v.usdtaddress.toString().trim().length == 0 ? E({
                        message: n("onConfirmMsg2"),
                        wordBreak: "break-word"
                    }) : v.usdtaddress.trim().length < 30 ? E({
                        message: n("onConfirmMsg4"),
                        wordBreak: "break-word"
                    }) : a.value.toUpperCase().indexOf("TRC") != -1 && (v.usdtaddress.trim().slice(0, 1) != "T" || v.usdtaddress.trim().length > 36) ? E({
                        message: n("onConfirmMsg5"),
                        wordBreak: "break-word"
                    }) : a.value.toUpperCase().indexOf("ERC") != -1 && (v.usdtaddress.trim().slice(0, 2) != "0x" || v.usdtaddress.trim().length > 46) ? E({
                        message: n("onConfirmMsg5"),
                        wordBreak: "break-word"
                    }) : v.usdtRemarkName.toString().trim().length == 0 ? E({
                        message: n("onConfirmMsg3"),
                        wordBreak: "break-word"
                    }) : !0
                };
            async function T() {
                if (A() !== !0) return;
                m(!0), await X(ja(v)) && (Fe(n("addedSuccessfully")), q.close(), await i.replace({
                    name: r,
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), m(!1)
            }
            _e(async () => {
                await w()
            });
            const q = xe({
                content: () => p(He, {
                    type: v.type,
                    "onUpdate:type": D => v.type = D,
                    code: v.smsCode,
                    "onUpdate:code": D => v.smsCode = D,
                    onConfirm: T,
                    codeType: v.codeType
                }, null),
                beforeClose: () => {
                    v.smsCode = ""
                }
            });
            async function S() {
                if (v.smsCode = "", A() === !0) {
                    if (o.value) return q.open();
                    await T()
                }
            }
            return (D, H) => {
                const ee = V("NavBar"),
                    P = V("svg-icon"),
                    ie = V("ArSelect"),
                    C = V("van-picker"),
                    J = V("van-popup");
                return l(), c("div", dc, [p(ee, {
                    title: D.$t("titleAddUSDTAddr"),
                    "left-arrow": "",
                    onClickLeft: d
                }, null, 8, ["title"]), e("div", cc, [e("div", uc, [e("img", {
                    src: $(be)("wallet", "hint")
                }, null, 8, vc), e("span", null, t(D.$t("tipBindUrOwnUSDEAddrForFundSafety")), 1)]), e("div", pc, [e("div", _c, [p(P, {
                    name: "usdt1",
                    class: "icon"
                }), L(" " + t(D.$t("selectMainNetwork")), 1)]), e("div", mc, [p(ie, {
                    onClickSelect: u,
                    selectName: a.value
                }, null, 8, ["selectName"])])]), e("div", hc, [e("div", wc, [p(P, {
                    name: "usdt2",
                    class: "icon"
                }), L(" " + t(D.$t("usedAddr")), 1)]), e("div", fc, [le(e("input", {
                    placeholder: D.$t("phEnterUSDTAddr"),
                    maxlength: U.value,
                    "onUpdate:modelValue": H[0] || (H[0] = x => v.usdtaddress = x),
                    onInput: I
                }, null, 40, yc), [
                    [ye, v.usdtaddress]
                ])])]), e("div", gc, [e("div", bc, [p(P, {
                    name: "usdt3",
                    class: "icon"
                }), L(" " + t(D.$t("addressAlias")), 1)]), le(e("input", {
                    placeholder: D.$t("phEnterUSDTRemarks"),
                    maxlength: "20",
                    "onUpdate:modelValue": H[1] || (H[1] = x => v.usdtRemarkName = x)
                }, null, 8, kc), [
                    [ye, v.usdtRemarkName]
                ])]), e("div", $c, [e("button", {
                    class: oe({
                        active: y.value
                    }),
                    onClick: S
                }, t(D.$t("save")), 3)])]), p(J, {
                    show: s.value,
                    "onUpdate:show": H[3] || (H[3] = x => s.value = x),
                    round: "",
                    position: "bottom"
                }, {
                    default: Z(() => [p(C, {
                        "columns-field-names": {
                            text: "bankName",
                            value: "bankID",
                            children: "children"
                        },
                        columns: $(h),
                        onCancel: H[2] || (H[2] = x => s.value = !1),
                        onConfirm: _
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const Tc = ae(Cc, [
        ["__scopeId", "data-v-24736190"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddUSDT/index.vue"]
    ]),
    T_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Tc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    bt = document.createElement("canvas");
bt.getContext("2d");
bt.width = 1920;
bt.height = 1080;
const ea = f => (Se("data-v-8ced09ab"), f = f(), Ie(), f),
    Nc = {
        class: "addupi_C"
    },
    Sc = {
        class: "addupi_C-header wallet_18"
    },
    Ic = ea(() => e("div", {
        class: "addupi_C-title"
    }, "UPI Name", -1)),
    Ac = {
        class: "addupi_C-title"
    },
    Wc = {
        class: "addupi_C_number"
    },
    Bc = {
        class: "tip"
    },
    Uc = ea(() => e("div", {
        class: "addupi_C-title"
    }, "UPI ID", -1)),
    Dc = {
        class: "addupi_C-title"
    },
    Pc = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                o = Ae(),
                {
                    isOpenWithdraw: m
                } = Ee(),
                i = Ue(),
                r = g("91"),
                d = g(""),
                {
                    t: s
                } = me(),
                h = g("");
            g([]);
            const w = g(),
                {
                    iseditor: a,
                    onLoad: _,
                    makeTxt: u
                } = De(),
                U = () => {
                    n.replace({
                        name: "Withdraw-Upi",
                        query: {
                            type: "Add",
                            bid: o.query.bid || ""
                        }
                    })
                },
                v = he({
                    beneficiaryName: "",
                    accountNo: "",
                    smsCode: "",
                    type: "",
                    bankCode: "",
                    categoryId: 2,
                    mobileNo: "",
                    codeType: $e.addNewUPI_N,
                    confirmAccountNo: ""
                }),
                I = () => {
                    v.smsCode = ""
                },
                y = C => (C.preventDefault(), !1),
                A = xe({
                    content: () => p(He, {
                        type: v.type,
                        "onUpdate:type": C => v.type = C,
                        code: v.smsCode,
                        "onUpdate:code": C => v.smsCode = C,
                        onConfirm: P,
                        codeType: v.codeType
                    }, null),
                    beforeClose: I
                });

            function T(C) {
                const J = C.target,
                    x = /[^0-9]/g;
                J.value = J.value.replace(x, "")
            }
            const N = C => {
                v.accountNo = C.target.value.replace(/[\u4e00-\u9fa5]/g, "")
            };

            function q(C) {
                var Y;
                const J = sessionStorage.getItem("areaPhoneLenList");
                let W = (Y = JSON.parse(J).find(M => C.indexOf(M.area.replace("+", "")) == 0)) == null ? void 0 : Y.area.replace("+", "");
                W && (r.value = W, d.value = C.substring(W.length))
            }
            const S = j(() => v.beneficiaryName && v.accountNo && d && r),
                D = g(!1),
                H = async () => {
                    const C = await X(Et());
                    h.value = (C == null ? void 0 : C.data) || "", h.value != "" && q(h.value)
                },
                ee = async () => {
                    if (!i.getNeedKycValid) return !1;
                    const C = await X(za({
                        categoryId: 2,
                        accountNo: v.accountNo
                    }));
                    return C ? (C.data && E({
                        message: s("code254"),
                        wordBreak: "break-word"
                    }), C.data) : !1
                },
                P = async () => {
                    const {
                        confirmAccountNo: C,
                        ...J
                    } = v;
                    if (D.value) return;
                    D.value = !0;
                    const x = await X(Fa(J));
                    D.value = !1, x && (Fe(s("addedSuccessfully")), A.close(), await n.replace({
                        name: "Withdraw-Upi",
                        query: {
                            bid: o.query.bid || ""
                        }
                    }))
                };
            _(v, "beneficiaryName");
            const ie = async () => {
                const C = /^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*$/;
                if (!v.mobileNo) return E(s("pphone"));
                if (!st(r.value, `${v.mobileNo}`.trim().length)) return E({
                    message: s("wrongTel"),
                    wordBreak: "break-word"
                });
                if (!C.test(v.accountNo)) return E(s("UPIID"));
                if (!C.test(v.confirmAccountNo)) return E(s("confirmAccountNo"));
                if (v.accountNo !== v.confirmAccountNo) return E(s("UPIIDNotSame"));
                if (!await ee()) {
                    if (m.value) return A.open();
                    P()
                }
            };
            return Mt(w, () => {
                w.value.close()
            }), H(), (C, J) => {
                const x = V("NavBar"),
                    W = V("svg-icon"),
                    Y = V("van-field"),
                    M = V("van-icon");
                return l(), c("div", Nc, [p(x, {
                    title: C.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: U
                }, null, 8, ["title"]), e("div", Sc, [p(W, {
                    name: "upi"
                }), L(t(C.$t("UPIInformation")), 1)]), Ic, p(Y, {
                    class: "upi-input",
                    modelValue: v.beneficiaryName,
                    "onUpdate:modelValue": J[0] || (J[0] = B => v.beneficiaryName = B),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    placeholder: C.$t("phEnterUPIName"),
                    readonly: $(a),
                    onInput: J[1] || (J[1] = B => $(u)(v, "beneficiaryName")),
                    rules: [{
                        required: !0,
                        message: C.$t("phEnterUPIName")
                    }]
                }, null, 8, ["modelValue", "placeholder", "readonly", "rules"]), e("div", Ac, t(C.$t("phoneN")), 1), e("div", Wc, [p(Y, {
                    class: "upi-input number",
                    modelValue: v.mobileNo,
                    "onUpdate:modelValue": J[2] || (J[2] = B => v.mobileNo = B),
                    modelModifiers: {
                        number: !0,
                        trim: !0
                    },
                    type: "text",
                    onInput: T,
                    maxlength: $(xt)(r.value),
                    placeholder: C.$t("plsEnterTel")
                }, null, 8, ["modelValue", "maxlength", "placeholder"])]), e("div", Bc, [p(M, {
                    name: "warning-o",
                    size: "14"
                }), L(t(C.$t("upiTip1")), 1)]), Uc, p(Y, {
                    class: "upi-input",
                    modelValue: v.accountNo,
                    "onUpdate:modelValue": J[3] || (J[3] = B => v.accountNo = B),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    onInput: N,
                    placeholder: C.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"]), e("div", Dc, t(C.$t("confirm")) + " UPI ID", 1), p(Y, {
                    onPaste: y,
                    class: "upi-input",
                    modelValue: v.confirmAccountNo,
                    "onUpdate:modelValue": J[4] || (J[4] = B => v.confirmAccountNo = B),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    placeholder: C.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"]), e("div", {
                    class: oe(["bind-bank-sumbit", {
                        disable: !S.value
                    }]),
                    onClick: ie
                }, t(C.$t("save")), 3)])
            }
        }
    });
const Rc = ae(Pc, [
        ["__scopeId", "data-v-8ced09ab"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddUpi/index.vue"]
    ]),
    N_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Rc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Vc = {
        class: "addKBZ"
    },
    Oc = {
        class: "addKBZ-top"
    },
    Mc = ["src"],
    Lc = {
        class: "addKBZ-item"
    },
    qc = {
        class: "label"
    },
    jc = {
        class: "selectB"
    },
    Fc = {
        class: "addKBZ-item"
    },
    zc = {
        class: "label"
    },
    Ec = ["placeholder", "readonly"],
    xc = {
        class: "addKBZ-item"
    },
    Hc = {
        class: "label"
    },
    Kc = ["placeholder"],
    Zc = te({
        __name: "index",
        setup(f) {
            const {
                iseditor: n,
                onInput: o,
                checkAccoutNo: m,
                onLoad: i,
                makeTxt: r
            } = De(), {
                t: d
            } = me(), s = ve(), {
                setLoading: h
            } = Be(), {
                isOpenWithdraw: w
            } = Ee();
            let a = he([]);
            const _ = g(""),
                u = he({
                    smsCode: "",
                    withdrawId: 6,
                    bankId: 0,
                    mobileNo: "",
                    beneficiaryName: "",
                    type: "",
                    codeType: $e.addWave
                }),
                U = j(() => !(u.mobileNo.trim().length == 0 || u.bankId == 0 || u.beneficiaryName.trim().length == 0)),
                v = () => u.bankId == 0 ? E({
                    message: d("addCardMsg1"),
                    wordBreak: "break-word"
                }) : u.beneficiaryName.toString().trim().length == 0 ? E({
                    message: d("phEnterName"),
                    wordBreak: "break-word"
                }) : u.mobileNo.toString().trim().length == 0 ? E({
                    message: d("addCardMsg4"),
                    wordBreak: "break-word"
                }) : m(u.mobileNo, d("tel") + d("formatErr")) ? st(localStorage.getItem("numberType"), u.mobileNo.trim().length) ? !0 : E({
                    message: d("wrongTel"),
                    wordBreak: "break-word"
                }) : void 0,
                y = xe({
                    content: () => p(He, {
                        type: u.type,
                        "onUpdate:type": S => u.type = S,
                        code: u.smsCode,
                        "onUpdate:code": S => u.smsCode = S,
                        onConfirm: T,
                        codeType: $e.addWave
                    }, null),
                    beforeClose: () => {
                        u.smsCode = ""
                    }
                });
            async function A() {
                if (!U.value) return !1;
                if (v() === !0) {
                    if (!localStorage.getItem("numberType")) return !1;
                    if (u.smsCode = "", w.value) return y.open();
                    await T()
                }
            }
            async function T() {
                h(!0), await X(dt(u)) && (y.close(), s.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), h(!1)
            }
            async function N() {
                const S = await X(Ge({
                    withdrawid: 6
                }));
                S && (a = S.data.banklist, _.value = a.length > 0 ? a[0].bankName : "", u.bankId = a.length > 0 ? a[0].bankID : 0)
            }
            N();

            function q() {
                s.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    }
                })
            }
            return i(u, "beneficiaryName"), (S, D) => {
                const H = V("NavBar"),
                    ee = V("svg-icon");
                return l(), c("div", Vc, [p(H, {
                    title: S.$t("addWaveType"),
                    "left-arrow": "",
                    onClickLeft: q
                }, null, 8, ["title"]), e("div", Oc, [e("img", {
                    src: $(be)("wallet", "hint")
                }, null, 8, Mc), e("span", null, t(S.$t("WaveTip1")), 1)]), e("div", Lc, [e("div", qc, [p(ee, {
                    name: "bankName"
                }), L(" " + t(S.$t("bankname")), 1)]), e("div", jc, t(_.value), 1)]), e("div", Fc, [e("div", zc, [p(ee, {
                    name: "user"
                }), L(" " + t(S.$t("name")), 1)]), le(e("input", {
                    placeholder: S.$t("phEnterName"),
                    "onUpdate:modelValue": D[0] || (D[0] = P => u.beneficiaryName = P),
                    maxlength: "50",
                    onInput: D[1] || (D[1] = P => $(r)(u, "beneficiaryName")),
                    readonly: $(n)
                }, null, 40, Ec), [
                    [ye, u.beneficiaryName, void 0, {
                        trim: !0
                    }]
                ])]), e("div", xc, [e("div", Hc, [p(ee, {
                    name: "phone"
                }), L(" " + t(S.$t("tel")), 1)]), le(e("input", {
                    placeholder: S.$t("phEnterPayeeTel"),
                    "onUpdate:modelValue": D[2] || (D[2] = P => u.mobileNo = P),
                    maxlength: 12,
                    type: "digit",
                    onInput: D[3] || (D[3] = P => $(o)(u, "mobileNo"))
                }, null, 40, Kc), [
                    [ye, u.mobileNo, void 0, {
                        trim: !0
                    }]
                ])]), e("div", {
                    class: oe(["addKBZ-btn", {
                        active: U.value
                    }]),
                    onClick: A
                }, t(S.$t("save")), 3)])
            }
        }
    });
const Gc = ae(Zc, [
        ["__scopeId", "data-v-8c64dafa"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/AddWave/index.vue"]
    ]),
    S_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Gc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ta = f => (Se("data-v-9ed9b8ef"), f = f(), Ie(), f),
    Qc = {
        class: "bankCard__container"
    },
    Yc = {
        key: 0,
        class: "bankCard__container-content"
    },
    Xc = {
        class: "bankCard__container-content__card"
    },
    Jc = ta(() => e("div", {
        class: "bankCard__container-content__card-top"
    }, null, -1)),
    eu = {
        class: "bankCard__container-content__card-mid"
    },
    tu = {
        class: "line"
    },
    au = {
        class: "left"
    },
    nu = {
        class: "right"
    },
    su = {
        class: "line"
    },
    ou = {
        class: "left"
    },
    iu = {
        class: "right"
    },
    lu = {
        class: "line"
    },
    ru = {
        class: "left"
    },
    du = {
        class: "right"
    },
    cu = {
        class: "line"
    },
    uu = ta(() => e("div", {
        class: "left"
    }, "IFSCode", -1)),
    vu = {
        class: "right"
    },
    pu = {
        key: 1,
        class: "bankCard__container-default"
    },
    _u = te({
        __name: "index",
        setup(f) {
            const {
                setLoading: n
            } = Be(), o = ve(), m = Je(), i = j(() => m.getWithdrawal), r = g(!1), d = j(() => m.getWithdrawal.bid.toString()), s = g([]);

            function h() {
                o.replace({
                    name: "Withdraw",
                    query: {
                        bid: d.value
                    }
                })
            }
            const w = he({
                bid: m.getWithdrawal.bid,
                withdrawid: m.getWithdrawal.type
            });

            function a(v) {
                o.replace({
                    name: "Withdraw",
                    query: {
                        bid: v.bid
                    }
                })
            }
            async function _() {
                r.value = !1, n(!0), await X(Ea(w)) && (w.bid == i.value.bid && (i.value.bid = 0), m.setWithdrawal({ ...i.value
                }), await U()), n(!1)
            }
            const u = he({
                withdrawid: m.getWithdrawal.type
            });
            async function U() {
                n(!0);
                const v = await X(Ze(u));
                v && (s.value = v.data.withdrawalslist, v.data.withdrawalslist.length > 0 && m.getWithdrawal.bid == 0 || v.data.withdrawalslist.length == 1 ? i.value.bid = v.data.withdrawalslist[0].bid : v.data.withdrawalslist.length == 0 && (i.value.bid = 0), m.setWithdrawal({ ...i.value
                }), m.setWithdrawalslist(v.data.withdrawalslist)), n(!1)
            }
            return _e(async () => {
                console.log("type", o.currentRoute.value.query), o.currentRoute.value.query.type == "Add" ? await U() : s.value = m.getWithdrawalslist
            }), (v, I) => {
                const y = V("NavBar"),
                    A = V("van-radio"),
                    T = V("van-radio-group"),
                    N = ze("lazy");
                return l(), c("div", Qc, [p(y, {
                    title: v.$t("bankCard"),
                    "left-arrow": "",
                    onClickLeft: h
                }, null, 8, ["title"]), s.value.length > 0 ? (l(), c("div", Yc, [(l(!0), c(Q, null, ke(s.value, q => (l(), c("div", {
                    class: "bankCard__container-content__item",
                    key: q.bid
                }, [p(T, {
                    modelValue: d.value,
                    "onUpdate:modelValue": I[0] || (I[0] = S => d.value = S)
                }, {
                    default: Z(() => [e("div", Xc, [Jc, e("div", eu, [e("div", tu, [e("div", au, t(v.$t("bankname")), 1), e("div", nu, t(q.bankName), 1)]), b(` <div class="line" v-if="item.beneficiaryName">
								<div class="left">{{ $t('payeename') }}</div>
								<div class="right">{{ item.beneficiaryName }}</div>
							</div> `), e("div", su, [e("div", ou, t(v.$t("bankcardNo")), 1), e("div", iu, t(q.accountNo), 1)]), e("div", lu, [e("div", ru, t(v.$t("tel")), 1), e("div", du, t(q.mobileNo), 1)]), e("div", cu, [uu, e("div", vu, t(q.ifsCode), 1)])]), e("div", null, [p(A, {
                        name: `${q.bid.toString()}`,
                        "icon-size": "18px",
                        onClick: S => a(q)
                    }, {
                        default: Z(() => [L(t(v.$t("select")), 1)]),
                        _: 2
                    }, 1032, ["name", "onClick"])])])]),
                    _: 2
                }, 1032, ["modelValue"])]))), 128))])) : (l(), c("div", pu, [p(et, null, {
                    text: Z(() => [e("span", null, t(v.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                })])), p(ut, {
                    type: 1
                }), p(mt, {
                    show: r.value,
                    "onUpdate:show": I[2] || (I[2] = q => r.value = q),
                    onConfirm: _,
                    "show-cancel-btn": !0,
                    title: v.$t("tipCanNotRetrivedAfterDeleted"),
                    confirmText: v.$t("confirmDelete"),
                    cancelText: v.$t("cancel")
                }, {
                    content: Z(() => [le(e("img", {
                        class: "dialog__content-bottom",
                        onClick: I[1] || (I[1] = q => r.value = !1)
                    }, null, 512), [
                        [N, $(rt)("main", "close")]
                    ])]),
                    _: 1
                }, 8, ["show", "title", "confirmText", "cancelText"])])
            }
        }
    });
const mu = ae(_u, [
        ["__scopeId", "data-v-9ed9b8ef"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/BankCard/index.vue"]
    ]),
    I_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: mu
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    hu = {
        class: "item"
    },
    wu = {
        key: 0,
        class: "line"
    },
    fu = te({
        __name: "progress",
        props: {
            state: {
                type: Number,
                required: !0
            },
            isAppealCompleted: {
                type: Boolean,
                required: !1
            }
        },
        setup(f) {
            const n = f,
                {
                    t: o
                } = me(),
                m = [{
                    title: o("c2cState11"),
                    icon: "1"
                }, {
                    title: o("c2cState13"),
                    icon: "2"
                }, {
                    title: o("c2cTip30"),
                    icon: "3"
                }, {
                    title: o("c2cState4"),
                    icon: "4"
                }],
                i = [{
                    title: o("c2cTip32"),
                    icon: "1"
                }, {
                    title: o("c2cTip33"),
                    icon: "2"
                }, {
                    title: o("c2cState4"),
                    icon: "3"
                }],
                r = [{
                    title: o("c2cTip32"),
                    icon: "1"
                }, {
                    title: o("c2cTip33"),
                    icon: "2"
                }, {
                    title: o("c2cTip9"),
                    icon: "4"
                }],
                d = j(() => [1, 9, 11, 13].includes(n.state) ? m : [3].includes(n.state) ? i : [5].includes(n.state) ? r : n.state == 4 ? n.isAppealCompleted ? i : m : []);

            function s(h) {
                let w = [];
                switch (n.state) {
                    case 1:
                    case 9:
                        w = [!0, !0, !0, !1];
                        break;
                    case 4:
                        w = [!0, !0, !0, !0];
                        break;
                    case 11:
                        w = [!0, !1, !1, !1];
                        break;
                    case 13:
                        w = [!0, !0, !1, !1];
                        break;
                    case 3:
                        w = [!0, !0, !1];
                        break;
                    case 5:
                        w = [!0, !0, !0];
                        break
                }
                return w[h]
            }
            return (h, w) => d.value.length > 0 ? (l(), c("div", {
                key: 0,
                class: oe(["progress", [`state_${h.state}`, {
                    isAppealCompleted: h.isAppealCompleted
                }]])
            }, [(l(!0), c(Q, null, ke(d.value, (a, _) => (l(), c(Q, null, [e("div", hu, [e("span", {
                class: oe(`icon${s(_)?a.icon+"_a":a.icon}`)
            }, null, 2), e("h6", null, t(a.title), 1)]), _ < d.value.length - 1 ? (l(), c("div", wu)) : b("v-if", !0)], 64))), 256))], 2)) : b("v-if", !0)
        }
    });
const aa = ae(fu, [
        ["__scopeId", "data-v-90f50022"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/progress.vue"]
    ]),
    yu = f => (Se("data-v-ced8750d"), f = f(), Ie(), f),
    gu = {
        class: "c2cDetail__CO"
    },
    bu = {
        class: "top"
    },
    ku = {
        class: "container"
    },
    $u = {
        key: 0,
        class: "time"
    },
    Cu = {
        key: 1,
        class: "time2"
    },
    Tu = {
        class: "head"
    },
    Nu = {
        class: "tip2"
    },
    Su = {
        class: "tip2"
    },
    Iu = {
        key: 0
    },
    Au = {
        key: 0,
        class: "operate"
    },
    Wu = {
        class: "order-q"
    },
    Bu = {
        class: "y"
    },
    Uu = {
        class: "order-q"
    },
    Du = {
        class: "b"
    },
    Pu = yu(() => e("div", {
        class: "line"
    }, null, -1)),
    Ru = {
        class: "tip"
    },
    Vu = te({
        __name: "c2cDetailOther",
        props: {
            OrderDetail: {
                type: null,
                required: !0
            },
            orderNo: {
                type: String,
                required: !0
            }
        },
        emits: ["update:OrderDetail", "update:orderNo"],
        setup(f, {
            emit: n
        }) {
            const o = f,
                m = ve(),
                {
                    t: i
                } = me(),
                {
                    OrderDetail: r,
                    orderNo: d
                } = wt(o, n),
                s = {
                    2: {
                        title: i("c2cState11"),
                        tip1: i("c2cWTip1"),
                        tip2: i("c2cWTip6"),
                        tip3: i("c2cTip31")
                    },
                    11: {
                        title: i("c2cState11"),
                        tip1: i("c2cWTip1"),
                        tip2: i("c2cWTip2"),
                        tip3: i("c2cWTip3")
                    },
                    12: {
                        title: i("c2cState11"),
                        tip1: i("c2cWTip1"),
                        tip2: i("c2cWTip2"),
                        tip3: i("c2cWTip3")
                    }
                },
                h = j(() => s[r.value.state]),
                w = () => {
                    m.go(-1)
                },
                a = g("00:00"),
                _ = g(0),
                u = g(null),
                U = j(() => [11, 12].includes(r.value.state));
            je(() => r.value, S => {
                v(S)
            }, {
                immediate: !0
            });

            function v(S) {
                if (!U.value) return !1;
                const D = S.auditEndTime.replace(/-/g, "/"),
                    H = S.serviceTime.replace(/-/g, "/");
                _.value = new Date(H).getTime() - new Date(D).getTime(), clearInterval(u.value), A()
            }
            const I = S => {
                    const D = Math.floor(S / 36e5),
                        H = Math.floor((S - D * 36e5) / 6e4),
                        ee = Math.floor((S - D * 36e5 - H * 6e4) / 1e3);
                    return console.log("hours", D), `${D?D.toString().padStart(2,"0")+":":""}${H.toString().padStart(2,"0")}:${ee.toString().padStart(2,"0")}`
                },
                y = g(5);

            function A() {
                u.value = setInterval(() => {
                    y.value--, _.value += 1e3, a.value = I(_.value), y.value == 0 && (T(r.value.orderNo), y.value = 5)
                }, 1e3)
            }
            const T = async S => {
                const D = await X(Ht({
                    orderNo: S
                }));
                D && (D.data.state == 2 && clearInterval(u.value), r.value = D.data)
            };
            async function N() {
                await X(xa({
                    orderNo: r.value.orderNo
                })) && T(r.value.orderNo)
            }

            function q() {
                m.push({
                    name: "Withdraw-c2cCancelWithdrawal",
                    query: {
                        orderAmount: r.value.orderAmount,
                        sellerAccountNo: r.value.sellerAccountNo,
                        createTime: r.value.createTime,
                        orderNo: r.value.orderNo
                    }
                })
            }
            return ft(() => {
                clearInterval(u.value)
            }), (S, D) => {
                var ee;
                const H = V("NavBar");
                return l(), c("div", gu, [e("div", bu, [p(H, {
                    title: h.value.title,
                    "left-arrow": "",
                    onClickLeft: w,
                    backgroundColor: "transparent"
                }, null, 8, ["title"]), b(" 进度条 "), p(aa, {
                    state: (ee = $(r)) == null ? void 0 : ee.state
                }, null, 8, ["state"]), e("div", ku, [U.value ? (l(), c("div", $u, [e("p", null, t(h.value.title), 1), e("div", null, [e("span", null, t(a.value), 1)])])) : b("v-if", !0), U.value ? b("v-if", !0) : (l(), c("div", Cu, t(S.$t("c2cState2")), 1))]), e("div", Tu, [e("div", Nu, t(h.value.tip2), 1), e("div", Su, [L(t(h.value.tip3), 1), U.value ? (l(), c("span", Iu, t($(r).matchTimeMinutes || 5) + t(S.$t("minute")), 1)) : b("v-if", !0)])]), U.value ? b("v-if", !0) : (l(), c("div", Au, [e("div", {
                    class: "CancelW",
                    onClick: q
                }, t(S.$t("concelOrder")), 1), e("div", {
                    class: "uAmount",
                    onClick: N
                }, t(S.$t("continueM")), 1)]))]), e("div", {
                    class: oe(["order", ["bgc" + h.value.background]])
                }, [e("div", Wu, [e("span", null, t(S.$t("withdrawalA")), 1), e("span", Bu, t($(ce)($(r).orderAmount)), 1)]), e("div", Uu, [e("span", null, "UPI " + t(S.$t("account")), 1), e("span", Du, t($(r).sellerAccountNo), 1)]), e("div", {
                    class: "order-id",
                    onClick: D[0] || (D[0] = P => $(Ke)($(r).orderNo))
                }, [e("span", null, t($(Kt)($(r).createTime, "yyyy-MM-dd")), 1), L(t($(r).orderNo), 1)]), Pu, e("div", Ru, t(S.$t("c2cWTip4")), 1)], 2)])
            }
        }
    });
const Ou = ae(Vu, [
        ["__scopeId", "data-v-ced8750d"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/components/Wallet/Withdraw/c2cDetailOther.vue"]
    ]),
    kt = f => (Se("data-v-0f202033"), f = f(), Ie(), f),
    Mu = {
        key: 0,
        class: "c2cDetail__C"
    },
    Lu = {
        class: "title"
    },
    qu = {
        key: 0
    },
    ju = {
        class: "tip1"
    },
    Fu = {
        key: 0,
        class: "tip2"
    },
    zu = {
        key: 1
    },
    Eu = {
        key: 0,
        class: "accountArry"
    },
    xu = {
        class: "con"
    },
    Hu = {
        class: "order"
    },
    Ku = {
        class: "order-h"
    },
    Zu = {
        class: "order-q y"
    },
    Gu = {
        key: 0,
        class: "order-q y"
    },
    Qu = {
        key: 1,
        class: "order-q orange"
    },
    Yu = {
        class: "order-t"
    },
    Xu = {
        key: 2,
        class: "order-t"
    },
    Ju = kt(() => e("div", {
        class: "line"
    }, null, -1)),
    ev = kt(() => e("span", null, "UTR", -1)),
    tv = {
        key: 4,
        class: "order-tl"
    },
    av = {
        key: 0,
        class: "upi"
    },
    nv = {
        class: "upi-h"
    },
    sv = kt(() => e("span", null, "UPI", -1)),
    ov = {
        key: 1,
        class: "upi img"
    },
    iv = {
        class: "upi-h"
    },
    lv = {
        class: "imgBox"
    },
    rv = ["onClick"],
    dv = {
        key: 2,
        class: "img"
    },
    cv = {
        class: "imgBox"
    },
    uv = ["onClick"],
    vv = {
        key: 3,
        class: "img video"
    },
    pv = {
        class: "v",
        controls: ""
    },
    _v = ["src"],
    mv = ["src"],
    hv = ["src"],
    wv = te({
        __name: "index",
        setup(f) {
            var M;
            const {
                t: n
            } = me(), o = ve(), m = Ae(), i = Ue(), r = {
                0: {
                    title: n("c2cState0"),
                    tip1: n("c2cTip1"),
                    tip2: n("tipPlaWaitPaciently"),
                    icon: "0",
                    background: 0
                },
                1: {
                    title: n("c2cState1"),
                    tip1: n("c2cTip2"),
                    tip2: n("c2cTip3"),
                    icon: "0",
                    background: 1
                },
                2: {
                    title: n("c2cState8"),
                    tip1: n("c2cTip4"),
                    tip2: n("tipPlaWaitPaciently"),
                    icon: "6",
                    background: 8
                },
                3: {
                    title: n("c2cState3"),
                    tip1: n("c2cTip5"),
                    tip2: n("c2cTip6"),
                    icon: "1",
                    background: 3
                },
                4: {
                    title: n("completed"),
                    tip1: n("c2cTip7"),
                    tip2: n("c2cTip8"),
                    icon: "2",
                    background: 4
                },
                5: {
                    title: n("c2cTip9"),
                    tip1: n("c2cTip10"),
                    tip2: n("c2cTip11"),
                    icon: "3",
                    background: 5
                },
                6: {
                    title: n("cancelled"),
                    tip1: "*****",
                    tip2: "",
                    icon: "4",
                    background: 6
                },
                7: {
                    title: n("c2cTip12"),
                    tip1: n("c2cTip1"),
                    tip2: "",
                    icon: "5",
                    background: 7
                },
                8: {
                    title: n("withdrawState1"),
                    tip1: n("c2cTip4"),
                    tip2: n("tipPlaWaitPaciently"),
                    icon: "6",
                    background: 8
                },
                9: {
                    title: n("rechargeState1"),
                    tip1: n("c2cTip13"),
                    tip2: n("c2cTip14"),
                    icon: "7",
                    background: 9
                },
                10: {
                    title: n("c2cState10"),
                    tip1: n("c2cTip21"),
                    tip2: n("c2cTip22"),
                    icon: "8",
                    background: 10
                },
                11: {
                    title: n("c2cState11"),
                    tip1: n("c2cWTip1"),
                    tip2: n("c2cWTip2"),
                    tip3: n("c2cWTip3"),
                    icon: "8",
                    background: 11
                },
                12: {
                    title: n("c2cState11"),
                    tip1: n("c2cTip21"),
                    tip2: n("c2cTip22"),
                    icon: "8",
                    background: 10
                },
                13: {
                    title: n("c2cState13"),
                    tip1: n("c2cTip24"),
                    icon: "0",
                    background: 11
                },
                14: {
                    title: n("c2cState14"),
                    tip1: n("c2cTip46"),
                    tip2: n("c2cTip33"),
                    icon: "14",
                    background: 11
                }
            }, d = g(0), s = g("00:00"), h = g(null), w = g(null), a = g({
                id: 0,
                orderNo: "",
                type: 0,
                withdrawName: "",
                createTime: "",
                orderAmount: 0,
                realAmount: 0,
                discountAmount: 0,
                serviceAmount: 0,
                state: Number(((M = m.query) == null ? void 0 : M.state) || 0),
                cancelReasonId: 0,
                reasonText: "",
                remark: "",
                transactionNo: "",
                sellerAccountNo: "",
                rechargeFinishTime: ""
            }), _ = g(""), u = j(() => r[a.value.state]), U = j(() => a.value.state == 10), v = j(() => [9].includes(a.value.state)), I = j(() => [1, 9, 3].includes(a.value.state)), y = j(() => [2, 11, 12].includes(a.value.state)), A = j(() => [5, 6, 7, 14].includes(a.value.state));
            je(() => a.value.state, B => {
                S()
            }, {
                deep: !0
            });
            const T = () => {
                o.back()
            };

            function N(B, z) {
                if (!B) return;
                let G;
                return z ? G = JSON.parse(B).filter(ne => ne.fileType == z) : G = JSON.parse(B), G.length == 0 ? !1 : G.map(ne => (ne.fileUrl = i.ossUrl + "/" + ne.fileUrl, ne))
            }
            const q = async B => {
                const z = await X(Ht({
                    orderNo: B
                }));
                z && (a.value = z.data)
            };

            function S() {
                var B;
                if ([1, 13].includes(a.value.state)) {
                    const z = (B = a.value) == null ? void 0 : B.serviceTime.replace(/-/g, "/");
                    if (a.value.state == 1) {
                        const G = a.value.confrimEndTime.replace(/-/g, "/");
                        d.value = new Date(G).getTime() - new Date(z).getTime()
                    } else if (a.value.state == 13) {
                        const G = a.value.matchOutTime.replace(/-/g, "/");
                        d.value = new Date(G).getTime() - new Date(z).getTime()
                    }
                    clearInterval(h.value), ie()
                } else clearInterval(h.value);
                (a.value.state === 7 || a.value.state === 6) && (r[a.value.state].tip1 = a.value.reasonText || "", r[a.value.state].tip2 = a.value.remark || ""), a.value.state === 0 ? (clearInterval(w.value), C()) : clearInterval(w.value), a.value.state === 3 && x()
            }
            const D = async B => {
                    await X(Ha({
                        orderNo: B
                    })), q(B)
                },
                H = async B => {
                    await X(Ka({
                        orderNo: B
                    })), q(B)
                },
                ee = B => {
                    const z = Math.floor(B / 36e5),
                        G = Math.floor((B - z * 36e5) / 6e4),
                        ne = Math.floor((B - z * 36e5 - G * 6e4) / 1e3);
                    return `${z?z.toString().padStart(2,"0")+":":""}${G.toString().padStart(2,"0")}:${ne.toString().padStart(2,"0")}`
                },
                P = g(5);

            function ie() {
                h.value = setInterval(() => {
                    P.value--, d.value > 0 ? (d.value -= 1e3, s.value = ee(d.value)) : s.value = "00:00", P.value == 0 && (q(_.value), P.value = 5)
                }, 1e3)
            }

            function C() {
                w.value = setInterval(() => {
                    q(_.value)
                }, 5e3)
            }
            const J = () => {
                    Tawk_API.toggle(), window.Tawk_API.setAttributes({
                        order: _.value,
                        store: "withdraw"
                    }, function(B) {})
                },
                x = () => {
                    let B = "https://embed.tawk.to/6452138631ebfa0fe7fbb175/1hb0ug9qm";
                    if (!document.getElementById("tawk-chatjs")) {
                        var z = document.createElement("script"),
                            G = document.getElementsByTagName("script")[0];
                        z.async = !0, z.src = B, z.charset = "UTF-8", z.setAttribute("crossorigin", "*"), z.id = "tawk-chatjs", G.parentNode.insertBefore(z, G)
                    }
                };

            function W() {
                o.push({
                    name: "Withdraw-c2cWrongAmount",
                    query: {
                        orderNo: _.value
                    }
                })
            }

            function Y(B) {
                Ca({
                    images: [B],
                    closeable: !0
                })
            }
            return _e(() => {
                var B, z;
                _.value = localStorage.getItem("c2cOrderNo") || ((z = (B = m.query) == null ? void 0 : B.order) == null ? void 0 : z.toString()) || "", q(_.value)
            }), $a(() => {}), ft(() => {
                clearInterval(h.value), clearInterval(w.value)
            }), (B, z) => {
                var ne, pe, R, we, Oe, F, re, We, Ne, Pe, ue, Re, Me, Le, tt;
                const G = V("NavBar");
                return y.value ? (l(), c(Q, {
                    key: 1
                }, [a.value.orderNo != "" ? (l(), fe(Ou, {
                    key: 0,
                    orderNo: _.value,
                    "onUpdate:orderNo": z[7] || (z[7] = de => _.value = de),
                    OrderDetail: a.value,
                    "onUpdate:OrderDetail": z[8] || (z[8] = de => a.value = de)
                }, null, 8, ["orderNo", "OrderDetail"])) : b("v-if", !0)], 64)) : (l(), c("div", Mu, [e("div", {
                    class: oe(["header", ["bgc" + u.value.background]])
                }, [p(G, {
                    title: "",
                    "left-arrow": "",
                    onClickLeft: T,
                    backgroundColor: "transparent"
                }), e("div", {
                    class: oe(["head", ["hicon" + u.value.icon]])
                }, [e("div", Lu, [L(t(u.value.title) + " ", 1), [1, 13].includes(a.value.state) ? (l(), c("span", qu, t(s.value), 1)) : b("v-if", !0)]), e("div", ju, t(u.value.tip1), 1), u.value.tip2 ? (l(), c("div", Fu, t(u.value.tip2), 1)) : b("v-if", !0), I.value ? (l(), c("div", zu, t(B.$t("c2cTip23")), 1)) : b("v-if", !0)], 2), I.value ? (l(), c("div", Eu, [e("div", {
                    class: "account btn",
                    onClick: z[0] || (z[0] = de => D(a.value.orderNo))
                }, t(B.$t("confirmTheAccount")), 1), v.value ? (l(), c("div", {
                    key: 0,
                    class: "appeal btn",
                    onClick: z[1] || (z[1] = de => H(a.value.orderNo))
                }, t(B.$t("appeal")), 1)) : b("v-if", !0), a.value.state == 3 ? (l(), c("div", {
                    key: 1,
                    class: "appeal btn",
                    onClick: z[2] || (z[2] = de => J())
                }, t(B.$t("AppealsAdmin")), 1)) : b("v-if", !0), a.value.state == 1 ? (l(), c("div", {
                    key: 2,
                    class: "wrong btn",
                    onClick: z[3] || (z[3] = de => W())
                }, t(B.$t("c2cState14")), 1)) : b("v-if", !0)])) : b("v-if", !0)], 2), e("div", xu, [b(" 进度条 "), p(aa, {
                    state: (ne = a.value) == null ? void 0 : ne.state,
                    isAppealCompleted: (pe = a.value) == null ? void 0 : pe.isAppealCompleted
                }, null, 8, ["state", "isAppealCompleted"]), e("div", Hu, [e("div", Ku, "New UPI " + t(B.$t("withdraw")), 1), e("div", Zu, [e("span", null, t(B.$t("orderAmount")), 1), L(t($(ce)(a.value.orderAmount)), 1)]), [4, 14].includes(a.value.state) ? (l(), c("div", Gu, [e("span", null, t(B.$t("actualAmount")), 1), L(t($(ce)(a.value.realAmount)), 1)])) : b("v-if", !0), A.value ? b("v-if", !0) : (l(), c("div", Qu, [e("span", null, t(B.$t("award")), 1), L(t($(ce)(a.value.discountAmount)), 1)])), e("div", Yu, [e("span", null, t(B.$t("orderTime")), 1), L(t(a.value.createTime), 1)]), a.value.state == 14 ? (l(), c("div", Xu, [e("span", null, t(B.$t("c2cTip47")), 1), L(t(a.value.lastUpdateTime), 1)])) : b("v-if", !0), Ju, U.value ? b("v-if", !0) : (l(), c("div", {
                    key: 3,
                    class: "order-id",
                    onClick: z[4] || (z[4] = de => $(Ke)(a.value.transactionNo))
                }, [ev, L(t(a.value.transactionNo), 1)])), e("div", {
                    class: "order-id",
                    onClick: z[5] || (z[5] = de => $(Ke)(a.value.orderNo))
                }, [e("span", null, t(B.$t("orderNo")), 1), L(t(a.value.orderNo), 1)]), U.value ? b("v-if", !0) : (l(), c("div", tv, [e("span", null, t(B.$t("PaymentTime")), 1), L(t(a.value.rechargeFinishTime), 1)]))]), U.value ? b("v-if", !0) : (l(), c("div", av, [e("div", nv, t(B.$t("information")), 1), e("div", {
                    class: "upi-id",
                    onClick: z[6] || (z[6] = de => $(Ke)(a.value.sellerAccountNo))
                }, [sv, L(t(a.value.sellerAccountNo), 1)])])), [5, 1, 9, 3, 4, 6].includes(a.value.state) && ((R = a.value) != null && R.rechargeOssUrls) ? (l(), c("div", ov, [e("div", iv, t(B.$t("c2cTip50")), 1), e("div", lv, [(l(!0), c(Q, null, ke(N((we = a.value) == null ? void 0 : we.rechargeOssUrls), (de, Ve) => (l(), c("div", {
                    class: "imgD",
                    key: Ve,
                    style: Ut(`background-image: url('${de==null?void 0:de.fileUrl}');`),
                    onClick: Ce => Y(de == null ? void 0 : de.fileUrl)
                }, null, 12, rv))), 128))])])) : b("v-if", !0), ((Oe = a.value) == null ? void 0 : Oe.state) == 14 && ((F = a.value) != null && F.ossUrls) ? (l(), c("div", dv, [e("h1", null, t(B.$t("c2cTip48")), 1), e("div", cv, [(l(!0), c(Q, null, ke(N((re = a.value) == null ? void 0 : re.ossUrls, 1), (de, Ve) => (l(), c("div", {
                    class: "imgD",
                    key: Ve,
                    style: Ut(`background-image: url('${de==null?void 0:de.fileUrl}');`),
                    onClick: Ce => Y(de == null ? void 0 : de.fileUrl)
                }, null, 12, uv))), 128))])])) : b("v-if", !0), ((We = a.value) == null ? void 0 : We.state) == 14 && N((Ne = a.value) == null ? void 0 : Ne.ossUrls, 2) ? (l(), c("div", vv, [e("h1", null, t(B.$t("c2cTip49")), 1), e("video", pv, [e("source", {
                    src: (ue = N((Pe = a.value) == null ? void 0 : Pe.ossUrls, 2)[0]) == null ? void 0 : ue.fileUrl,
                    type: "video/ogg"
                }, null, 8, _v), e("source", {
                    src: (Me = N((Re = a.value) == null ? void 0 : Re.ossUrls, 2)[0]) == null ? void 0 : Me.fileUrl,
                    type: "video/mp4"
                }, null, 8, mv), e("source", {
                    src: (tt = N((Le = a.value) == null ? void 0 : Le.ossUrls, 2)[0]) == null ? void 0 : tt.fileUrl,
                    type: "video/webm"
                }, null, 8, hv)])])) : b("v-if", !0)])]))
            }
        }
    });
const fv = ae(wv, [
        ["__scopeId", "data-v-0f202033"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/C2cDetail/index.vue"]
    ]),
    A_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: fv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    yv = {
        class: "upi_C"
    },
    gv = {
        class: "upi_C-list"
    },
    bv = {
        class: "header"
    },
    kv = {
        class: "header-title"
    },
    $v = {
        class: "upi-body"
    },
    Cv = {
        class: "upi-body-name"
    },
    Tv = {
        class: "upi-body-id"
    },
    Nv = ["onClick"],
    Sv = {
        class: "upi_C-addbtn"
    },
    Iv = te({
        __name: "index",
        setup(f) {
            const n = Ue(),
                o = ve(),
                m = Ae(),
                i = g(!1),
                r = g({}),
                d = g([]),
                s = g(null),
                h = g(""),
                w = j(() => m.query.bankCode || ""),
                a = () => {
                    const A = d.value.find(T => T.bid == s.value) ? s.value : 0;
                    o.replace({
                        name: "Withdraw",
                        query: {
                            bid: A,
                            type: 27,
                            bankCode: w.value || ""
                        }
                    })
                },
                _ = g(!1),
                u = async () => {
                    var A;
                    const y = await X(Ze({
                        withdrawid: 27
                    }));
                    if (y) {
                        const T = ((A = y.data) == null ? void 0 : A.withdrawalslist) || [];
                        d.value = T.filter(N => w.value ? N.bankCode === w.value : !0)
                    }
                },
                U = async y => {
                    if (!_.value) try {
                        _.value = !0, await X(zt({
                            bid: r.value.bid,
                            smsCode: h.value,
                            categoryId: 27,
                            pin: y
                        })) && (u(), i.value = !1, o.replace({
                            name: "Withdraw",
                            query: {
                                bid: r.value.bid,
                                type: 27,
                                bankCode: w.value || ""
                            }
                        }))
                    } finally {
                        _.value = !1
                    }
                },
                v = y => {
                    if (!y.isKycOnline && n.getNeedFastKycValidIsOpen) return r.value = y, i.value = !0;
                    o.replace({
                        name: "Withdraw",
                        query: {
                            bid: y.bid,
                            type: 27,
                            bankCode: w.value || ""
                        }
                    })
                },
                I = async () => {
                    o.replace({
                        name: "Withdraw-AddFastUpi",
                        query: {
                            bankCode: w.value || "",
                            bid: s.value
                        }
                    })
                };
            return _e(() => {
                s.value = m.query.bid || 0, u()
            }), (y, A) => {
                const T = V("NavBar"),
                    N = V("svg-icon"),
                    q = V("van-dialog"),
                    S = ze("throttle-click");
                return l(), c("div", yv, [p(T, {
                    title: `${$(Xe)(w.value)} ${y.$t("paymentMethod")}`,
                    "left-arrow": "",
                    onClickLeft: a
                }, null, 8, ["title"]), e("div", gv, [d.value.length ? (l(!0), c(Q, {
                    key: 0
                }, ke(d.value, (D, H) => (l(), c("div", {
                    key: H,
                    class: "upi_C-item"
                }, [e("div", bv, [e("div", kv, [p(N, {
                    name: D.bankCode
                }, null, 8, ["name"]), e("span", null, t($(Xe)(D.bankCode)), 1)])]), e("div", $v, [e("div", Cv, t(y.$t("accountName")) + ": " + t(D.upiName), 1), e("div", Tv, "UPI ID: " + t(D.upiAccount), 1), e("div", {
                    class: "upi-select",
                    onClick: ee => v(D)
                }, [e("div", {
                    class: oe(["select-btn", {
                        isSelect: D.bid == s.value
                    }])
                }, null, 2), e("span", null, t(D.bid == s.value ? y.$t("currentPayment") : y.$t("currentChange")), 1)], 8, Nv), b(`						<div class="upi-body-id">{{$t('phoneN')}}: {{ item.mobileNo }}</div>`)])]))), 128)) : (l(), fe(et, {
                    key: 1
                }, {
                    text: Z(() => [e("span", null, t(y.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                }))]), le((l(), c("div", Sv, [L(t(y.$t("upiAddPaymentMethod")), 1)])), [
                    [S, {
                        handler: I,
                        wait: 1e3
                    }]
                ]), p(q, {
                    show: i.value,
                    "onUpdate:show": A[2] || (A[2] = D => i.value = D),
                    showConfirmButton: !1,
                    width: "fit-content",
                    "lazy-render": ""
                }, {
                    default: Z(() => [p(ct, {
                        bid: r.value.bid,
                        bank: r.value.bankCode,
                        upi: r.value.upiAccount,
                        mobile: r.value.mobileNo,
                        code: h.value,
                        "onUpdate:code": A[0] || (A[0] = D => h.value = D),
                        onConfirm: U,
                        onClose: A[1] || (A[1] = D => i.value = !1)
                    }, null, 8, ["bid", "bank", "upi", "mobile", "code"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const Av = ae(Iv, [
        ["__scopeId", "data-v-d6431640"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/FastUpi/index.vue"]
    ]),
    W_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Av
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Wv = {
        class: "bankCard__container"
    },
    Bv = {
        key: 0,
        class: "bankCard__container-content"
    },
    Uv = {
        class: "bankCard__container-content__card"
    },
    Dv = {
        class: "bankCard__container-content__card-top ar-1px-b"
    },
    Pv = ["src"],
    Rv = {
        class: "bankCard__container-content__card-mid"
    },
    Vv = {
        class: "line"
    },
    Ov = {
        class: "line"
    },
    Mv = {
        class: "line"
    },
    Lv = {
        key: 1,
        class: "bankCard__container-default"
    },
    qv = te({
        __name: "index",
        setup(f) {
            const {
                setLoading: n
            } = Be(), o = ve();
            Ae();
            const m = Je(),
                i = j(() => m.getWithdrawal);
            g(!1);
            const r = j(() => m.getWithdrawal.bid.toString()),
                d = g([]);

            function s() {
                o.replace({
                    name: "Withdraw",
                    query: {
                        bid: r.value
                    }
                })
            }
            const h = he({
                bid: m.getWithdrawal.bid,
                withdrawid: 5
            });

            function w(u) {
                o.replace({
                    name: "Withdraw",
                    query: {
                        bid: u.bid
                    }
                })
            }
            const a = he({
                withdrawid: 5
            });
            async function _() {
                n(!0);
                const u = await X(Ze(a));
                u && (d.value = u.data.withdrawalslist, u.data.withdrawalslist.length > 0 && m.getWithdrawal.bid == 0 || u.data.withdrawalslist.length == 1 ? i.value.bid = u.data.withdrawalslist[0].bid : u.data.withdrawalslist.length == 0 && (i.value.bid = 0), m.setWithdrawal({ ...i.value
                }), m.setWithdrawalslist(u.data.withdrawalslist)), n(!1)
            }
            return _e(async () => {
                o.currentRoute.value.query.type == "Add" ? await _() : d.value = m.getWithdrawalslist
            }), (u, U) => {
                const v = V("NavBar"),
                    I = V("van-radio"),
                    y = V("van-radio-group");
                return l(), c("div", Wv, [p(v, {
                    title: u.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: s
                }, null, 8, ["title"]), d.value.length > 0 ? (l(), c("div", Bv, [(l(!0), c(Q, null, ke(d.value, (A, T) => (l(), c("div", {
                    class: "bankCard__container-content__item",
                    key: A.bid
                }, [p(y, {
                    modelValue: r.value,
                    "onUpdate:modelValue": U[0] || (U[0] = N => r.value = N)
                }, {
                    default: Z(() => [e("div", Uv, [e("div", Dv, [e("div", null, [e("img", {
                        src: $(be)("wallet/withdrawType", `${h.withdrawid}`)
                    }, null, 8, Pv), L(" " + t(u.$t("paymentMethodOfPix")), 1)]), e("div", null, [p(I, {
                        name: `${A.bid.toString()}`,
                        "icon-size": "22px",
                        onClick: N => w(A)
                    }, null, 8, ["name", "onClick"])])]), e("div", Rv, [e("div", Vv, t(A.beneficiaryName), 1), e("div", Ov, t(A.accountNo), 1), e("div", Mv, t(A.bankName), 1)]), b(` <div class="delete" @click="onShowDeleteDialog(item)">
							<van-icon name="delete" color="rgba(238, 54, 37, 1)" size="20" />
							{{ $t('delete') }}
						</div> `)])]),
                    _: 2
                }, 1032, ["modelValue"])]))), 128))])) : (l(), c("div", Lv, [p(et, null, {
                    text: Z(() => [e("span", null, t(u.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                })])), p(ut, {
                    type: 5
                })])
            }
        }
    });
const jv = ae(qv, [
        ["__scopeId", "data-v-abf3326c"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/PIX/index.vue"]
    ]),
    B_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: jv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Fv = f => (Se("data-v-290c4222"), f = f(), Ie(), f),
    zv = {
        class: "type4_C"
    },
    Ev = {
        class: "type4_C-list"
    },
    xv = {
        class: "header-title"
    },
    Hv = ["onClick"],
    Kv = {
        key: 0,
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none"
    },
    Zv = Fv(() => e("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M60 30C60 46.5686 46.5686 60 30 60C13.4314 60 0 46.5686 0 30C0 13.4314 13.4314 0 30 0C46.5686 0 60 13.4314 60 30ZM14.4 34.2149L19.3014 29.0266C20.9353 30.363 24.2029 33.2714 27.4705 37.2807C27.5276 37.3507 27.7006 36.9707 28.0345 36.2374C29.4965 33.0269 34.0423 23.0442 45.4425 14.4053C45.5467 14.3263 45.5229 15.1444 45.4865 16.397C45.4534 17.5342 45.41 19.0295 45.4425 20.5367C45.5024 23.3195 45.9093 26.1966 45.9093 26.1966C45.9093 26.1966 39.374 27.8474 28.1707 46.0063C28.1442 46.0494 27.8296 45.6959 27.2806 45.0789C25.2645 42.8134 20.0868 36.9951 14.4 34.2149Z",
        fill: "var(--main-color)"
    }, null, -1)),
    Gv = [Zv],
    Qv = {
        class: "type4-body"
    },
    Yv = {
        class: "type4-body-id"
    },
    Xv = {
        key: 1,
        class: "noData"
    },
    Jv = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                o = Ae(),
                m = n.currentRoute.value.query.Type4name,
                i = g([]),
                r = g(null),
                d = () => {
                    const _ = i.value.find(u => {
                        u.bid == r.value
                    }) ? r.value : 0;
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: _,
                            type: 22
                        }
                    })
                },
                s = a => {
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: a,
                            type: 22
                        }
                    })
                },
                h = async () => {
                    n.replace({
                        name: "Withdraw-AddRsnPay",
                        query: {
                            Type4name: m
                        }
                    })
                },
                w = async () => {
                    var _;
                    const a = await X(Ze({
                        withdrawid: 22
                    }));
                    a && (i.value = ((_ = a.data) == null ? void 0 : _.withdrawalslist) || [])
                };
            return _e(() => {
                r.value = o.query.bid || 0, w()
            }), (a, _) => {
                const u = V("NavBar"),
                    U = ze("throttle-click");
                return l(), c("div", zv, [p(u, {
                    title: $(m) + a.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: d
                }, null, 8, ["title"]), e("div", Ev, [i.value.length ? (l(!0), c(Q, {
                    key: 0
                }, ke(i.value, (v, I) => (l(), c("div", {
                    key: I,
                    class: "type4_C-item"
                }, [e("div", {
                    class: oe(["header", `${v.walletName}`])
                }, [e("div", xv, t(v.bankName), 1), e("div", {
                    class: oe(["select-btn", {
                        isSelect: v.bid == r.value
                    }]),
                    onClick: y => s(v.bid)
                }, [v.bid == r.value ? (l(), c("svg", Kv, Gv)) : b("v-if", !0)], 10, Hv)], 2), e("div", Qv, [e("div", Yv, t(v.mobileNo), 1)])]))), 128)) : le((l(), c("div", Xv, [L(t(a.$t("upiAddPaymentMethod")), 1)])), [
                    [U, {
                        handler: h,
                        wait: 1e3
                    }]
                ])])])
            }
        }
    });
const ep = ae(Jv, [
        ["__scopeId", "data-v-290c4222"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/RsnPay/index.vue"]
    ]),
    U_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ep
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    tp = f => (Se("data-v-8da75fee"), f = f(), Ie(), f),
    ap = {
        class: "type4_C"
    },
    np = {
        class: "type4_C-list"
    },
    sp = {
        class: "header-title"
    },
    op = ["onClick"],
    ip = {
        key: 0,
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none"
    },
    lp = tp(() => e("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M60 30C60 46.5686 46.5686 60 30 60C13.4314 60 0 46.5686 0 30C0 13.4314 13.4314 0 30 0C46.5686 0 60 13.4314 60 30ZM14.4 34.2149L19.3014 29.0266C20.9353 30.363 24.2029 33.2714 27.4705 37.2807C27.5276 37.3507 27.7006 36.9707 28.0345 36.2374C29.4965 33.0269 34.0423 23.0442 45.4425 14.4053C45.5467 14.3263 45.5229 15.1444 45.4865 16.397C45.4534 17.5342 45.41 19.0295 45.4425 20.5367C45.5024 23.3195 45.9093 26.1966 45.9093 26.1966C45.9093 26.1966 39.374 27.8474 28.1707 46.0063C28.1442 46.0494 27.8296 45.6959 27.2806 45.0789C25.2645 42.8134 20.0868 36.9951 14.4 34.2149Z",
        fill: "var(--main-color)"
    }, null, -1)),
    rp = [lp],
    dp = {
        class: "type4-body"
    },
    cp = {
        class: "type4-body-name"
    },
    up = {
        class: "type4-body-id"
    },
    vp = {
        key: 1,
        class: "noData"
    },
    pp = {
        class: "type4_C-addbtn"
    },
    _p = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                o = Ae(),
                m = n.currentRoute.value.query.Type4name,
                i = Number(n.currentRoute.value.query.withdrawType),
                r = g([]),
                d = g(null),
                s = () => {
                    const u = r.value.find(U => {
                        U.bid == d.value
                    }) ? d.value : 0;
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: u,
                            type: i
                        }
                    })
                },
                h = _ => {
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: _,
                            type: i
                        }
                    })
                },
                w = async () => {
                    n.replace({
                        name: "Withdraw-AddType4",
                        query: {
                            Type4name: m,
                            withdrawType: i
                        }
                    })
                },
                a = async () => {
                    var u;
                    const _ = await X(Ze({
                        withdrawid: i
                    }));
                    _ && (r.value = ((u = _.data) == null ? void 0 : u.withdrawalslist) || [])
                };
            return _e(() => {
                d.value = o.query.bid || 0, a()
            }), (_, u) => {
                const U = V("NavBar"),
                    v = ze("throttle-click");
                return l(), c("div", ap, [p(U, {
                    title: $(m) + _.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: s
                }, null, 8, ["title"]), e("div", np, [r.value.length ? (l(!0), c(Q, {
                    key: 0
                }, ke(r.value, (I, y) => (l(), c("div", {
                    key: y,
                    class: "type4_C-item"
                }, [e("div", {
                    class: oe(["header", `${I.walletName}`])
                }, [e("div", sp, t(I.walletName), 1), e("div", {
                    class: oe(["select-btn", {
                        isSelect: I.bid == d.value
                    }]),
                    onClick: A => h(I.bid)
                }, [I.bid == d.value ? (l(), c("svg", ip, rp)) : b("v-if", !0)], 10, op)], 2), e("div", dp, [e("div", cp, t(I.beneficiaryName), 1), e("div", up, t(I.mobileNO), 1)])]))), 128)) : le((l(), c("div", vp, [L(t(_.$t("upiAddPaymentMethod")), 1)])), [
                    [v, {
                        handler: w,
                        wait: 1e3
                    }]
                ])]), le((l(), c("div", pp, [L(t(_.$t("upiAddPaymentMethod")), 1)])), [
                    [v, {
                        handler: w,
                        wait: 1e3
                    }]
                ])])
            }
        }
    });
const mp = ae(_p, [
        ["__scopeId", "data-v-8da75fee"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/Type4/index.vue"]
    ]),
    D_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: mp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    hp = {
        class: "USDT__container"
    },
    wp = {
        key: 0,
        class: "USDT__container-content"
    },
    fp = {
        class: "USDT__container-content__card"
    },
    yp = {
        class: "USDT__container-content__card-top"
    },
    gp = {
        class: "USDT__container-content__card-mid ar-1px-b"
    },
    bp = {
        key: 1,
        class: "USDT__container-default"
    },
    kp = te({
        __name: "index",
        setup(f) {
            const {
                setLoading: n
            } = Be(), {
                getUserInfo: o
            } = yt(), m = Ft();
            o({
                signature: m.token
            });
            const i = ve(),
                r = Je(),
                d = r.getWithdrawal;
            g(!1);
            const s = j(() => r.getWithdrawal.bid.toString()),
                h = g([]);
            he({
                bid: r.getWithdrawal.bid,
                withdrawid: r.getWithdrawal.type
            });

            function w(U) {
                i.replace({
                    name: "Withdraw",
                    query: {
                        bid: U.bid
                    }
                })
            }
            const a = he({
                withdrawid: r.getWithdrawal.type
            });
            async function _() {
                n(!0);
                const U = await X(Ze(a));
                U && (h.value = U.data.withdrawalslist, U.data.withdrawalslist.length > 0 && r.getWithdrawal.bid == 0 || U.data.withdrawalslist.length == 1 ? d.bid = U.data.withdrawalslist[0].bid : U.data.withdrawalslist.length == 0 && (d.bid = 0), r.setWithdrawal({ ...d
                }), r.setWithdrawalslist(U.data.withdrawalslist)), n(!1)
            }
            _e(async () => {
                console.log("11", d), console.log("type", i.currentRoute.value.query), i.currentRoute.value.query.type == "Add" ? await _() : h.value = r.getWithdrawalslist
            });

            function u() {
                i.replace({
                    name: "Withdraw",
                    query: {
                        bid: s.value
                    }
                })
            }
            return (U, v) => {
                const I = V("NavBar"),
                    y = V("svg-icon"),
                    A = V("van-radio"),
                    T = V("van-radio-group");
                return l(), c("div", hp, [p(I, {
                    title: U.$t("usdtAddr"),
                    "left-arrow": "",
                    onClickLeft: u
                }, null, 8, ["title"]), h.value.length > 0 ? (l(), c("div", wp, [(l(!0), c(Q, null, ke(h.value, N => (l(), c("div", {
                    class: "USDT__container-content__item",
                    key: N.bid
                }, [p(T, {
                    modelValue: s.value,
                    "onUpdate:modelValue": v[0] || (v[0] = q => s.value = q)
                }, {
                    default: Z(() => [e("div", fp, [e("div", yp, [p(y, {
                        name: "bankHeader"
                    }), p(y, {
                        name: "usdtLogo3"
                    })]), e("div", gp, [e("span", null, t(N.accountNo), 1), e("span", null, t(N.usdtRemarkName), 1)]), e("div", null, [b("这是假的"), p(A, {
                        name: `${N.bid.toString()}`,
                        "icon-size": "18px",
                        onClick: q => w(N)
                    }, {
                        default: Z(() => [L(t(U.$t("select")), 1)]),
                        _: 2
                    }, 1032, ["name", "onClick"])])])]),
                    _: 2
                }, 1032, ["modelValue"])]))), 128))])) : (l(), c("div", bp, [p(et, null, {
                    text: Z(() => [e("span", null, t(U.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                })])), p(ut, {
                    type: 3
                })])
            }
        }
    });
const $p = ae(kp, [
        ["__scopeId", "data-v-1cef303f"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/USDT/index.vue"]
    ]),
    P_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: $p
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Cp = {
        class: "upi_C"
    },
    Tp = {
        class: "upi_C-list"
    },
    Np = {
        class: "header"
    },
    Sp = {
        class: "header-title"
    },
    Ip = {
        class: "upi-body"
    },
    Ap = {
        class: "upi-body-name"
    },
    Wp = {
        class: "upi-body-id"
    },
    Bp = ["onClick"],
    Up = {
        class: "upi_C-addbtn"
    },
    Dp = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                o = Ae(),
                m = g([]),
                i = g(null),
                r = () => {
                    const a = m.value.find(_ => _.bid == i.value) ? i.value : 0;
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: a,
                            type: 2
                        }
                    })
                };
            g(!1);
            const d = async () => {
                    var a;
                    const w = await X(Ze({
                        withdrawid: 2
                    }));
                    if (w) {
                        const _ = ((a = w.data) == null ? void 0 : a.withdrawalslist) || [];
                        m.value = _
                    }
                },
                s = w => {
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: w.bid,
                            type: 2
                        }
                    })
                },
                h = async () => {
                    n.replace({
                        name: "Withdraw-AddUpi",
                        query: {
                            bid: i.value
                        }
                    })
                };
            return _e(() => {
                i.value = o.query.bid || 0, d()
            }), (w, a) => {
                const _ = V("NavBar"),
                    u = V("svg-icon"),
                    U = ze("throttle-click");
                return l(), c("div", Cp, [p(_, {
                    title: w.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: r
                }, null, 8, ["title"]), e("div", Tp, [m.value.length ? (l(!0), c(Q, {
                    key: 0
                }, ke(m.value, (v, I) => (l(), c("div", {
                    key: I,
                    class: "upi_C-item"
                }, [e("div", Np, [e("div", Sp, [p(u, {
                    name: v.bankCode
                }, null, 8, ["name"]), e("span", null, t($(Xe)(v.bankCode)), 1)])]), e("div", Ip, [e("div", Ap, t(w.$t("accountName")) + ": " + t(v.upiName), 1), e("div", Wp, "UPI ID: " + t(v.upiAccount), 1), e("div", {
                    class: "upi-select",
                    onClick: y => s(v)
                }, [e("div", {
                    class: oe(["select-btn", {
                        isSelect: v.bid == i.value
                    }])
                }, null, 2), e("span", null, t(v.bid == i.value ? w.$t("currentPayment") : w.$t("currentChange")), 1)], 8, Bp)])]))), 128)) : (l(), fe(et, {
                    key: 1
                }, {
                    text: Z(() => [e("span", null, t(w.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                }))]), le((l(), c("div", Up, [L(t(w.$t("upiAddPaymentMethod")), 1)])), [
                    [U, {
                        handler: h,
                        wait: 1e3
                    }]
                ])])
            }
        }
    });
const Pp = ae(Dp, [
        ["__scopeId", "data-v-68a41569"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/Upi/index.vue"]
    ]),
    R_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Pp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Rp = {
        class: "cancelW"
    },
    Vp = {
        class: "orderInfo"
    },
    Op = {
        class: "b"
    },
    Mp = {
        class: "reason"
    },
    Lp = {
        class: "fail"
    },
    qp = {
        class: "van-dialog__content-title"
    },
    jp = {
        class: "van-dialog__content-note"
    },
    Fp = te({
        __name: "index",
        setup(f) {
            const {
                t: n
            } = me(), o = ve(), m = Ae(), i = g(), r = g("0"), d = g(!1), s = g(""), h = j(() => {
                var A;
                return r.value == "0" ? s.value : (A = i.value.find(T => T.id == r.value)) == null ? void 0 : A.reasonText
            }), w = () => {
                o.go(-1)
            }, a = g(""), _ = g(""), u = g(""), U = g("");
            async function v() {
                const A = await X(Za({
                    type: 1
                }));
                A && (i.value = A.data)
            }
            async function I() {
                await X(Ga({
                    orderNo: U.value,
                    cancelReason: h.value,
                    reamrk: ""
                })) && (d.value = !1, w())
            }
            async function y() {
                if (r.value == "0" && s.value.trim().length == 0) {
                    E(n("enterOtherReason"));
                    return
                }
                d.value = !0
            }
            return _e(() => {
                var A, T, N, q, S, D, H, ee;
                a.value = ((T = (A = m.query) == null ? void 0 : A.orderAmount) == null ? void 0 : T.toString()) || "", _.value = ((q = (N = m.query) == null ? void 0 : N.sellerAccountNo) == null ? void 0 : q.toString()) || "", u.value = ((D = (S = m.query) == null ? void 0 : S.createTime) == null ? void 0 : D.toString()) || "", U.value = ((ee = (H = m.query) == null ? void 0 : H.orderNo) == null ? void 0 : ee.toString()) || "", v()
            }), (A, T) => {
                const N = V("NavBar"),
                    q = V("van-radio"),
                    S = V("van-radio-group"),
                    D = V("van-field"),
                    H = V("van-dialog"),
                    ee = ze("lazy");
                return l(), c("div", Rp, [p(N, {
                    title: "取消订单",
                    "left-arrow": "",
                    onClickLeft: w,
                    backgroundColor: "transparent"
                }), e("div", Vp, [e("div", null, [e("span", null, t(A.$t("withdrawalA")), 1), e("span", Op, t($(ce)(a.value)), 1)]), e("div", null, [e("span", null, "UPI " + t(A.$t("account")), 1), e("span", null, t(_.value), 1)]), e("div", null, [e("span", null, t($(Kt)(u.value, "yyyy-MM-dd")), 1), e("span", {
                    class: "copy",
                    onClick: T[0] || (T[0] = P => $(Ke)(U.value))
                }, t(U.value), 1)])]), e("div", Mp, [e("h2", null, t(A.$t("cancelReason")), 1), p(S, {
                    modelValue: r.value,
                    "onUpdate:modelValue": T[1] || (T[1] = P => r.value = P),
                    shape: "dot",
                    "checked-color": "#ee0a24"
                }, {
                    default: Z(() => [(l(!0), c(Q, null, ke(i.value, (P, ie) => (l(), fe(q, {
                        key: ie,
                        name: P.id.toString()
                    }, {
                        default: Z(() => [L(t(P.reasonText), 1)]),
                        _: 2
                    }, 1032, ["name"]))), 128)), p(q, {
                        name: "0"
                    }, {
                        default: Z(() => [L(t(A.$t("other")), 1)]),
                        _: 1
                    })]),
                    _: 1
                }, 8, ["modelValue"]), p(D, {
                    class: "textarea",
                    disabled: r.value != "0",
                    modelValue: s.value,
                    "onUpdate:modelValue": T[2] || (T[2] = P => s.value = P),
                    rows: "3",
                    autosize: "",
                    type: "textarea",
                    maxlength: "150",
                    placeholder: A.$t("enterOtherReason")
                }, null, 8, ["disabled", "modelValue", "placeholder"])]), e("div", {
                    class: "cancel",
                    onClick: y
                }, t(A.$t("confirmCancel")), 1), p(H, {
                    show: d.value,
                    "onUpdate:show": T[4] || (T[4] = P => d.value = P),
                    "show-confirm-button": !1,
                    "z-index": "100",
                    closeOnClickOverlay: !0
                }, {
                    default: Z(() => [le(e("img", Lp, null, 512), [
                        [ee, $(be)("wallet/recharge", "tip")]
                    ]), e("div", qp, t(A.$t("cancelW")), 1), e("div", jp, [e("span", null, t(A.$t("c2cWTip11")), 1)]), e("div", {
                        class: "van-dialog__content-btn",
                        onClick: I
                    }, t(A.$t("confirmCancel")), 1), le(e("img", {
                        class: "close",
                        onClick: T[3] || (T[3] = P => d.value = !1)
                    }, null, 512), [
                        [ee, $(rt)("main", "close")]
                    ])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const zp = ae(Fp, [
        ["__scopeId", "data-v-522a488b"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/c2cCancelWithdrawal/index.vue"]
    ]),
    V_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: zp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Ep = {
        class: "wrongA"
    },
    xp = {
        class: "head"
    },
    Hp = {
        class: "content"
    },
    Kp = {
        class: "amount"
    },
    Zp = {
        class: "input"
    },
    Gp = {
        class: "place-div"
    },
    Qp = {
        class: "img"
    },
    Yp = {
        class: "uploadImg"
    },
    Xp = {
        class: "tip"
    },
    Jp = {
        class: "img video"
    },
    e_ = {
        class: "uploadImg"
    },
    t_ = {
        key: 0,
        class: "v",
        controls: ""
    },
    a_ = ["src"],
    n_ = ["src"],
    s_ = ["src"],
    o_ = {
        key: 1,
        class: "videoBox loading"
    },
    i_ = te({
        __name: "index",
        setup(f) {
            var A;
            const n = ve(),
                {
                    t: o
                } = me(),
                m = j(() => Ue().getDollarSign),
                i = g([]),
                r = g([]),
                d = g([]),
                s = g(),
                h = g(),
                w = g(!1),
                a = g({
                    orderNo: (A = n.currentRoute.value.query) == null ? void 0 : A.orderNo,
                    realAmount: 0,
                    ossUrls: [{}]
                }),
                _ = j(() => {
                    var T;
                    return !(((T = a.value.orderNo) == null ? void 0 : T.toString().trim().length) == 0 || +(a.value.realAmount <= 0) || d.value.length == 0 || w.value)
                }),
                u = async T => {
                    console.log("file", T);
                    const N = new FormData;
                    (T == null ? void 0 : T.length) > 0 ? T.forEach(S => {
                        N.append("files", S.file)
                    }) : N.append("files", T.file);
                    const q = await X(Qa(N));
                    q.data.forEach(S => {
                        d.value.push(S.src)
                    }), console.log(11, d.value, q.data)
                },
                U = (T, N) => (d.value.filter((q, S) => {
                    N.index == S && d.value.splice(S, 1)
                }), console.log(11, d.value), !0),
                v = async T => {
                    w.value = !0;
                    const N = new FormData;
                    N.append("files", T.file);
                    const q = await X(Ya(N));
                    q && (s.value = q.data[0].ossHttp + "/" + q.data[0].src, h.value = q.data[0].src), w.value = !1
                };
            async function I() {
                if (!_.value) return;
                if (w.value) return E({
                    message: o("c2cTip45"),
                    wordBreak: "break-word"
                });
                a.value.ossUrls.length = 0, d.value.forEach(q => {
                    a.value.ossUrls.push({
                        fileType: 1,
                        fileUrl: q
                    })
                }), h.value && a.value.ossUrls.push({
                    fileType: 2,
                    fileUrl: h.value
                }), console.log(22, a.value);
                const [T, N] = await Xa(Ja(a.value));
                console.log(T, N), N.code == 0 ? y(o("submitSuccess")) : N.msgCode == "281" && N.code == 1 ? y(N.msg) : lt(N)
            }

            function y(T) {
                E({
                    message: T,
                    wordBreak: "break-word"
                }), setTimeout(() => {
                    n.replace({
                        name: "Withdraw-C2cDetail",
                        query: {
                            order: a.value.orderNo
                        }
                    })
                }, 2e3)
            }
            return (T, N) => {
                const q = V("NavBar"),
                    S = V("van-field"),
                    D = V("van-uploader"),
                    H = V("van-icon");
                return l(), c("div", Ep, [e("div", xp, [p(q, {
                    title: "",
                    "left-arrow": "",
                    onClickLeft: N[0] || (N[0] = () => $(n).back()),
                    backgroundColor: "transparent"
                }), e("h1", null, t(T.$t("c2cState14")), 1), e("div", null, t(T.$t("c2cTip35")), 1), e("div", null, t(T.$t("c2cTip36")), 1)]), e("div", Hp, [e("div", Kp, [e("h1", null, t(T.$t("c2cTip37")), 1), e("p", null, t(T.$t("c2cTip38")), 1), e("div", Zp, [e("div", Gp, t(m.value), 1), p(S, {
                    modelValue: a.value.realAmount,
                    "onUpdate:modelValue": N[1] || (N[1] = ee => a.value.realAmount = ee),
                    modelModifiers: {
                        number: !0
                    },
                    center: "",
                    type: "digit",
                    placeholder: T.$t("enterAmount"),
                    class: "inp"
                }, null, 8, ["modelValue", "placeholder"])])]), e("div", Qp, [e("h1", null, t(T.$t("c2cTip39")) + " (" + t(i.value.length) + "/3) ", 1), p(D, {
                    modelValue: i.value,
                    "onUpdate:modelValue": N[2] || (N[2] = ee => i.value = ee),
                    multiple: "",
                    "max-count": 3,
                    "max-size": 5e3 * 1024,
                    onOversize: N[3] || (N[3] = () => $(_t)(T.$t("C2Cuploadtip2"))),
                    accept: "image/*",
                    "after-read": u,
                    "before-delete": U
                }, {
                    default: Z(() => [e("div", Yp, t(T.$t("c2cTip40")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), e("div", Xp, [p(H, {
                    name: "warning-o",
                    size: "18"
                }), L(t(T.$t("c2cTip41")), 1)])]), e("div", Jp, [e("h1", null, t(T.$t("c2cTip42")) + " (" + t(r.value.length) + "/1) ", 1), w.value ? b("v-if", !0) : (l(), fe(D, {
                    key: 0,
                    modelValue: r.value,
                    "onUpdate:modelValue": N[4] || (N[4] = ee => r.value = ee),
                    "max-count": 1,
                    "max-size": 5e4 * 1024,
                    onOversize: N[5] || (N[5] = () => $(_t)(T.$t("c2cTip51"))),
                    accept: "video/*",
                    "after-read": v
                }, {
                    "preview-cover": Z(({
                        file: ee
                    }) => [s.value ? (l(), c("video", t_, [e("source", {
                        src: s.value,
                        type: "video/ogg"
                    }, null, 8, a_), e("source", {
                        src: s.value,
                        type: "video/mp4"
                    }, null, 8, n_), e("source", {
                        src: s.value,
                        type: "video/webm"
                    }, null, 8, s_)])) : b("v-if", !0)]),
                    default: Z(() => [e("div", e_, t(T.$t("c2cTip43")), 1)]),
                    _: 1
                }, 8, ["modelValue"])), w.value ? (l(), c("div", o_, t(T.$t("c2cTip44")), 1)) : b("v-if", !0)]), e("div", {
                    class: oe(["cmdBth", {
                        active: _.value
                    }]),
                    onClick: I
                }, t(T.$t("c2cState14")), 3)])])
            }
        }
    });
const l_ = ae(i_, [
        ["__scopeId", "data-v-5e595a70"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/wallet/Withdraw/c2cWrongAmount/index.vue"]
    ]),
    O_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: l_
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    ct as W, f_ as a, y_ as b, Xo as c, g_ as d, b_ as e, k_ as f, $_ as g, C_ as h, w_ as i, T_ as j, N_ as k, S_ as l, I_ as m, A_ as n, W_ as o, B_ as p, U_ as q, D_ as r, P_ as s, R_ as t, V_ as u, O_ as v
};