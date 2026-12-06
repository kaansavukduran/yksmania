import type { Plugin } from "vite";

export function contentSplit(options?: { root?: string }): Plugin;
export function learningImports(file: string): Map<string, string[]>;
