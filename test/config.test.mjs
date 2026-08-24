import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { DefaultAutoCompactionThresholdPercent, loadPiContextConfig } from "../dist/config.js";

test("trusted project config overrides the global/default threshold", () => {
    const cwd = join(tmpdir(), `pi-context-config-${process.pid}-${Date.now()}`);
    mkdirSync(join(cwd, ".pi"), { recursive: true });
    writeFileSync(join(cwd, ".pi", "pi-context.json"), JSON.stringify({
        autoCompactionThresholdPercent: 73,
    }));

    assert.equal(DefaultAutoCompactionThresholdPercent, 50);
    assert.notEqual(loadPiContextConfig(cwd, false).autoCompactionThresholdPercent, 73);
    assert.equal(loadPiContextConfig(cwd, true).autoCompactionThresholdPercent, 73);
});
