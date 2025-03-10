import path from "node:path"
import { DependencyContainer } from "tsyringe";
import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { VFS } from "@spt/utils/VFS";
import { ConfigServer } from "@spt/servers/ConfigServer";
import { ICoreConfig } from "@spt/models/spt/config/ICoreConfig";
import { ConfigTypes } from "@spt/models/enums/ConfigTypes";
import { CustomProfiles } from "./profiles";
import { DevProfile } from "./devProfile";

import { jsonc } from "jsonc";

class ProfileLoader implements IPostDBLoadMod
{
    private container: DependencyContainer;
    private mProfs: CustomProfiles;
    private lProfs: CustomProfiles;
    private rProfs: CustomProfiles; 
    private dProf: DevProfile;
    private vfs: VFS;
    
    public postDBLoad(container: DependencyContainer): void
    {
        this.vfs = container.resolve<VFS>("VFS");
        this.container = container;
        this.mProfs = new CustomProfiles();
        this.lProfs = new CustomProfiles();
        this.rProfs = new CustomProfiles();
        this.dProf  = new DevProfile();

        const coreConfig = container.resolve<ConfigServer>("ConfigServer").getConfig<ICoreConfig>(ConfigTypes.CORE);
        const config = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config.jsonc")));
        const standardProfiles  = ["Standard","Left Behind","Prepare To Escape","Edge Of Darkness","Unheard"];
        const tournamentProfile = ["Tournament"];
        const sptProfiles       = ["SPT Zero to hero","SPT Easy start"];
        const devSPTProfile     = ["SPT Developer"];



        if (config.main.SOF5.SOF5_Base)			    this.mProfs.sof5Base(this.container);
        if (config.main.SOF5.SOF5_Plus)             this.mProfs.sof5Plus(this.container);
        if (config.main.SOF5.SOF5_Merged)           this.mProfs.sof5Merged(this.container);

        if (config.main.SOF7.SOF7_Base)             this.mProfs.sof7Base(this.container)
        if (config.main.SOF7.SOF7_Plus)             this.mProfs.sof7Plus(this.container);
        if (config.main.SOF7.SOF7_Merged)           this.mProfs.sof7Merged(this.container);

        if (config.main.WorseThan)                  this.mProfs.worseThan(this.container);
        if (config.main.ShadowXtrex_fPMC)           this.mProfs.unhShadowXtrexfPMC(this.container);

        if (config.legacyPlus.Standard_exp)         this.lProfs.expStandard(this.container);
        if (config.legacyPlus.LB_exp)               this.lProfs.expLeftBehind(this.container);
        if (config.legacyPlus.PFE_exp)              this.lProfs.expPrepareForEscape(this.container);
        if (config.legacyPlus.EOD_exp)              this.lProfs.expEdgeOfDarkness(this.container);
        if (config.legacyPlus.Unheard_exp)          this.lProfs.expTheUnheard(this.container);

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

        if (config.devProfile)                      this.dProf.exampleDev(this.container);

        if (config.other.hideStandardProfiles)      coreConfig.features.createNewProfileTypesBlacklist.push(...standardProfiles);
        if (config.other.hideSPTProfiles)           coreConfig.features.createNewProfileTypesBlacklist.push(...sptProfiles);
        if (config.other.hideTourneyProfile)        coreConfig.features.createNewProfileTypesBlacklist.push(...tournamentProfile);
        if (config.other.hideSPTDevProfile)         coreConfig.features.createNewProfileTypesBlacklist.push(...devSPTProfile);
    }
}

export const mod = new ProfileLoader();