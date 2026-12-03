import {
    aL as be,
    aM as Ae,
    r as K,
    $ as Zt,
    aN as _e,
    G as Ie,
    z as Ne,
    R as Pe,
    T as Se,
    A as $t,
    a8 as Me,
    B as lt,
    aO as Le,
    a7 as Re,
    C as ke,
    aK as De,
    H as z,
    I as O,
    Q as U,
    av as H,
    J as c,
    aB as ct,
    P as T,
    O as R,
    ao as x,
    K as Vt,
    M as zt,
    ap as Ct,
    V as Ue,
    aC as Fe,
    aD as $e,
    F as Ot,
    u as Ht,
    N as $,
    au as Ve,
    ax as ze,
    aF as Oe
} from "./common.modules-2b973f29.js";
import {
    aj as He,
    ak as Ke,
    al as Je,
    am as xe,
    an as Ye,
    ao as je,
    ap as Kt,
    L as Jt,
    aq as Ge,
    ar as qe,
    as as xt,
    at as Yt,
    au as jt,
    av as Gt,
    aw as Qe,
    ax as We,
    _ as Ze
} from "./page-activity-ActivityDetail-1c76e86f.js";
import {
    a as Xe
} from "./page-arupi-crypto.ts-f3140ddf.js";
var ot = {},
    tn = function() {
        return typeof Promise == "function" && Promise.prototype && Promise.prototype.then
    },
    Xt = {},
    k = {};
let Pt;
const en = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706];
k.getSymbolSize = function(t) {
    if (!t) throw new Error('"version" cannot be null or undefined');
    if (t < 1 || t > 40) throw new Error('"version" should be in range from 1 to 40');
    return t * 4 + 17
};
k.getSymbolTotalCodewords = function(t) {
    return en[t]
};
k.getBCHDigit = function(e) {
    let t = 0;
    for (; e !== 0;) t++, e >>>= 1;
    return t
};
k.setToSJISFunction = function(t) {
    if (typeof t != "function") throw new Error('"toSJISFunc" is not a valid function.');
    Pt = t
};
k.isKanjiModeEnabled = function() {
    return typeof Pt < "u"
};
k.toSJIS = function(t) {
    return Pt(t)
};
var ht = {};
(function(e) {
    e.L = {
        bit: 1
    }, e.M = {
        bit: 0
    }, e.Q = {
        bit: 3
    }, e.H = {
        bit: 2
    };

    function t(i) {
        if (typeof i != "string") throw new Error("Param is not a string");
        switch (i.toLowerCase()) {
            case "l":
            case "low":
                return e.L;
            case "m":
            case "medium":
                return e.M;
            case "q":
            case "quartile":
                return e.Q;
            case "h":
            case "high":
                return e.H;
            default:
                throw new Error("Unknown EC Level: " + i)
        }
    }
    e.isValid = function(o) {
        return o && typeof o.bit < "u" && o.bit >= 0 && o.bit < 4
    }, e.from = function(o, n) {
        if (e.isValid(o)) return o;
        try {
            return t(o)
        } catch {
            return n
        }
    }
})(ht);

function te() {
    this.buffer = [], this.length = 0
}
te.prototype = {
    get: function(e) {
        const t = Math.floor(e / 8);
        return (this.buffer[t] >>> 7 - e % 8 & 1) === 1
    },
    put: function(e, t) {
        for (let i = 0; i < t; i++) this.putBit((e >>> t - i - 1 & 1) === 1)
    },
    getLengthInBits: function() {
        return this.length
    },
    putBit: function(e) {
        const t = Math.floor(this.length / 8);
        this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++
    }
};
var nn = te;

function rt(e) {
    if (!e || e < 1) throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e)
}
rt.prototype.set = function(e, t, i, o) {
    const n = e * this.size + t;
    this.data[n] = i, o && (this.reservedBit[n] = !0)
};
rt.prototype.get = function(e, t) {
    return this.data[e * this.size + t]
};
rt.prototype.xor = function(e, t, i) {
    this.data[e * this.size + t] ^= i
};
rt.prototype.isReserved = function(e, t) {
    return this.reservedBit[e * this.size + t]
};
var on = rt,
    ee = {};
(function(e) {
    const t = k.getSymbolSize;
    e.getRowColCoords = function(o) {
        if (o === 1) return [];
        const n = Math.floor(o / 7) + 2,
            r = t(o),
            s = r === 145 ? 26 : Math.ceil((r - 13) / (2 * n - 2)) * 2,
            l = [r - 7];
        for (let a = 1; a < n - 1; a++) l[a] = l[a - 1] - s;
        return l.push(6), l.reverse()
    }, e.getPositions = function(o) {
        const n = [],
            r = e.getRowColCoords(o),
            s = r.length;
        for (let l = 0; l < s; l++)
            for (let a = 0; a < s; a++) l === 0 && a === 0 || l === 0 && a === s - 1 || l === s - 1 && a === 0 || n.push([r[l], r[a]]);
        return n
    }
})(ee);
var ne = {};
const rn = k.getSymbolSize,
    qt = 7;
ne.getPositions = function(t) {
    const i = rn(t);
    return [
        [0, 0],
        [i - qt, 0],
        [0, i - qt]
    ]
};
var oe = {};
(function(e) {
    e.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
    };
    const t = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
    };
    e.isValid = function(n) {
        return n != null && n !== "" && !isNaN(n) && n >= 0 && n <= 7
    }, e.from = function(n) {
        return e.isValid(n) ? parseInt(n, 10) : void 0
    }, e.getPenaltyN1 = function(n) {
        const r = n.size;
        let s = 0,
            l = 0,
            a = 0,
            u = null,
            f = null;
        for (let I = 0; I < r; I++) {
            l = a = 0, u = f = null;
            for (let C = 0; C < r; C++) {
                let g = n.get(I, C);
                g === u ? l++ : (l >= 5 && (s += t.N1 + (l - 5)), u = g, l = 1), g = n.get(C, I), g === f ? a++ : (a >= 5 && (s += t.N1 + (a - 5)), f = g, a = 1)
            }
            l >= 5 && (s += t.N1 + (l - 5)), a >= 5 && (s += t.N1 + (a - 5))
        }
        return s
    }, e.getPenaltyN2 = function(n) {
        const r = n.size;
        let s = 0;
        for (let l = 0; l < r - 1; l++)
            for (let a = 0; a < r - 1; a++) {
                const u = n.get(l, a) + n.get(l, a + 1) + n.get(l + 1, a) + n.get(l + 1, a + 1);
                (u === 4 || u === 0) && s++
            }
        return s * t.N2
    }, e.getPenaltyN3 = function(n) {
        const r = n.size;
        let s = 0,
            l = 0,
            a = 0;
        for (let u = 0; u < r; u++) {
            l = a = 0;
            for (let f = 0; f < r; f++) l = l << 1 & 2047 | n.get(u, f), f >= 10 && (l === 1488 || l === 93) && s++, a = a << 1 & 2047 | n.get(f, u), f >= 10 && (a === 1488 || a === 93) && s++
        }
        return s * t.N3
    }, e.getPenaltyN4 = function(n) {
        let r = 0;
        const s = n.data.length;
        for (let a = 0; a < s; a++) r += n.data[a];
        return Math.abs(Math.ceil(r * 100 / s / 5) - 10) * t.N4
    };

    function i(o, n, r) {
        switch (o) {
            case e.Patterns.PATTERN000:
                return (n + r) % 2 === 0;
            case e.Patterns.PATTERN001:
                return n % 2 === 0;
            case e.Patterns.PATTERN010:
                return r % 3 === 0;
            case e.Patterns.PATTERN011:
                return (n + r) % 3 === 0;
            case e.Patterns.PATTERN100:
                return (Math.floor(n / 2) + Math.floor(r / 3)) % 2 === 0;
            case e.Patterns.PATTERN101:
                return n * r % 2 + n * r % 3 === 0;
            case e.Patterns.PATTERN110:
                return (n * r % 2 + n * r % 3) % 2 === 0;
            case e.Patterns.PATTERN111:
                return (n * r % 3 + (n + r) % 2) % 2 === 0;
            default:
                throw new Error("bad maskPattern:" + o)
        }
    }
    e.applyMask = function(n, r) {
        const s = r.size;
        for (let l = 0; l < s; l++)
            for (let a = 0; a < s; a++) r.isReserved(a, l) || r.xor(a, l, i(n, a, l))
    }, e.getBestMask = function(n, r) {
        const s = Object.keys(e.Patterns).length;
        let l = 0,
            a = 1 / 0;
        for (let u = 0; u < s; u++) {
            r(u), e.applyMask(u, n);
            const f = e.getPenaltyN1(n) + e.getPenaltyN2(n) + e.getPenaltyN3(n) + e.getPenaltyN4(n);
            e.applyMask(u, n), f < a && (a = f, l = u)
        }
        return l
    }
})(oe);
var mt = {};
const Y = ht,
    ut = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81],
    dt = [7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590, 1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430];
