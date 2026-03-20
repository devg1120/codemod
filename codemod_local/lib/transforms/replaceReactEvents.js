import renameExpr from "./renameExpr.js";
export default function replaceReactEvents(node) {
    const name = node.getText();
    if (name === "ChangeEvent") {
        renameExpr(node, name, {
            moduleSpecifier: "@suid/types",
            namespaceImport: "ST",
        });
    }
    else {
        renameExpr(node, name);
    }
}
