/*
 * author: ShadowXtrex,
 * Version: 393.1.1
 * Date: 20/07/2024
*/

//Dependencies
import { DependencyContainer } from "tsyringe";
//Loaders
import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
//Utils
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { VFS } from "@spt/utils/VFS";
import { jsonc } from "jsonc";

import { CustomProfile_Loader } from "./Profiles";
import { ProfileChanges } from "./ProfileChanges";
import { GammaContainer } from "./GammaContainer";

import path from "path";

class CustomProfiles implements IPostDBLoadMod
{
    private modInfo = require("../package.json");
    private logger: ILogger;
    private vfs: VFS;
    public postDBLoad(container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.vfs = container.resolve<VFS>("VFS");

        const profileLoader = new CustomProfile_Loader;        
        const accountExtras  = new ProfileChanges;
        const gammaContainer = new GammaContainer;

        // eslint-disable-next-line @typescript-eslint/naming-convention
        const Extras = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));
        
        // Custom Profiles loader
        this.logger.info("Loading CustomProfiles database")
        profileLoader.loader(container);

        // Extras
        if (typeof Extras.ProfileChanges.tassorts === "boolean")
        {
            if (Extras.ProfileChanges.tassorts === true)
            {
                accountExtras.trader_assorts(container);
            }
        }
        if (typeof Extras.ProfileChanges.unheard === "boolean")
        {
            if (Extras.ProfileChanges.unheard === true)
            {
                accountExtras.char_pockets(container);
            }
        }

        if (typeof Extras.GammaChanges.Enabled === "boolean")
        {
            if (Extras.GammaChanges.Enabled === true)
            {
                if (typeof Extras.GammaChanges.eod === "boolean")
                {
                    if (Extras.GammaChanges.eod === true)
                    {
                        gammaContainer.eodContainer(container)
                    }
                }
                if (typeof Extras.GammaChanges.tue === "boolean")
                {
                    if (Extras.GammaChanges.tue === true)
                    {
                        gammaContainer.tueContainer(container)
                    }
                }
                
            }
        }
    }
}
module.exports = { mod: new CustomProfiles }