mt.getBlocksCount = function(t, i) {
    switch (i) {
        case Y.L:
            return ut[(t - 1) * 4 + 0];
        case Y.M:
            return ut[(t - 1) * 4 + 1];
        case Y.Q:
            return ut[(t - 1) * 4 + 2];
        case Y.H:
            return ut[(t - 1) * 4 + 3];
        default:
            return
    }
};
mt.getTotalCodewordsCount = function(t, i) {
    switch (i) {
        case Y.L:
            return dt[(t - 1) * 4 + 0];
        case Y.M:
            return dt[(t - 1) * 4 + 1];
        case Y.Q:
            return dt[(t - 1) * 4 + 2];
        case Y.H:
            return dt[(t - 1) * 4 + 3];
        default:
            return
    }
};
var re = {},
    pt = {};
const et = new Uint8Array(512),
    ft = new Uint8Array(256);
(function() {
    let t = 1;
    for (let i = 0; i < 255; i++) et[i] = t, ft[t] = i, t <<= 1, t & 256 && (t ^= 285);
    for (let i = 255; i < 512; i++) et[i] = et[i - 255]
})();
pt.log = function(t) {
    if (t < 1) throw new Error("log(" + t + ")");
    return ft[t]
};
pt.exp = function(t) {
    return et[t]
};
pt.mul = function(t, i) {
    return t === 0 || i === 0 ? 0 : et[ft[t] + ft[i]]
};
(function(e) {
    const t = pt;
    e.mul = function(o, n) {
        const r = new Uint8Array(o.length + n.length - 1);
        for (let s = 0; s < o.length; s++)
            for (let l = 0; l < n.length; l++) r[s + l] ^= t.mul(o[s], n[l]);
        return r
    }, e.mod = function(o, n) {
        let r = new Uint8Array(o);
        for (; r.length - n.length >= 0;) {
            const s = r[0];
            for (let a = 0; a < n.length; a++) r[a] ^= t.mul(n[a], s);
            let l = 0;
            for (; l < r.length && r[l] === 0;) l++;
            r = r.slice(l)
        }
        return r
    }, e.generateECPolynomial = function(o) {
        let n = new Uint8Array([1]);
        for (let r = 0; r < o; r++) n = e.mul(n, new Uint8Array([1, t.exp(r)]));
        return n
    }
})(re);
const ie = re;

function St(e) {
    this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree)
}
St.prototype.initialize = function(t) {
    this.degree = t, this.genPoly = ie.generateECPolynomial(this.degree)
};
St.prototype.encode = function(t) {
    if (!this.genPoly) throw new Error("Encoder not initialized");
    const i = new Uint8Array(t.length + this.degree);
    i.set(t);
    const o = ie.mod(i, this.genPoly),
        n = this.degree - o.length;
    if (n > 0) {
        const r = new Uint8Array(this.degree);
        return r.set(o, n), r
    }
    return o
};
var sn = St,
    se = {},
    j = {},
    Mt = {};
Mt.isValid = function(t) {
    return !isNaN(t) && t >= 1 && t <= 40
};
var V = {};
const ae = "[0-9]+",
    an = "[A-Z $%*+\\-./:]+";
let nt = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
nt = nt.replace(/u/g, "\\u");
const ln = "(?:(?![A-Z0-9 $%*+\\-./:]|" + nt + `)(?:.|[\r
]))+`;
V.KANJI = new RegExp(nt, "g");
V.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
V.BYTE = new RegExp(ln, "g");
V.NUMERIC = new RegExp(ae, "g");
V.ALPHANUMERIC = new RegExp(an, "g");
const cn = new RegExp("^" + nt + "$"),
    un = new RegExp("^" + ae + "$"),
    dn = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
