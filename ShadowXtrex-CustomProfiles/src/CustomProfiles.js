"use strict";
/*
 * author: ShadowXtrex,
 * Version: 394.0.1
 * Date: 29/07/2024
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.mod = void 0;
const jsonc_1 = require("C:/snapshot/project/node_modules/jsonc");
// Changes
const ProfileInternalChanges_1 = require("./Core/ProfileInternalChanges");
const GammaContainer_1 = require("./Core/GammaContainer");
const path_1 = __importDefault(require("path"));
class CustomProfiles {
    logger;
    vfs;
    postDBLoad(container) {
        this.logger = container.resolve("WinstonLogger");
        this.vfs = container.resolve("VFS");
        const accountExtras = new ProfileInternalChanges_1.ProfileInternalChanges;
        const gammaContainer = new GammaContainer_1.GammaContainer;
        // eslint-disable-next-line @typescript-eslint/naming-convention
        const config = jsonc_1.jsonc.parse(this.vfs.readFile(path_1.default.resolve(__dirname, "../config/config.jsonc")));
        // Extras
        if (config.tassorts) {
            accountExtras.trader_assorts(container);
        }
        else {
            this.logger.warning("Assort changes disabled.");
        }
        if (config.unheard) {
            accountExtras.char_pockets(container);
        }
        else {
            this.logger.warning("Unheard pockets disabled.");
        }
        if (config.eod) {
            gammaContainer.eodContainer(container);
        }
        else {
            this.logger.warning("Container Changes: EOD disabled");
        }
        if (config.tue) {
            gammaContainer.tueContainer(container);
        }
        else {
            this.logger.warning("Container Changes: TUE disabled");
        }
    }
}
exports.mod = new CustomProfiles();
//# sourceMappingURL=CustomProfiles.js.map