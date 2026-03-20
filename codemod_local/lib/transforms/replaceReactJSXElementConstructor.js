import renameExpr from "./renameExpr.js";
export default function replaceReactJSXElementConstructor(node) {
    renameExpr(node, "Component", {
        moduleSpecifier: "solid-js",
        namedImport: "Component",
    });
}