V.testKanji = function(t) {
    return cn.test(t)
};
V.testNumeric = function(t) {
    return un.test(t)
};
V.testAlphanumeric = function(t) {
    return dn.test(t)
};
(function(e) {
    const t = Mt,
        i = V;
    e.NUMERIC = {
        id: "Numeric",
        bit: 1,
        ccBits: [10, 12, 14]
    }, e.ALPHANUMERIC = {
        id: "Alphanumeric",
        bit: 2,
        ccBits: [9, 11, 13]
    }, e.BYTE = {
        id: "Byte",
        bit: 4,
        ccBits: [8, 16, 16]
    }, e.KANJI = {
        id: "Kanji",
        bit: 8,
        ccBits: [8, 10, 12]
    }, e.MIXED = {
        bit: -1
    }, e.getCharCountIndicator = function(r, s) {
        if (!r.ccBits) throw new Error("Invalid mode: " + r);
        if (!t.isValid(s)) throw new Error("Invalid version: " + s);
        return s >= 1 && s < 10 ? r.ccBits[0] : s < 27 ? r.ccBits[1] : r.ccBits[2]
    }, e.getBestModeForData = function(r) {
        return i.testNumeric(r) ? e.NUMERIC : i.testAlphanumeric(r) ? e.ALPHANUMERIC : i.testKanji(r) ? e.KANJI : e.BYTE
    }, e.toString = function(r) {
        if (r && r.id) return r.id;
        throw new Error("Invalid mode")
    }, e.isValid = function(r) {
        return r && r.bit && r.ccBits
    };

    function o(n) {
        if (typeof n != "string") throw new Error("Param is not a string");
        switch (n.toLowerCase()) {
            case "numeric":
                return e.NUMERIC;
            case "alphanumeric":
                return e.ALPHANUMERIC;
            case "kanji":
                return e.KANJI;
            case "byte":
                return e.BYTE;
            default:
                throw new Error("Unknown mode: " + n)
        }
    }
    e.from = function(r, s) {
        if (e.isValid(r)) return r;
        try {
            return o(r)
        } catch {
            return s
        }
    }
})(j);
(function(e) {
    const t = k,
        i = mt,
        o = ht,
        n = j,
        r = Mt,
        s = 7973,
        l = t.getBCHDigit(s);

    function a(C, g, E) {
        for (let w = 1; w <= 40; w++)
            if (g <= e.getCapacity(w, E, C)) return w
    }

    function u(C, g) {
        return n.getCharCountIndicator(C, g) + 4
    }

    function f(C, g) {
        let E = 0;
        return C.forEach(function(w) {
            const N = u(w.mode, g);
            E += N + w.getBitsLength()
        }), E
    }

    function I(C, g) {
        for (let E = 1; E <= 40; E++)
            if (f(C, E) <= e.getCapacity(E, g, n.MIXED)) return E
    }
    e.from = function(g, E) {
        return r.isValid(g) ? parseInt(g, 10) : E
    }, e.getCapacity = function(g, E, w) {
        if (!r.isValid(g)) throw new Error("Invalid QR Code version");
        typeof w > "u" && (w = n.BYTE);
        const N = t.getSymbolTotalCodewords(g),
            p = i.getTotalCodewordsCount(g, E),
            B = (N - p) * 8;
        if (w === n.MIXED) return B;
        const m = B - u(w, g);
        switch (w) {
            case n.NUMERIC:
                return Math.floor(m / 10 * 3);
            case n.ALPHANUMERIC:
                return Math.floor(m / 11 * 2);
            case n.KANJI:
                return Math.floor(m / 13);
            case n.BYTE:
            default:
                return Math.floor(m / 8)
        }
    }, e.getBestVersionForData = function(g, E) {
        let w;
        const N = o.from(E, o.M);
        if (Array.isArray(g)) {
            if (g.length > 1) return I(g, N);
            if (g.length === 0) return 1;
            w = g[0]
        } else w = g;
        return a(w.mode, w.getLength(), N)
    }, e.getEncodedBits = function(g) {
        if (!r.isValid(g) || g < 7) throw new Error("Invalid QR Code version");
        let E = g << 12;
        for (; t.getBCHDigit(E) - l >= 0;) E ^= s << t.getBCHDigit(E) - l;
        return g << 12 | E
    }
})(se);
var le = {};
const At = k,
    ce = 1335,
    fn = 21522,
    Qt = At.getBCHDigit(ce);
le.getEncodedBits = function(t, i) {
    const o = t.bit << 3 | i;
    let n = o << 10;
    for (; At.getBCHDigit(n) - Qt >= 0;) n ^= ce << At.getBCHDigit(n) - Qt;
    return (o << 10 | n) ^ fn
};
var ue = {};
const gn = j;

function q(e) {
    this.mode = gn.NUMERIC, this.data = e.toString()
}
q.getBitsLength = function(t) {
    return 10 * Math.floor(t / 3) + (t % 3 ? t % 3 * 3 + 1 : 0)
};
q.prototype.getLength = function() {
    return this.data.length
};
q.prototype.getBitsLength = function() {
    return q.getBitsLength(this.data.length)
};
q.prototype.write = function(t) {
    let i, o, n;
    for (i = 0; i + 3 <= this.data.length; i += 3) o = this.data.substr(i, 3), n = parseInt(o, 10), t.put(n, 10);
    const r = this.data.length - i;
    r > 0 && (o = this.data.substr(i), n = parseInt(o, 10), t.put(n, r * 3 + 1))
};
var hn = q;
const mn = j,
    vt = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "$", "%", "*", "+", "-", ".", "/", ":"];

function Q(e) {
    this.mode = mn.ALPHANUMERIC, this.data = e
}
Q.getBitsLength = function(t) {
    return 11 * Math.floor(t / 2) + 6 * (t % 2)
};
Q.prototype.getLength = function() {
    return this.data.length
};
Q.prototype.getBitsLength = function() {
    return Q.getBitsLength(this.data.length)
};
Q.prototype.write = function(t) {
    let i;
    for (i = 0; i + 2 <= this.data.length; i += 2) {
        let o = vt.indexOf(this.data[i]) * 45;
        o += vt.indexOf(this.data[i + 1]), t.put(o, 11)
    }
    this.data.length % 2 && t.put(vt.indexOf(this.data[i]), 6)
};
var pn = Q;
const wn = j;

function W(e) {
    this.mode = wn.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e)
}
W.getBitsLength = function(t) {
    return t * 8
};
W.prototype.getLength = function() {
    return this.data.length
};
W.prototype.getBitsLength = function() {
    return W.getBitsLength(this.data.length)
};
W.prototype.write = function(e) {
    for (let t = 0, i = this.data.length; t < i; t++) e.put(this.data[t], 8)
};
var yn = W;
const Cn = j,
    vn = k;

