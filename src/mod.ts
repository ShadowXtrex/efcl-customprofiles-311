import path from "node:path"
import { DependencyContainer } from "tsyringe";
import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { VFS } from "@spt/utils/VFS";

import { SOF, SPINS } from "./mainProfiles";
import { CustomRequested } from "./requestedProfiles";
import { DevProfile } from "./devProfile";

import { jsonc } from "jsonc";

class ProfileLoader implements IPostDBLoadMod
{
    private logger: ILogger;
    private container: DependencyContainer;
    private sof: SOF;
    private spins: SPINS;
    private customRequested: CustomRequested; 
    private devProfile: DevProfile;
    private vfs: VFS;
    
    public postDBLoad(container: DependencyContainer): void
    { 
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.vfs = container.resolve<VFS>("VFS");
        this.container = container;
        this.sof = new SOF();
        this.spins = new SPINS();
        this.customRequested = new CustomRequested();
        this.devProfile = new DevProfile();

        const config = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));

        if (config.mainProfiles.SOF5.SOF5_Base) this.sof.sof5Base(this.container);
        if (config.mainProfiles.SOF5.SOF5_Plus) this.sof.sof5Plus(this.container);
        if (config.mainProfiles.SOF5.SOF5_Merged) this.sof.sof5Merged(this.container);

        if (config.mainProfiles.SOF7.SOF7_Base) this.sof.sof7Base(this.container)
        if (config.mainProfiles.SOF7.SOF7_Plus) this.sof.sof7Plus(this.container);
        if (config.mainProfiles.SOF7.SOF7_Merged) this.sof.sof7Merged(this.container);

        if (config.mainProfiles.WorseThan) this.spins.worseThan(this.container);

        if (config.customProfiles.Rocky_Standard) this.customRequested.stdRocky(this.container);

        if (config.customProfiles.GC_Kronzky) this.customRequested.gigachadKronzky(this.container);

        if (config.customProfiles.GC_KushJones) this.customRequested.gigachadKushJones(this.container);

        if (config.customProfiles.SOF7_Tabi) this.customRequested.sof7Tabi(this.container);
        if (config.customProfiles.Tabi_Standard) this.customRequested.stdTabi(this.container);

        if (config.customProfiles.ZTH_TASBot) this.customRequested.zthTASBot(this.container);

        if (config.customProfile.ZTH_Gray404) this.customRequested.zthGray404(this.container)
        
        if (config.customProfile.ZTH_Jed16338) this.customRequested.zthJed16338(this.container)
        
        if (config.customProfile.BareBones_VixeusVii) this.customRequested.zthVixeusVii(this.container)

        if (config.devProfiles) this.devProfile.exampleDev(this.container);
        
    }
}

export const mod = new ProfileLoader();