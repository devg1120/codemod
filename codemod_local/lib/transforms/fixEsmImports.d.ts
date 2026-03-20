import { SourceFile } from "ts-morph";
export default function fixEsmImports(source: SourceFile, options: {
    sourcePath?: string;
    onImport?: (old: string, next: string | undefined) => false | void | string;
    dryRun?: boolean;
}): Promise<void>;
//# sourceMappingURL=fixEsmImports.d.ts.map