function Z(e) {
    this.mode = Cn.KANJI, this.data = e
}
Z.getBitsLength = function(t) {
    return t * 13
};
Z.prototype.getLength = function() {
    return this.data.length
};
Z.prototype.getBitsLength = function() {
    return Z.getBitsLength(this.data.length)
};
Z.prototype.write = function(e) {
    let t;
    for (t = 0; t < this.data.length; t++) {
        let i = vn.toSJIS(this.data[t]);
        if (i >= 33088 && i <= 40956) i -= 33088;
        else if (i >= 57408 && i <= 60351) i -= 49472;
        else throw new Error("Invalid SJIS character: " + this.data[t] + `
Make sure your charset is UTF-8`);
        i = (i >>> 8 & 255) * 192 + (i & 255), e.put(i, 13)
    }
};
var En = Z;
(function(e) {
    const t = j,
        i = hn,
        o = pn,
        n = yn,
        r = En,
        s = V,
        l = k,
        a = be;

    function u(p) {
        return unescape(encodeURIComponent(p)).length
    }

    function f(p, B, m) {
        const h = [];
        let b;
        for (;
            (b = p.exec(m)) !== null;) h.push({
            data: b[0],
            index: b.index,
            mode: B,
            length: b[0].length
        });
        return h
    }

    function I(p) {
        const B = f(s.NUMERIC, t.NUMERIC, p),
            m = f(s.ALPHANUMERIC, t.ALPHANUMERIC, p);
        let h, b;
        return l.isKanjiModeEnabled() ? (h = f(s.BYTE, t.BYTE, p), b = f(s.KANJI, t.KANJI, p)) : (h = f(s.BYTE_KANJI, t.BYTE, p), b = []), B.concat(m, h, b).sort(function(P, y) {
            return P.index - y.index
        }).map(function(P) {
            return {
                data: P.data,
                mode: P.mode,
                length: P.length
            }
        })
    }

    function C(p, B) {
        switch (B) {
            case t.NUMERIC:
                return i.getBitsLength(p);
            case t.ALPHANUMERIC:
                return o.getBitsLength(p);
            case t.KANJI:
                return r.getBitsLength(p);
            case t.BYTE:
                return n.getBitsLength(p)
        }
    }

    function g(p) {
        return p.reduce(function(B, m) {
            const h = B.length - 1 >= 0 ? B[B.length - 1] : null;
            return h && h.mode === m.mode ? (B[B.length - 1].data += m.data, B) : (B.push(m), B)
        }, [])
    }

    function E(p) {
        const B = [];
        for (let m = 0; m < p.length; m++) {
            const h = p[m];
            switch (h.mode) {
                case t.NUMERIC:
                    B.push([h, {
                        data: h.data,
                        mode: t.ALPHANUMERIC,
                        length: h.length
                    }, {
                        data: h.data,
                        mode: t.BYTE,
                        length: h.length
                    }]);
                    break;
                case t.ALPHANUMERIC:
                    B.push([h, {
                        data: h.data,
                        mode: t.BYTE,
                        length: h.length
                    }]);
                    break;
                case t.KANJI:
                    B.push([h, {
                        data: h.data,
                        mode: t.BYTE,
                        length: u(h.data)
                    }]);
                    break;
                case t.BYTE:
                    B.push([{
                        data: h.data,
                        mode: t.BYTE,
                        length: u(h.data)
                    }])
            }
        }
        return B
    }

    function w(p, B) {
        const m = {},
            h = {
                start: {}
            };
        let b = ["start"];
        for (let _ = 0; _ < p.length; _++) {
            const P = p[_],
                y = [];
            for (let F = 0; F < P.length; F++) {
                const M = P[F],
                    G = "" + _ + F;
                y.push(G), m[G] = {
                    node: M,
                    lastCount: 0
                }, h[G] = {};
                for (let tt = 0; tt < b.length; tt++) {
                    const D = b[tt];
                    m[D] && m[D].node.mode === M.mode ? (h[D][G] = C(m[D].lastCount + M.length, M.mode) - C(m[D].lastCount, M.mode), m[D].lastCount += M.length) : (m[D] && (m[D].lastCount = M.length), h[D][G] = C(M.length, M.mode) + 4 + t.getCharCountIndicator(M.mode, B))
                }
            }
            b = y
        }
        for (let _ = 0; _ < b.length; _++) h[b[_]].end = 0;
        return {
            map: h,
            table: m
        }
    }

    function N(p, B) {
        let m;
        const h = t.getBestModeForData(p);
        if (m = t.from(B, h), m !== t.BYTE && m.bit < h.bit) throw new Error('"' + p + '" cannot be encoded with mode ' + t.toString(m) + `.
 Suggested mode is: ` + t.toString(h));
        switch (m === t.KANJI && !l.isKanjiModeEnabled() && (m = t.BYTE), m) {
            case t.NUMERIC:
                return new i(p);
            case t.ALPHANUMERIC:
                return new o(p);
            case t.KANJI:
                return new r(p);
            case t.BYTE:
                return new n(p)
        }
    }
    e.fromArray = function(B) {
        return B.reduce(function(m, h) {
            return typeof h == "string" ? m.push(N(h, null)) : h.data && m.push(N(h.data, h.mode)), m
        }, [])
    }, e.fromString = function(B, m) {
        const h = I(B, l.isKanjiModeEnabled()),
            b = E(h),
            _ = w(b, m),
            P = a.find_path(_.map, "start", "end"),
            y = [];
        for (let F = 1; F < P.length - 1; F++) y.push(_.table[P[F]].node);
        return e.fromArray(g(y))
    }, e.rawSplit = function(B) {
        return e.fromArray(I(B, l.isKanjiModeEnabled()))
    }
})(ue);
const wt = k,
    Et = ht,
    Bn = nn,
    Tn = on,
    bn = ee,
    An = ne,
    _t = oe,
    It = mt,
    _n = sn,
    gt = se,
    In = le,
    Nn = j,
    Bt = ue;

function Pn(e, t) {
    const i = e.size,
        o = An.getPositions(t);
    for (let n = 0; n < o.length; n++) {
        const r = o[n][0],
            s = o[n][1];
        for (let l = -1; l <= 7; l++)
            if (!(r + l <= -1 || i <= r + l))
                for (let a = -1; a <= 7; a++) s + a <= -1 || i <= s + a || (l >= 0 && l <= 6 && (a === 0 || a === 6) || a >= 0 && a <= 6 && (l === 0 || l === 6) || l >= 2 && l <= 4 && a >= 2 && a <= 4 ? e.set(r + l, s + a, !0, !0) : e.set(r + l, s + a, !1, !0))
    }
}

function Sn(e) {
    const t = e.size;
    for (let i = 8; i < t - 8; i++) {
        const o = i % 2 === 0;
        e.set(i, 6, o, !0), e.set(6, i, o, !0)
    }
}

function Mn(e, t) {
    const i = bn.getPositions(t);
    for (let o = 0; o < i.length; o++) {
        const n = i[o][0],
            r = i[o][1];
        for (let s = -2; s <= 2; s++)
            for (let l = -2; l <= 2; l++) s === -2 || s === 2 || l === -2 || l === 2 || s === 0 && l === 0 ? e.set(n + s, r + l, !0, !0) : e.set(n + s, r + l, !1, !0)
    }
}

function Ln(e, t) {
    const i = e.size,
        o = gt.getEncodedBits(t);
    let n, r, s;
    for (let l = 0; l < 18; l++) n = Math.floor(l / 3), r = l % 3 + i - 8 - 3, s = (o >> l & 1) === 1, e.set(n, r, s, !0), e.set(r, n, s, !0)
}

function Tt(e, t, i) {
    const o = e.size,
        n = In.getEncodedBits(t, i);
    let r, s;
    for (r = 0; r < 15; r++) s = (n >> r & 1) === 1, r < 6 ? e.set(r, 8, s, !0) : r < 8 ? e.set(r + 1, 8, s, !0) : e.set(o - 15 + r, 8, s, !0), r < 8 ? e.set(8, o - r - 1, s, !0) : r < 9 ? e.set(8, 15 - r - 1 + 1, s, !0) : e.set(8, 15 - r - 1, s, !0);
    e.set(o - 8, 8, 1, !0)
}

function Rn(e, t) {
    const i = e.size;
    let o = -1,
        n = i - 1,
        r = 7,
        s = 0;
    for (let l = i - 1; l > 0; l -= 2)
        for (l === 6 && l--;;) {
            for (let a = 0; a < 2; a++)
                if (!e.isReserved(n, l - a)) {
                    let u = !1;
                    s < t.length && (u = (t[s] >>> r & 1) === 1), e.set(n, l - a, u), r--, r === -1 && (s++, r = 7)
                }
            if (n += o, n < 0 || i <= n) {
                n -= o, o = -o;
                break
            }
        }
}

