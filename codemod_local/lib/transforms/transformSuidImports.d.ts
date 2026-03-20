import type { SourceFile } from "ts-morph";
export default function transformSuidImports(source: SourceFile, options: {
    format: "named";
    onImport?: (moduleSpecifier: string) => false | void;
    dryRun?: boolean;
}): Promise<void>;
//# sourceMappingURL=transformSuidImports.d.ts.map