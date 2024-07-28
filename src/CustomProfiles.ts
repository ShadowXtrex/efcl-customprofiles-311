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

//Profiles
import { SOF5Base } from "./Profiles/01_SOF5B";
import { SOF5Plus } from "./Profiles/02_SOF5P";
import { SOF5Unheard } from "./Profiles/03_SOF5U";
import { SOF5Merged } from "./Profiles/07_SOF5M";

import { SOF7Base } from "./Profiles/10_SOF7B";
import { SOF7Plus } from "./Profiles/11_SOF7P";
import { SOF7Unheard } from "./Profiles/12_SOF7U"
import { SOF7Merged } from "./Profiles/17_SOF7M";

import { GigaChad } from "./Profiles/20_Gigachad";
import { Worse } from "./Profiles/21_WorseThan";

import { Tabi } from "./Profiles/25_Custom_Tabi"
import { InTheRock } from "./Profiles/26_Custom_InTheRock";
import { TASBot } from "./Profiles/28_Custom_TASBot";

import { MissingFika } from "./Profiles/27_MissingFika";

// Other Changes
import { ProfileChanges } from "./Extras/ProfileChanges";
import { GammaContainer } from "./Extras/GammaContainer";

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

        const contentSOF5  = new SOF5Base; 
        const contentSOF5P = new SOF5Plus;
        const contentSOF5U = new SOF5Unheard;
        const contentSOF5M = new SOF5Merged;
        
        const contentSOF7  = new SOF7Base;
        const contentSOF7P = new SOF7Plus;
        const contentSOF7U = new SOF7Unheard;
        const contentSOF7M = new SOF7Merged;
        
        const contentGCD = new GigaChad;
        const contentWTN = new Worse;

        const contentTabi   = new Tabi;
        const contentITR    = new InTheRock;
        const contentTASBot = new TASBot;

        const missingProfiles = new MissingFika;
        
        const accountExtras  = new ProfileChanges;
        const gammaContainer = new GammaContainer;

        // eslint-disable-next-line @typescript-eslint/naming-convention
        const { Profiles, Extras } = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));
        // SOF5
        if (typeof Profiles.sof5Profiles.sof5b === "boolean")
        {
            if (Profiles.sof5Profiles.sof5b === true)
            {
                contentSOF5.sof5bProfile(container);
            }
        }
        if (typeof Profiles.sof5Profiles.sof5p === "boolean")
        {
            if (Profiles.sof5Profiles.sof5p === true)
            {
                contentSOF5P.sof5pProfile(container);
            }
        }
        if (typeof Profiles.sof5Profiles.sof5u === "boolean")
        {
            if (Profiles.sof5Profiles.sof5u === true)
            {
                contentSOF5U.sof5uProfile(container);
            }
        }  
        if (typeof Profiles.sof5Profiles.sof5m === "boolean")
        {
            if (Profiles.sof5Profiles.sof5m === true)
            {
                contentSOF5M.sof5mProfile(container);
            }
        }
        
        // SOF7
        if (typeof Profiles.sof7Profiles.sof7b === "boolean")
        {
            if (Profiles.sof7Profiles.sof7b === true)
            {
                contentSOF7.sof7bProfile(container);
            }
        }
        if (typeof Profiles.sof7Profiles.sof7p === "boolean")
        {
            if (Profiles.sof7Profiles.sof7p === true)
            {
                contentSOF7P.sof7pProfile(container);
            }
        }
        if (typeof Profiles.sof7Profiles.sof7u === "boolean")
        {
            if (Profiles.sof7Profiles.sof7u === true)
            {
                contentSOF7U.sof7uProfile(container);
            }
        }
        if (typeof Profiles.sof7Profiles.sof7m === "boolean")
        {
            if (Profiles.sof7Profiles.sof7m === true)
            {
                contentSOF7M.sof7mProfile(container);
            }
        }
    
        // SPINS
        if (typeof Profiles.spinProfiles.gigachad === "boolean")
        {
            if (Profiles.spinProfiles.gigachad === true)
            {
                contentGCD.gigachadProfile(container);
            }
        }
        if (typeof Profiles.spinProfiles.worsethan === "boolean")
        {
            if (Profiles.spinProfiles.worsethan === true)
            {
                contentWTN.worseProfile(container);
            }
        }

        // Requested
        if (typeof Profiles.requestedProfiles.customTabi === "boolean")
        {
            if (Profiles.requestedProfiles.customTabi === true)
            {
                contentTabi.customSof7t(container);
            }
        }
        if (typeof Profiles.requestedProfiles.customITR === "boolean")
        {
            if (Profiles.requestedProfiles.customITR === true)
            {
                contentITR.customRockySTD(container);
            }
        }
        if (typeof Profiles.requestedProfiles.customTASBot === "boolean")
        {
            if (Profiles.requestedProfiles.customTASBot === true)
            {
                contentTASBot.customZHTASB(container);
            }
        }
        if (typeof Profiles.missingProfiles.tourney === "boolean")
        {
            if (Profiles.missingProfiles.tourney === true)
            {
                missingProfiles.tourneyProfile(container);
            }
        }
        if (typeof Profiles.missingProfiles.tourney === "boolean")
        {
            if (Profiles.missingProfiles.tourney === true)
            {
                missingProfiles.zhProfile(container);
            }
        }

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