function kn(e, t, i) {
    const o = new Bn;
    i.forEach(function(a) {
        o.put(a.mode.bit, 4), o.put(a.getLength(), Nn.getCharCountIndicator(a.mode, e)), a.write(o)
    });
    const n = wt.getSymbolTotalCodewords(e),
        r = It.getTotalCodewordsCount(e, t),
        s = (n - r) * 8;
    for (o.getLengthInBits() + 4 <= s && o.put(0, 4); o.getLengthInBits() % 8 !== 0;) o.putBit(0);
    const l = (s - o.getLengthInBits()) / 8;
    for (let a = 0; a < l; a++) o.put(a % 2 ? 17 : 236, 8);
    return Dn(o, e, t)
}

function Dn(e, t, i) {
    const o = wt.getSymbolTotalCodewords(t),
        n = It.getTotalCodewordsCount(t, i),
        r = o - n,
        s = It.getBlocksCount(t, i),
        l = o % s,
        a = s - l,
        u = Math.floor(o / s),
        f = Math.floor(r / s),
        I = f + 1,
        C = u - f,
        g = new _n(C);
    let E = 0;
    const w = new Array(s),
        N = new Array(s);
    let p = 0;
    const B = new Uint8Array(e.buffer);
    for (let P = 0; P < s; P++) {
        const y = P < a ? f : I;
        w[P] = B.slice(E, E + y), N[P] = g.encode(w[P]), E += y, p = Math.max(p, y)
    }
    const m = new Uint8Array(o);
    let h = 0,
        b, _;
    for (b = 0; b < p; b++)
        for (_ = 0; _ < s; _++) b < w[_].length && (m[h++] = w[_][b]);
    for (b = 0; b < C; b++)
        for (_ = 0; _ < s; _++) m[h++] = N[_][b];
    return m
}

function Un(e, t, i, o) {
    let n;
    if (Array.isArray(e)) n = Bt.fromArray(e);
    else if (typeof e == "string") {
        let u = t;
        if (!u) {
            const f = Bt.rawSplit(e);
            u = gt.getBestVersionForData(f, i)
        }
        n = Bt.fromString(e, u || 40)
    } else throw new Error("Invalid data");
    const r = gt.getBestVersionForData(n, i);
    if (!r) throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!t) t = r;
    else if (t < r) throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + r + `.
`);
    const s = kn(t, i, n),
        l = wt.getSymbolSize(t),
        a = new Tn(l);
    return Pn(a, t), Sn(a), Mn(a, t), Tt(a, i, 0), t >= 7 && Ln(a, t), Rn(a, s), isNaN(o) && (o = _t.getBestMask(a, Tt.bind(null, a, i))), _t.applyMask(o, a), Tt(a, i, o), {
        modules: a,
        version: t,
        errorCorrectionLevel: i,
        maskPattern: o,
        segments: n
    }
}
Xt.create = function(t, i) {
    if (typeof t > "u" || t === "") throw new Error("No input text");
    let o = Et.M,
        n, r;
    return typeof i < "u" && (o = Et.from(i.errorCorrectionLevel, Et.M), n = gt.from(i.version), r = _t.from(i.maskPattern), i.toSJISFunc && wt.setToSJISFunction(i.toSJISFunc)), Un(t, n, o, r)
};
var de = {},
    Lt = {};
(function(e) {
    function t(i) {
        if (typeof i == "number" && (i = i.toString()), typeof i != "string") throw new Error("Color should be defined as hex string");
        let o = i.slice().replace("#", "").split("");
        if (o.length < 3 || o.length === 5 || o.length > 8) throw new Error("Invalid hex color: " + i);
        (o.length === 3 || o.length === 4) && (o = Array.prototype.concat.apply([], o.map(function(r) {
            return [r, r]
        }))), o.length === 6 && o.push("F", "F");
        const n = parseInt(o.join(""), 16);
        return {
            r: n >> 24 & 255,
            g: n >> 16 & 255,
            b: n >> 8 & 255,
            a: n & 255,
            hex: "#" + o.slice(0, 6).join("")
        }
    }
    e.getOptions = function(o) {
        o || (o = {}), o.color || (o.color = {});
        const n = typeof o.margin > "u" || o.margin === null || o.margin < 0 ? 4 : o.margin,
            r = o.width && o.width >= 21 ? o.width : void 0,
            s = o.scale || 4;
        return {
            width: r,
            scale: r ? 4 : s,
            margin: n,
            color: {
                dark: t(o.color.dark || "#000000ff"),
                light: t(o.color.light || "#ffffffff")
            },
            type: o.type,
            rendererOpts: o.rendererOpts || {}
        }
    }, e.getScale = function(o, n) {
        return n.width && n.width >= o + n.margin * 2 ? n.width / (o + n.margin * 2) : n.scale
    }, e.getImageWidth = function(o, n) {
        const r = e.getScale(o, n);
        return Math.floor((o + n.margin * 2) * r)
    }, e.qrToImageData = function(o, n, r) {
        const s = n.modules.size,
            l = n.modules.data,
            a = e.getScale(s, r),
            u = Math.floor((s + r.margin * 2) * a),
            f = r.margin * a,
            I = [r.color.light, r.color.dark];
        for (let C = 0; C < u; C++)
            for (let g = 0; g < u; g++) {
                let E = (C * u + g) * 4,
                    w = r.color.light;
                if (C >= f && g >= f && C < u - f && g < u - f) {
                    const N = Math.floor((C - f) / a),
                        p = Math.floor((g - f) / a);
                    w = I[l[N * s + p] ? 1 : 0]
                }
                o[E++] = w.r, o[E++] = w.g, o[E++] = w.b, o[E] = w.a
            }
    }
})(Lt);
(function(e) {
    const t = Lt;

    function i(n, r, s) {
        n.clearRect(0, 0, r.width, r.height), r.style || (r.style = {}), r.height = s, r.width = s, r.style.height = s + "px", r.style.width = s + "px"
    }

    function o() {
        try {
            return document.createElement("canvas")
        } catch {
            throw new Error("You need to specify a canvas element")
        }
    }
    e.render = function(r, s, l) {
        let a = l,
            u = s;
        typeof a > "u" && (!s || !s.getContext) && (a = s, s = void 0), s || (u = o()), a = t.getOptions(a);
        const f = t.getImageWidth(r.modules.size, a),
            I = u.getContext("2d"),
            C = I.createImageData(f, f);
        return t.qrToImageData(C.data, r, a), i(I, u, f), I.putImageData(C, 0, 0), u
    }, e.renderToDataURL = function(r, s, l) {
        let a = l;
        typeof a > "u" && (!s || !s.getContext) && (a = s, s = void 0), a || (a = {});
        const u = e.render(r, s, a),
            f = a.type || "image/png",
            I = a.rendererOpts || {};
        return u.toDataURL(f, I.quality)
    }
})(de);
var fe = {};
const Fn = Lt;

function Wt(e, t) {
    const i = e.a / 255,
        o = t + '="' + e.hex + '"';
    return i < 1 ? o + " " + t + '-opacity="' + i.toFixed(2).slice(1) + '"' : o
}

function bt(e, t, i) {
    let o = e + t;
    return typeof i < "u" && (o += " " + i), o
}

