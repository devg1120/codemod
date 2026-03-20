import replaceReactUseEffect from "./replaceReactUseEffect.js";
export default function replaceReactUseLayoutEffect(node, options = {}) {
    return replaceReactUseEffect(node, {
        ...options,
        functionName: "createRenderEffect",
    });
}
