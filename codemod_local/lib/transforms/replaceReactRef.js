import renameExpr from "./renameExpr.js";
export default function replaceReactRef(node) {
    renameExpr(node, "Ref", {
        moduleSpecifier: "@suid/types",
        namespaceImport: "ST",
    });
}
