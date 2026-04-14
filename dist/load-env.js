"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadAppEnv = loadAppEnv;
const dotenv_1 = require("dotenv");
const fs_1 = require("fs");
const path_1 = require("path");
const env_paths_1 = require("./env-paths");
let didLoad = false;
function loadAppEnv() {
    if (didLoad)
        return;
    didLoad = true;
    const root = (0, env_paths_1.getProjectRoot)();
    const base = (0, path_1.join)(root, '.env');
    const envName = process.env.NODE_ENV || 'development';
    const envSpecific = (0, path_1.join)(root, `.env.${envName}`);
    if ((0, fs_1.existsSync)(base)) {
        (0, dotenv_1.config)({ path: base });
    }
    if ((0, fs_1.existsSync)(envSpecific)) {
        (0, dotenv_1.config)({ path: envSpecific, override: true });
    }
}
loadAppEnv();
//# sourceMappingURL=load-env.js.map