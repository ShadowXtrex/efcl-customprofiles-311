/*
 * author: ShadowXtrex,
 * Version: 398.0.1
 * Date: 19/08/2024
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

        if (config.tassorts) accountExtras.trader_assorts(container);
        if (config.unheard) accountExtras.char_pockets(container);
        if (config.eod) gammaContainer.eodContainer(container)
        if (config.tue) gammaContainer.tueContainer(container)   
    }
}
export const mod = new CustomProfiles();