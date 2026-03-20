import { SourceFile } from "ts-morph";
declare function transformMuiComponent(source: SourceFile, data: {
    componentName: string;
    docblock?: string;
    defaultPropNames?: string[];
    selfPropNames?: string[];
}): void;
export default transformMuiComponent;
//# sourceMappingURL=transformMuiComponent.d.ts.map