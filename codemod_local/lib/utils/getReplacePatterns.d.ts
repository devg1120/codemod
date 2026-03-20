import { SourceFile } from "ts-morph";
export type NewSourceFile = SourceFile & {
    __replacePatterns?: Record<string, string>;
};
export default function getReplacePatterns(source: SourceFile): Record<string, string> | undefined;
//# sourceMappingURL=getReplacePatterns.d.ts.map