function $n(e, t, i) {
    let o = "",
        n = 0,
        r = !1,
        s = 0;
    for (let l = 0; l < e.length; l++) {
        const a = Math.floor(l % t),
            u = Math.floor(l / t);
        !a && !r && (r = !0), e[l] ? (s++, l > 0 && a > 0 && e[l - 1] || (o += r ? bt("M", a + i, .5 + u + i) : bt("m", n, 0), n = 0, r = !1), a + 1 < t && e[l + 1] || (o += bt("h", s), s = 0)) : n++
    }
    return o
}
fe.render = function(t, i, o) {
    const n = Fn.getOptions(i),
        r = t.modules.size,
        s = t.modules.data,
        l = r + n.margin * 2,
        a = n.color.light.a ? "<path " + Wt(n.color.light, "fill") + ' d="M0 0h' + l + "v" + l + 'H0z"/>' : "",
        u = "<path " + Wt(n.color.dark, "stroke") + ' d="' + $n(s, r, n.margin) + '"/>',
        f = 'viewBox="0 0 ' + l + " " + l + '"',
        C = '<svg xmlns="http://www.w3.org/2000/svg" ' + (n.width ? 'width="' + n.width + '" height="' + n.width + '" ' : "") + f + ' shape-rendering="crispEdges">' + a + u + `</svg>
`;
    return typeof o == "function" && o(null, C), C
};
const Vn = tn,
    Nt = Xt,
    ge = de,
    zn = fe;

function Rt(e, t, i, o, n) {
    const r = [].slice.call(arguments, 1),
        s = r.length,
        l = typeof r[s - 1] == "function";
    if (!l && !Vn()) throw new Error("Callback required as last argument");
    if (l) {
        if (s < 2) throw new Error("Too few arguments provided");
        s === 2 ? (n = i, i = t, t = o = void 0) : s === 3 && (t.getContext && typeof n > "u" ? (n = o, o = void 0) : (n = o, o = i, i = t, t = void 0))
    } else {
        if (s < 1) throw new Error("Too few arguments provided");
        return s === 1 ? (i = t, t = o = void 0) : s === 2 && !t.getContext && (o = i, i = t, t = void 0), new Promise(function(a, u) {
            try {
                const f = Nt.create(i, o);
                a(e(f, t, o))
            } catch (f) {
                u(f)
            }
        })
    }
    try {
        const a = Nt.create(i, o);
        n(null, e(a, t, o))
    } catch (a) {
        n(a)
    }
}
ot.create = Nt.create;
ot.toCanvas = Rt.bind(null, ge.render);
ot.toDataURL = Rt.bind(null, ge.renderToDataURL);
ot.toString = Rt.bind(null, function(e, t, i) {
    return zn.render(e, i)
});

