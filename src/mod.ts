import path from "node:path"
import { DependencyContainer } from "tsyringe";

import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { FileSystemSync } from "@spt/utils/FileSystemSync";

import { ConfigServer } from "@spt/servers/ConfigServer";
import { ICoreConfig } from "@spt/models/spt/config/ICoreConfig";
import { ConfigTypes } from "@spt/models/enums/ConfigTypes";

import { CustomProfiles } from "./profiles";
import { DeveloperProfile } from "./developer";

import { jsonc } from "jsonc";

class ProfileLoader implements IPostDBLoadMod
{
    private container: DependencyContainer;
    private cProfiles: CustomProfiles;
    private dProf: DeveloperProfile;
    private fSystemSync: FileSystemSync;
    private coreCfg: ICoreConfig;
    
    public postDBLoad(container: DependencyContainer): void
    {
        this.fSystemSync = container.resolve<FileSystemSync>("FileSystemSync");
        this.container = container;
        this.cProfiles = new CustomProfiles();
        this.dProf  = new DeveloperProfile();
    
        this.coreCfg = container.resolve<ConfigServer>("ConfigServer").getConfig<ICoreConfig>(ConfigTypes.CORE);
        const profBL = this.coreCfg.features.createNewProfileTypesBlacklist;
        const config = jsonc.parse(this.fSystemSync.read(path.resolve(__dirname, "../config.jsonc")));
        const sProfiles  = ["Standard","Left Behind","Prepare To Escape","Edge Of Darkness","Unheard"];
        const nsProfiles  = ["Tournament","SPT Developer","SPT Easy start","SPT Zero to hero"];

        if (config.Hide.allNonFIKA)
        {
            profBL.push(...sProfiles);
            profBL.push(...nsProfiles);
        }
        if (config.Hide.allFIKA)
        {
            profBL.push(...sProfiles);
        }
        
        if (config.enhanced.Standard)               this.cProfiles.enhancedStandard(this.container);
        if (config.enhanced.LeftBehind)             this.cProfiles.enhancedLeftBehind(this.container);
        if (config.enhanced.PrepareForEscape)       this.cProfiles.enhancedPrepareForEscape(this.container);
        if (config.enhanced.EdgeOfDarkness)         this.cProfiles.enhancedEdgeOfDarkness(this.container);
        if (config.enhanced.UnheardEdition)         this.cProfiles.enhancedTheUnheard(this.container);

        if (config.main.SOF5.SOF5_Base)			    this.cProfiles.sof5Base(this.container);
        if (config.main.SOF5.SOF5_Plus)             this.cProfiles.sof5Plus(this.container);
        if (config.main.SOF5.SOF5_Merged)           this.cProfiles.sof5PlusMerged(this.container);

        if (config.main.SOF7.SOF7_Base)             this.cProfiles.sof7Base(this.container)
        if (config.main.SOF7.SOF7_Plus)             this.cProfiles.sof7Plus(this.container);
        if (config.main.SOF7.SOF7_Merged)           this.cProfiles.sof7PlusMerged(this.container);

        if (config.spins.WorseThan)                 this.cProfiles.worseThan(this.container);
        if (config.spins.ShadowXtrex_fPMC)          this.cProfiles.unhShadowXtrexfPMC(this.container);

        if (config.requested.Rocky_Standard)	    this.cProfiles.stdRocky(this.container);

        if (config.requested.GC_Kronzky)            this.cProfiles.gigachadKronzky(this.container);

        if (config.requested.GC_KushJones)          this.cProfiles.gigachadKushJones(this.container);

        if (config.requested.SOF7_Tabi)             this.cProfiles.sof7Tabi(this.container);
        if (config.requested.Tabi_Standard)         this.cProfiles.stdTabi(this.container);
        if (config.requested.Tabi_StandardMaxed)    this.cProfiles.mxstdTabi(this.container);

        if (config.requested.ZTH_TASBot)            this.cProfiles.zthTASBot(this.container);

        if (config.requested.ZTH_Gray404)           this.cProfiles.zthGray404(this.container);
        
        if (config.requested.ZTH_Jed16338)          this.cProfiles.zthJed16338(this.container);
        
        if (config.requested.BareBones_VixeusVii)   this.cProfiles.zthVixeusVii(this.container);

        if (config.devProfile)                      this.dProf.exampleDev(this.container);
        
        if (config.custom.LiNvsk.Veteran)                 this.cProfiles.Veteran(this.container);
        if (config.custom.LiNvsk.Newbie)                  this.cProfiles.Newbie(this.container);
        if (config.custom.LiNvsk.Local)                   this.cProfiles.Local(this.container);
        if (config.custom.LiNvsk.Victim)                  this.cProfiles.Victim(this.container);
        if (config.custom.LiNvsk.Samuel_curious_meow)     this.cProfiles.Samuel_curious_meow(this.container);
    }
}

export const mod = new ProfileLoader();