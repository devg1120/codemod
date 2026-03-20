export declare function muiSourcePath(version: string): string;
export declare function safeStat(path: string): Promise<import("node:fs").Stats | undefined>;
export default function mui2suid(options: {
    version: string;
    packageName: string;
    name: string;
    print?: boolean;
    out?: string | true;
    filters?: string[];
}): Promise<Record<string, string>>;
//# sourceMappingURL=mui2suid.d.ts.map