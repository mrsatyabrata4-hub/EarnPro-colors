import {
    aP as t,
    aQ as d,
    aR as n,
    aS as o
} from "./common.modules-2b973f29.js";

function y(c, r = "c4d9e1b54a0c4d3681b98d3f54c0a8e7") {
    try {
        const e = t.parse(r),
            a = d.decrypt(c, e, {
                mode: n,
                padding: o
            }).toString(t);
        if (a) return JSON.parse(a)
    } catch {
        return null
    }
}
export {
    y as a
};