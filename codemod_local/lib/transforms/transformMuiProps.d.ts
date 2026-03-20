import { SourceFile } from "ts-morph";
declare function transformMuiProps(source: SourceFile, componentName: string): {
    docblock: string | undefined;
    selfPropNames: string[];
    defaultPropNames: string[];
};
export default transformMuiProps;
//# sourceMappingURL=transformMuiProps.d.ts.map