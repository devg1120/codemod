import renameExpr from "./renameExpr.js";
export default function replaceReactUseContext(node) {
    renameExpr(node, "useContext", {
        moduleSpecifier: "solid-js",
        namedImport: "useContext",
    });
}
