import path from "node:path"
import { DependencyContainer } from "tsyringe";

import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { FileSystemSync } from "@spt/utils/FileSystemSync";

import { ConfigServer } from "@spt/servers/ConfigServer";
import { ICoreConfig } from "@spt/models/spt/config/ICoreConfig";
import { ConfigTypes } from "@spt/models/enums/ConfigTypes";

import { CustomProfiles } from "./profiles";
import { DevProfile } from "./devProfile";

import { jsonc } from "jsonc";

class ProfileLoader implements IPostDBLoadMod
{
    private container: DependencyContainer;
    private mProfiles: CustomProfiles;
    private eProfiles: CustomProfiles;
    private rProfs: CustomProfiles; 
    private dProf: DevProfile;
    private fSystemSync: FileSystemSync;
    private logger: ILogger;
    private coreCfg: ICoreConfig;
    
    public postDBLoad(container: DependencyContainer): void
    {
        this.fSystemSync = container.resolve<FileSystemSync>("FileSystemSync");
        this.container = container;
        this.mProfiles = new CustomProfiles();
        this.eProfiles = new CustomProfiles();
        this.rProfs = new CustomProfiles();
        this.dProf  = new DevProfile();
    
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.coreCfg = container.resolve<ConfigServer>("ConfigServer").getConfig<ICoreConfig>(ConfigTypes.CORE);
        const profBL = this.coreCfg.features.createNewProfileTypesBlacklist;
        const config = jsonc.parse(this.fSystemSync.read(path.resolve(__dirname, "../config.jsonc")));
        const sProfiles  = ["Standard","Left Behind","Prepare To Escape","Edge Of Darkness","Unheard"];
        const nsProfiles  = ["Tournament","SPT Developer","SPT Easy start","SPT Zero to hero"];

        if (config.misc.hideAllNonFIKA)
        {
            profBL.push(...sProfiles);
            profBL.push(...nsProfiles);
        }
        if (config.misc.hideAllFIKA)
        {
            profBL.push(...sProfiles);
        }
        
        if (config.enhanced.Standard)               this.eProfiles.enhancedStandard(this.container);
        if (config.enhanced.LeftBehind)             this.eProfiles.enhancedLeftBehind(this.container);
        if (config.enhanced.PrepareForEscape)       this.eProfiles.enhancedPrepareForEscape(this.container);
        if (config.enhanced.EdgeOfDarkness)         this.eProfiles.enhancedEdgeOfDarkness(this.container);
        if (config.enhanced.UnheardEdition)         this.eProfiles.enhancedTheUnheard(this.container);

        if (config.main.SOF5.SOF5_Base)			    this.mProfiles.sof5Base(this.container);
        if (config.main.SOF5.SOF5_Plus)             this.mProfiles.sof5Plus(this.container);
        if (config.main.SOF5.SOF5_Merged)           this.mProfiles.sof5Merged(this.container);

        if (config.main.SOF7.SOF7_Base)             this.mProfiles.sof7Base(this.container)
        if (config.main.SOF7.SOF7_Plus)             this.mProfiles.sof7Plus(this.container);
        if (config.main.SOF7.SOF7_Merged)           this.mProfiles.sof7Merged(this.container);

        if (config.main.WorseThan)                  this.mProfiles.worseThan(this.container);
        
        if (config.requested.Rocky_Standard)	    this.rProfs.stdRocky(this.container);

        if (config.requested.GC_Kronzky)            this.rProfs.gigachadKronzky(this.container);

        if (config.requested.GC_KushJones)          this.rProfs.gigachadKushJones(this.container);

        if (config.requested.SOF7_Tabi)             this.rProfs.sof7Tabi(this.container);
        if (config.requested.Tabi_Standard)         this.rProfs.stdTabi(this.container);
        if (config.requested.Tabi_StandardMaxed)    this.rProfs.mxstdTabi(this.container);

        if (config.requested.ZTH_TASBot)            this.rProfs.zthTASBot(this.container);

        if (config.requested.ZTH_Gray404)           this.rProfs.zthGray404(this.container);
        
        if (config.requested.ZTH_Jed16338)          this.rProfs.zthJed16338(this.container);
        
        if (config.requested.BareBones_VixeusVii)   this.rProfs.zthVixeusVii(this.container);

        if (config.main.ShadowXtrex_fPMC)           this.mProfiles.unhShadowXtrexfPMC(this.container);

        if (config.devProfile)
        {
            this.dProf.exampleDev(this.container);
        }                      
    }
}

export const mod = new ProfileLoader();