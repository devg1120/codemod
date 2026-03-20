export default function addReplacePattern(source, searchValue, replaceValue) {
    const object = source;
    if (!object.__replacePatterns)
        object.__replacePatterns = {};
    object.__replacePatterns[searchValue] = replaceValue;
}
