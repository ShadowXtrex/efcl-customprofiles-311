/*
 * author: ShadowXtrex,
 * Version: 394.0.1
 * Date: 29/07/2024
*/

//Dependencies
import { DependencyContainer } from "tsyringe";
//Loaders
import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";

//Utils
import { Logger } from "winston";
import { VFS } from "@spt/utils/VFS";
import { jsonc } from "jsonc";

// Changes
import { ProfileInternalChanges } from "./Core/ProfileInternalChanges";
import { GammaContainer } from "./Core/GammaContainer";

import path from "path";

class CustomProfiles implements IPostDBLoadMod
{
    private logger: Logger;
    private vfs: VFS;
    
    public postDBLoad(container: DependencyContainer): void
    {
        this.logger = container.resolve<Logger>("WinstonLogger");
        this.vfs = container.resolve<VFS>("VFS");
        
        const accountExtras  = new ProfileInternalChanges;
        const gammaContainer = new GammaContainer;
        // eslint-disable-next-line @typescript-eslint/naming-convention
        const config = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));

        // Extras

        if (config.tassorts)
        {
            accountExtras.trader_assorts(container);
        }
        else
        {
            this.logger.warning("Assort changes disabled.")
        }

        if (config.unheard)
        {
            accountExtras.char_pockets(container);
        }
        else
        {
            this.logger.warning("Unheard pockets disabled.")
        }

        if (config.eod)
        {
            gammaContainer.eodContainer(container)
        }
        else
        {
            this.logger.warning("Container Changes: EOD disabled")
        }

        if (config.tue)
        {
            gammaContainer.tueContainer(container)
        }
        else
        {
            this.logger.warning("Container Changes: TUE disabled")
        }
                
    }
}
export const mod = new CustomProfiles();