import { Identifier } from "ts-morph";
export default function renameExpr(node: Identifier, text: string, importDeclaration?: {
    moduleSpecifier: string;
} & ({
    namespaceImport: string;
} | {
    namespaceNamedImport: string;
} | {
    namedImport: string;
})): void;
//# sourceMappingURL=renameExpr.d.ts.map