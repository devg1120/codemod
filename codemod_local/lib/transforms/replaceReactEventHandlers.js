import renameExpr from "./renameExpr.js";
export default function replaceReactEventHandlers(node) {
    const name = node.getText();
    renameExpr(node, name, {
        moduleSpecifier: "@suid/types",
        namespaceImport: "ST",
    });
}
