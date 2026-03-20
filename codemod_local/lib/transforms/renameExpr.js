import getParentExpr from "../utils/getParentExpr.js";
export default function renameExpr(node, text, importDeclaration) {
    const expr = getParentExpr(node);
    if (importDeclaration) {
        if ("namespaceImport" in importDeclaration) {
            expr.replaceWithText(`${importDeclaration.namespaceImport}.${text}`);
        }
        else if ("namespaceNamedImport" in importDeclaration) {
            expr.replaceWithText(`${importDeclaration.namespaceNamedImport}.${text}`);
        }
        else if ("namedImport" in importDeclaration) {
            expr.replaceWithText(`${text}`);
        }
        node.getSourceFile().addImportDeclaration({
            moduleSpecifier: importDeclaration.moduleSpecifier,
            ...("namespaceImport" in importDeclaration && {
                namespaceImport: importDeclaration.namespaceImport,
            }),
            ...("namespaceNamedImport" in importDeclaration && {
                namespaceImport: importDeclaration.namespaceNamedImport,
            }),
            ...("namedImport" in importDeclaration && {
                namedImports: [importDeclaration.namedImport],
            }),
        });
    }
    else {
        expr.replaceWithText(text);
    }
}
