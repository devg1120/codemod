import renameExpr from "./renameExpr.js";
export default function replaceReactNode(node) {
    renameExpr(node, "JSXElement", {
        moduleSpecifier: "solid-js",
        namedImport: "JSXElement",
    });
}
