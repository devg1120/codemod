import renameExpr from "./renameExpr.js";
export default function replaceReactContext(node) {
    renameExpr(node, "Context", {
        moduleSpecifier: "solid-js",
        namedImport: "Context",
    });
}
