import { Project, SourceFile } from "ts-morph";
type Transform = (sourceFile: SourceFile) => any;
export default function applyTransforms(input: string, transforms: Transform[], project?: Project): string;
export default function applyTransforms(input: Record<string, string>, transforms: Transform[], project?: Project): Record<string, string>;
export {};
//# sourceMappingURL=applyTransforms.d.ts.map