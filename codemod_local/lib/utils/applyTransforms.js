import createProject from "./createProject.js";
import getReplacePatterns from "./getReplacePatterns.js";
export default function applyTransforms(input, transforms, project) {
    if (!project)
        project = createProject();
    const fileMap = (typeof input === "string" ? { "file.tsx": input } : input);
    const sourceFiles = {};
    for (const path in fileMap) {
        sourceFiles[path] = project.createSourceFile(path, fileMap[path], {
            overwrite: true,
        });
    }
    const result = {};
    for (const path in sourceFiles) {
        const sourceFile = sourceFiles[path];
        for (const transform of transforms)
            transform(sourceFile);
        const replaceTextPatterns = getReplacePatterns(sourceFile) || {};
        sourceFile.formatText();
        let sourceText = sourceFile.getText();
        for (const [pattern, text] of Object.entries(replaceTextPatterns)) {
            sourceText = sourceText.replaceAll(pattern, text);
        }
        result[path] = sourceText;
    }
    if (typeof input === "string")
        return Object.values(result)[0];
    return result;
}
