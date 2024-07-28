/*
 * author: ShadowXtrex,
 * Version: 393.1.1
 * Date: 20/07/2024
*/

//Dependencies
import { DependencyContainer } from "tsyringe";
//Loaders
import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";

// DBTools
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";

//Utils
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { VFS } from "@spt/utils/VFS";
import JSON5 from "json5";

// Other Changes
import { ProfileInternalChanges } from "./Core/ProfileInternalChanges";
import { GammaContainer } from "./Core/GammaContainer";
import { CustomProfileLoader } from "./Core/ProfileLoader";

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

        const profileLoader  = new CustomProfileLoader; 
        
        const accountExtras  = new ProfileInternalChanges;
        const gammaContainer = new GammaContainer;

        // eslint-disable-next-line @typescript-eslint/func-call-spacing, @typescript-eslint/no-var-requires
        // eslint-disable-next-line @typescript-eslint/naming-convention
        const { sof5Profiles, sof7Profiles, spinProfiles, requestedProfiles, missingProfiles, Extras } = JSON5.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.json5")));
        // SOF5
        if (typeof sof5Profiles.sof5b === "boolean")
        {
            if (sof5Profiles.sof5b === true)
            {
                profileLoader.sof5bProfile(container);
            }
        }
        if (typeof sof5Profiles.sof5p === "boolean")
        {
            if (sof5Profiles.sof5p === true)
            {
                profileLoader.sof5pProfile(container);
            }
        }
        if (typeof sof5Profiles.sof5u === "boolean")
        {
            if (sof5Profiles.sof5u === true)
            {
                profileLoader.sof5uProfile(container);
            }
        }  
        if (typeof sof5Profiles.sof5m === "boolean")
        {
            if (sof5Profiles.sof5m === true)
            {
                profileLoader.sof5mProfile(container);
            }
        }
        
        // SOF7
        if (typeof sof7Profiles.sof7b === "boolean")
        {
            if (sof7Profiles.sof7b === true)
            {
                profileLoader.sof7bProfile(container);
            }
        }
        if (typeof sof7Profiles.sof7p === "boolean")
        {
            if (sof7Profiles.sof7p === true)
            {
                profileLoader.sof7pProfile(container);
            }
        }
        if (typeof sof7Profiles.sof7u === "boolean")
        {
            if (sof7Profiles.sof7u === true)
            {
                profileLoader.sof7uProfile(container);
            }
        }
        if (typeof sof7Profiles.sof7m === "boolean")
        {
            if (sof7Profiles.sof7m === true)
            {
                profileLoader.sof7mProfile(container);
            }
        }
    
        // SPINS
        if (typeof spinProfiles.gigachad === "boolean")
        {
            if (spinProfiles.gigachad === true)
            {
                profileLoader.gigachadProfile(container);
            }
        }
        if (typeof spinProfiles.worsethan === "boolean")
        {
            if (spinProfiles.worsethan === true)
            {
                profileLoader.worseProfile(container);
            }
        }

        // Requested
        if (typeof requestedProfiles.customTabi === "boolean")
        {
            if (requestedProfiles.customTabi === true)
            {
                profileLoader.customSof7t(container);
            }
        }
        if (typeof requestedProfiles.customITR === "boolean")
        {
            if (requestedProfiles.customITR === true)
            {
                profileLoader.customRockySTD(container);
            }
        }
        if (typeof requestedProfiles.customTASBot === "boolean")
        {
            if (requestedProfiles.customTASBot === true)
            {
                profileLoader.customZHTASB(container);
            }
        }

        if (typeof requestedProfiles.customKushJones === "boolean")
        {
            if (requestedProfiles.customKushJones === true)
            {
                profileLoader.customKushJones(container);
            }
        }


        if (typeof missingProfiles.tourney === "boolean")
        {
            if (missingProfiles.tourney === true)
            {
                profileLoader.tourneyProfile(container);
            }
        }

        if (typeof missingProfiles.zero2hero === "boolean")
        {
            if (missingProfiles.zero2hero === true)
            {
                profileLoader.zhProfile(container);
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
export const mod = new CustomProfiles();