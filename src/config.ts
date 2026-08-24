import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CONFIG_DIR_NAME, getAgentDir } from "@earendil-works/pi-coding-agent";

export const DefaultAutoCompactionThresholdPercent = 50;

export interface PiContextConfig {
    autoCompactionThresholdPercent: number;
}

const applyConfig = (threshold: number, path: string): number => {
    if (!existsSync(path)) return threshold;

    try {
        const value = JSON.parse(readFileSync(path, "utf8")).autoCompactionThresholdPercent;
        if (value === undefined) return threshold;
        if (typeof value !== "number" || !Number.isFinite(value) || value <= 0 || value > 100) {
            throw new Error("autoCompactionThresholdPercent must be a number greater than 0 and at most 100");
        }
        return value;
    } catch (error) {
        console.error(`Warning: Could not load pi-context config from ${path}: ${error}`);
        return threshold;
    }
};

export const loadPiContextConfig = (cwd?: string, projectTrusted = false): PiContextConfig => {
    let threshold = applyConfig(
        DefaultAutoCompactionThresholdPercent,
        join(getAgentDir(), "pi-context.json"),
    );
    if (cwd && projectTrusted) {
        threshold = applyConfig(threshold, join(cwd, CONFIG_DIR_NAME, "pi-context.json"));
    }
    return { autoCompactionThresholdPercent: threshold };
};