function On(e, t) {
    const i = Ae(e),
        o = K("");
    return Zt(i, async n => {
        i.value && _e && (o.value = await ot.toDataURL(n, t))
    }, {
        immediate: !0
    }), o
}
const X = e => (Fe("data-v-9d88a288"), e = e(), $e(), e),
    Hn = {
        class: "x-order pt10 pr15 pl15"
    },
    Kn = {
        key: 0
    },
    Jn = {
        class: "order_info"
    },
    xn = {
        class: "item"
    },
    Yn = {
        class: "amount"
    },
    jn = {
        class: "amount-copy"
    },
    Gn = {
        key: 0,
        class: "discount"
    },
    qn = {
        class: "timeout"
    },
    Qn = {
        class: "x-title"
    },
    Wn = X(() => c("span", null, null, -1)),
    Zn = {
        class: "x-order-pay x-row x-flex-warp"
    },
    Xn = ["onClick"],
    to = {
        class: "x-row x-row-middle-center"
    },
    eo = ["src"],
    no = {
        class: "name"
    },
    oo = {
        class: "x-title"
    },
    ro = X(() => c("span", null, null, -1)),
    io = {
        class: "qrcode mb8"
    },
    so = {
        class: "qrimg"
    },
    ao = {
        key: 0,
        class: "utr-copy"
    },
    lo = {
        class: "x-tc mt8"
    },
    co = {
        class: "x-tc mt8 mb16"
    },
    uo = X(() => c("p", {
        class: "x-tc mt8 mb16"
    }, "3. We support all upi", -1)),
    fo = {
        class: "x-title mt8"
    },
    go = X(() => c("span", null, null, -1)),
    ho = {
        class: "transfro_tip"
    },
    mo = {
        key: 1,
        class: "x-order-food"
    },
    po = {
        key: 2,
        class: "x-row x-column x-row-middle x-tc expired"
    },
    wo = X(() => c("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "72",
        height: "72",
        viewBox: "0 0 72 72",
        fill: "none"
    }, [c("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M36 6.96774C19.9659 6.96774 6.96774 19.9659 6.96774 36C6.96774 52.0341 19.9659 65.0323 36 65.0323C52.0341 65.0323 65.0323 52.0341 65.0323 36C65.0323 19.9659 52.0341 6.96774 36 6.96774ZM0 36C0 16.1177 16.1177 0 36 0C55.8822 0 72 16.1177 72 36C72 55.8822 55.8822 72 36 72C16.1177 72 0 55.8822 0 36ZM36 40.9268L23.6834 53.2435L18.7564 48.3165L31.0731 35.9999L18.7565 23.6834L23.6835 18.7564L36 31.073L48.3165 18.7564L53.2435 23.6834L40.9269 35.9999L53.2436 48.3165L48.3166 53.2435L36 40.9268Z",
        fill: "var(--main-color)"
    })], -1)),
    yo = {
        class: "mt16 txt"
    },
    Co = {
        key: 3,
        class: "x-row x-column x-row-middle x-tc submit-complete"
    },
    vo = X(() => c("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "72",
        height: "72",
        viewBox: "0 0 72 72",
        fill: "none"
    }, [c("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M36 6.96774C19.9659 6.96774 6.96774 19.9659 6.96774 36C6.96774 52.0341 19.9659 65.0323 36 65.0323C52.0341 65.0323 65.0323 52.0341 65.0323 36C65.0323 19.9659 52.0341 6.96774 36 6.96774ZM0 36C0 16.1177 16.1177 0 36 0C55.8822 0 72 16.1177 72 36C72 55.8822 55.8822 72 36 72C16.1177 72 0 55.8822 0 36Z",
        fill: "#F6B02C"
    }), c("path", {
        d: "M48.5108 48.7305L35.1348 37V16",
        stroke: "#F6B02C",
        "stroke-width": "7"
    })], -1)),
    Eo = {
        class: "weight"
    },
    Bo = {
        class: "x-order-reason pr16 pb16 pl16 pt16"
    },
    To = {
        class: "title mb16 x-row x-row-middle-center"
    },
    bo = {
        class: "pl25 mt10"
    },
    Ao = ["placeholder"],
    _o = {
        class: "arupi"
    },
    Io = {
        class: "title1"
    },
    No = {
        class: "title2"
    },
    Po = {
        class: "arupi"
    },
    So = {
        class: "title1"
    },
    Mo = {
        class: "title2"
    },
    Lo = {
        class: "button"
    },
    Ro = Ie({
        __name: "index",
        setup(e) {
            const {
                t
            } = Ne(), i = K(!1), o = Pe(), n = Se(), {
                handleOpen: r
            } = He({
                type: 3
            }), {
                startFun: s,
                stopFun: l,
                pageData: a
            } = Ke(), {
                pageView: u,
                pageLeve: f,
                pageClick: I
            } = Je(), C = K(!1), g = K(3), E = K(), w = $t({
                checked: -1,
                text: ""
            }), N = K(!1), p = K([]), B = d => {
                d.target.value && (w.checked = -1)
            }, m = d => {
                d > -1 && (w.text = "")
            }, h = [{
                name: "Paytm",
                icon: "icon/Paytm",
                id: 1,
                url: "paytmmp://cash_wallet",
                desc: "Wake up support"
            }], b = K(""), _ = Me(""), P = On(_, {
                margin: 0,
                width: 185,
                errorCorrectionLevel: "H",
                quality: 1
            }), y = $t({
                info: {
                    merchantCode: "",
                    merchantName: "",
                    paymentExpireTime: 0,
                    amount: 0,
                    merchantOrder: "",
                    platformOrder: "",
                    buyOrderNo: "",
                    sellOrderNo: "",
                    chOrderNo: "",
                    createTime: "",
                    memberId: "",
                    externalMemberId: "",
                    returnUrl: "",
                    orderStatus: "",
                    upiId: "",
                    utr: "",
                    hideUpiCopyButton: 1,
                    randomCode: "",
                    randomAmount: 0
                },
                type: 0
            }), F = lt(() => y.info.utr ? y.info.utr : a.info.utr), M = lt(() => !!(y.info.utr || a.info.utr)), G = K("");
            Zt(F, d => {
                G.value = d
            });
            const {
                pause: tt,
                resume: D
            } = Le(() => {
                y.info.paymentExpireTime <= 0 ? (kt(), l(), tt()) : y.info.paymentExpireTime -= 1
            }, 1e3, {
                immediate: !1,
                immediateCallback: !1
            }), he = async () => {
                const {
                    code: d,
                    data: v
                } = await xe({});
                d === "1" && (p.value = v)
            }, yt = lt(() => y.info.amount ? y.info.amount - y.info.randomAmount : 0), kt = async () => {
                const d = n.query.type,
                    {
                        code: v,
                        data: L
                    } = await Ye();
                if (v === "1") {
                    y.type = d ? 4 : 0;
                    const S = Xe(L);
                    y.info = S, S.orderStatus === "2" ? o.replace("/Payment") : S.orderStatus === "3" && o.replace("/Fail"), await Ue(), _.value = "upi://pay?pa=" + S.upiId + "&am=" + yt.value + "&cu=INR&tn=" + S.tid + "&notes=" + S.tid + "&transactionDescription=" + S.tid + "&tid=" + S.tid + "&tr=" + S.tid, D(), s("", 0), s("", 1)
                } else y.type = 1, i.value = !1
            };

            function me() {
                const {
                    upiId: d,
                    tid: v
                } = y.info;
                try {
                    const L = {
                            contact: {
                                type: "VPA",
                                vpa: d,
                                cbsName: "",
                                nickName: ""
                            },
                            p2pPaymentCheckoutParams: {
                                checkoutType: "DEFAULT",
                                disableViewHistory: !1,
                                initialAmount: yt.value * 100,
                                isByDefaultKnownContact: !1,
                                note: v,
                                shouldShowMaskedNumber: !1,
                                shouldShowUnsavedContactBanner: !0,
                                showKeyboard: !1
                            }
                        },
                        S = btoa(JSON.stringify(L));
                    We();
                    const J = `phonepe://native?data=${S}&id=p2ppayment`;
                    xt() ? Yt(J) : jt() ? Gt("recharge", {
                        url: J,
                        recharegeName: "Arupi"
                    }) : window.location.href = J
                } catch (L) {
                    console.error("PhonePe Deeplink 测试出错:", L)
                }
            }
            const Dt = d => {
                    var L;
                    let v = d.url;
                    d.url.startsWith("paytmmp://cash_wallet") ? (v += `?featuretype=money_transfer&pa=${y.info.upiId}&am=${yt.value}&cu=INR&tn=${((L=y.info)==null?void 0:L.tid)||""}`, I(1), xt() ? Yt(v) : jt() ? Gt("recharge", {
                        url: v,
                        recharegeName: "Arupi"
                    }) : window.location.href = v) : (y.info.isPhonepeWakeUp === 1 && me(), I(2))
                },
                pe = () => {
                    C.value = !0, clearInterval(E.value), E.value = null, g.value = 3, E.value = setInterval(() => {
                        g.value -= 1
                    }, 1e3), setTimeout(() => {
                        clearInterval(E.value), E.value = null, C.value = !1, Dt(h[0])
                    }, 3e3)
                },
                it = Re(async () => {
                    const d = await je({});
                    d.code === "1" ? (y.type = 3, N.value = !1, Ot(t("SubmittedS")), setTimeout(() => {
                        st()
                    }, 1e3)) : Ht(d.msg)
                }, 3e3),
                we = async () => {
                    var S, J;
                    const {
                        checked: d,
                        text: v
                    } = w;
                    if (d === -1 && !v) return Ht(t("addCancelDes"));
                    (await Qe({
                        reason: d > -1 ? (S = p.value[d]) == null ? void 0 : S.reason : w.text,
                        reasonId: d > -1 ? (J = p.value[d]) == null ? void 0 : J.id : null
                    })).code === "1" && (i.value = !1, Ot(t("cancelSuccess")), setTimeout(() => {
                        o.push({
                            name: "Recharge"
                        })
                    }, 1e3))
                },
                ye = d => {
                    const [v, L] = d.split("@");
                    return "*".repeat(v.length) + "@" + L
                },
                Ce = lt(() => y.info.amount < 2e3 ? !1 : y.info.hideUpiCopyButton == 0);

            function st() {
                o.push({
                    name: "Recharge"
                })
            }
            return ke(() => {
                kt(), he(), setTimeout(() => {
                    u("order")
                }, 1500)
            }), De(() => {
                f("order")
            }), (d, v) => {
                const L = z("NavBar"),
                    S = z("svg-icon"),
                    J = z("van-loading"),
                    ve = z("van-image"),
                    Ut = z("van-button"),
                    Ee = z("van-radio"),
                    Be = z("van-radio-group"),
                    Te = z("van-popup"),
                    Ft = z("van-dialog");
                return $(), O("div", Hn, [U(L, {
                    title: "ArUpiPay",
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: st
                }, {
                    right: H(() => [c("div", {
                        class: "sever x-row x-row-between x-row-middle-center",
                        onClick: v[0] || (v[0] = (...A) => R(r) && R(r)(...A))
                    }, T(d.$t("customerService")), 1)]),
                    _: 1
                }), y.type === 0 ? ($(), O("div", Kn, [c("div", Jn, [c("div", xn, [c("span", Yn, [ct(T(R(Kt)((y.info.amount || 0) - y.info.randomAmount)) + " ", 1), c("div", jn, [U(S, {
                    onClick: v[1] || (v[1] = A => R(Jt)(y.info.amount)),
                    name: "copy"
                })]), y.info.randomAmount && y.info.randomAmount > 0 ? ($(), O("div", Gn, T(d.$t("discountB")) + " " + T(R(Kt)(y.info.randomAmount || 0)), 1)) : x("v-if", !0)]), c("div", qn, [c("span", null, T(R(Ge)(y.info.paymentExpireTime || 0)), 1)])])]), c("div", null, [c("div", Qn, [Wn, c("p", null, T(d.$t("choosePay")), 1)]), c("div", Zn, [($(), O(Vt, null, zt(h, (A, at) => c("div", {
                    class: Ct(["item", {
                        [A.name]: !0
                    }]),
                    key: at,
                    onClick: Do => A.name === "Paytm" ? pe() : Dt(A)
                }, [c("div", to, [c("img", {
                    class: "img",
                    src: R(qe)(A.icon, "svg")
                }, null, 8, eo), c("p", no, T(A.name), 1)]), c("p", null, T(A.desc), 1)], 10, Xn)), 64))])]), c("div", {
                    class: Ct({
                        order_active: b.value === "PhonePe"
                    })
                }, [c("div", null, [c("div", oo, [ro, c("p", null, T(d.$t("scanPay")), 1)]), c("div", io, [c("div", null, [c("div", so, [U(ve, {
                    src: R(P),
                    class: "qrc",
                    id: "canvasDom"
                }, {
                    loading: H(() => [U(J, {
                        type: "spinner",
                        size: "20"
                    })]),
                    _: 1
                }, 8, ["src"])]), Ce.value ? ($(), O("div", ao, [c("span", null, T(ye(y.info.upiId)), 1), U(S, {
                    onClick: v[2] || (v[2] = A => R(Jt)(y.info.upiId)),
                    name: "copy",
                    class: "copy-icon"
                })])) : x("v-if", !0), c("h3", lo, "1." + T(d.$t("scanPayTip")), 1), c("p", co, "2." + T(d.$t("deviceQR")) + ".", 1), uo])])])], 2), c("div", fo, [go, c("p", null, T(d.$t("importantReminder")) + "：", 1)]), c("div", ho, [c("p", null, "1." + T(d.$t("sameLink")), 1), c("p", null, "2." + T(d.$t("paytmUp")), 1)])])) : x("v-if", !0), x(" 取消和提交 "), [0, 4].includes(y.type) && !M.value ? ($(), O("div", mo, [c("div", {
                    class: "cancel",
                    onClick: v[3] || (v[3] = () => {
                        if (b.value) {
                            b.value = "";
                            return
                        }
                        N.value = !0
                    })
                }, T(b.value === "Paytm" ? d.$t("withdrawDialogDesc6") : d.$t("cancel")), 1), c("div", {
                    class: Ct(["submit", (M.value, "active")]),
                    onClick: v[4] || (v[4] = (...A) => R(it) && R(it)(...A))
                }, T(d.$t("submit")), 3)])) : x("v-if", !0), y.type == 1 ? ($(), O("div", po, [wo, c("p", yo, T(d.$t("PaymentExpired")), 1), U(Ut, {
                    round: "",
                    block: "",
                    type: "primary",
                    class: "x-btn btn mt40",
                    onClick: st
                }, {
                    default: H(() => [ct(T(d.$t("returnMerchant")), 1)]),
                    _: 1
                })])) : x("v-if", !0), y.type == 3 ? ($(), O("div", Co, [vo, c("p", Eo, T(d.$t("submitSuccessfully")), 1), c("p", null, T(d.$t("untilConfirm")), 1), U(Ut, {
                    round: "",
                    block: "",
                    type: "primary",
                    class: "x-btn btn mt40",
                    onClick: st
                }, {
                    default: H(() => [ct(T(d.$t("complete")), 1)]),
                    _: 1
                })])) : x("v-if", !0), U(Te, {
                    position: "bottom",
                    show: i.value,
                    "onUpdate:show": v[7] || (v[7] = A => i.value = A)
                }, {
                    default: H(() => [c("div", Bo, [c("div", To, T(d.$t("cancelOrder")), 1), U(Be, {
                        "icon-size": "16px",
                        modelValue: w.checked,
                        "onUpdate:modelValue": v[5] || (v[5] = A => w.checked = A),
                        "checked-color": "#EE4D4D",
                        onChange: m
                    }, {
                        default: H(() => [($(!0), O(Vt, null, zt(p.value, (A, at) => ($(), Ve(Ee, {
                            name: at,
                            class: "item",
                            key: at
                        }, {
                            default: H(() => [ct(T(A.reason), 1)]),
                            _: 2
                        }, 1032, ["name"]))), 128)), x(` <van-radio name="2" class="item">UPI账号错误</van-radio>
                            <van-radio name="3" class="item">银行系统维护</van-radio>
                            <van-radio name="4" class="item">其他</van-radio> `)]),
                        _: 1
                    }, 8, ["modelValue"]), c("div", bo, [ze(c("textarea", {
                        class: "row",
                        "onUpdate:modelValue": v[6] || (v[6] = A => w.text = A),
                        rows: "4",
                        placeholder: d.$t("sellTip18"),
                        onInput: B
                    }, null, 40, Ao), [
                        [Oe, w.text]
                    ])]), c("div", {
                        class: "btn x-row x-row-middle-center",
                        onClick: we
                    }, T(d.$t("confirmCancel")), 1)])]),
                    _: 1
                }, 8, ["show"]), U(Ft, {
                    class: "arupi-dialog",
                    closeOnClickOverlay: !1,
                    show: C.value,
                    "onUpdate:show": v[8] || (v[8] = A => C.value = A),
                    "show-confirm-button": !1,
                    width: 327
                }, {
                    default: H(() => [c("div", _o, [c("div", Io, T(d.$t("tips")), 1), c("div", No, T(d.$t("safetyTip")), 1), c("p", null, T(g.value) + "S", 1)])]),
                    _: 1
                }, 8, ["show"]), U(Ft, {
                    class: "arupi-dialog",
                    closeOnClickOverlay: !1,
                    show: N.value,
                    "onUpdate:show": v[11] || (v[11] = A => N.value = A),
                    "show-confirm-button": !1,
                    width: 327
                }, {
                    default: H(() => [c("div", Po, [c("div", So, T(d.$t("cancelDeal")), 1), c("div", Mo, T(d.$t("paymeConfirm")), 1), c("div", Lo, [c("div", {
                        class: "clance",
                        onClick: v[9] || (v[9] = () => {
                            w.checked = -1, w.text = "", i.value = !0, N.value = !1
                        })
                    }, T(d.$t("confirmCancel")), 1), c("div", {
                        class: "goBuy",
                        onClick: v[10] || (v[10] = (...A) => R(it) && R(it)(...A))
                    }, T(d.$t("payme")), 1)])])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const ko = Ze(Ro, [
        ["__scopeId", "data-v-9d88a288"],
        ["__file", "/var/lib/jenkins/workspace/AR062-Pages-india-diuwin/src/views/arupi/arupi_v2/index.vue"]
    ]),
    Vo = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ko
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    ot as b, Vo as i, On as u
};