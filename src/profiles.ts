/* eslint-disable @typescript-eslint/quotes */
import { DependencyContainer } from "tsyringe";
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";

import { ILogger } from "@spt/models/spt/utils/ILogger";
import { ProfileHandler } from "./profilesHandler";
import { readFileSync } from "fs";
import { join } from "path";

export class CustomProfiles
{
    private logger: ILogger;
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private profileHandler: ProfileHandler;

    public constructor()
    {
        this.profileHandler = new ProfileHandler();
    }

    private initialize(container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
    }

    public sof5Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '5'";
        const profileDescKey = "customprofile-shadowxtrex-sof5b";
        const profileData = "../db/profiles/main/SOF/5/Base";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof5Plus (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '5' Plus";
        const profileDescKey = "customprofile-shadowxtrex-sof5p";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/5/Plus";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof5Merged (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '5' Merged";
        const profileDescKey = "customprofile-shadowxtrex-sof5m";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/5/Merged";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '7'";
        const profileDescKey = "customprofile-shadowxtrex-sof7b";

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const profileData = "../db/profiles/main/SOF/7/Base";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Plus (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '7' Plus";
        const profileDescKey = "customprofile-shadowxtrex-sof7p";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/7/Plus";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Merged (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '7' Merged";
        const profileDescKey = "customprofile-shadowxtrex-sof7m";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/7/Merged";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public worseThan (container: DependencyContainer): void
    {

        this.initialize(container);

        const profileName = "Worse Than";
        const profileDescKey = "customprofile-shadowxtrex-sof7m";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/main/WorseThan";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    /*
    *
    *
    * LEGACY EXTENDED PROFILES BELOW THIS LINE
    * 
    * 
    */
   
    public expStandard (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Standard - Store Expanded";
        const profileDescKey = "customprofile-legacy-standard";

        const gameVersion = this.db.templates.profiles["Standard"]
        const profileData = "../db/profiles/legacy/Standard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public expLeftBehind (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Left Behind - Store Expanded";
        const profileDescKey = "customprofile-legacy-leftbehind";

        const gameVersion = this.db.templates.profiles["Left Behind"];
        const profileData = "../db/profiles/legacy/LeftBehind";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public expPrepareForEscape (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Prepare for Escape - Store Expanded";
        const profileDescKey = "customprofile-legacy-prepareforescape";

        const gameVersion = this.db.templates.profiles["Prepare To Escape"];
        const profileData = "../db/profiles/legacy/PFE";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public expEdgeOfDarkness (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Edge Of Darkness - Store Expanded";
        const profileDescKey = "customprofile-legacy-edgeofdarkness";

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const profileData = "../db/profiles/legacy/EOD";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public expTheUnheard (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "The Unheard - Store Expanded";
        const profileDescKey = "customprofile-legacy-unheard";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/legacy/Unheard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public unhShadowXtrexfPMC (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "ShadowXtrex Unheard from PVE with friendlyPMC presets";
        const profileDescKey = "customprofile-shadowxtrex-fpmc";

        const gameVersion = this.db.templates.profiles.Unheard;
        const profileData = "../db/profiles/main/fPMC";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    /*
    *
    * REQUESTED PROFILES BELOW THIS LINE
    * 
    * 
    */
    
    public stdRocky (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Rocky's Standard 2025";
        const profileDescKey = "customprofile-rocky-standard";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/ItsRock/RockysStandard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public gigachadKronzky (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Gigachad by Kronzky";
        const profileDescKey = "customprofile-kronzky-gigachad";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/custom/Kronzky/Gigachad";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public gigachadKushJones (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Gigachad by KushJones";
        const profileDescKey = "customprofile-kushjones-gigachad";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/custom/KushJones/Gigachad";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Tabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Special Operations Forces '7' Tabi";
        const profileDescKey = "customprofile-tabi-sof7";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Tabi/SOF7";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public stdTabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Tabi's Standard";
        const profileDescKey = "customprofile-tabi-standard";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Tabi/Standard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public mxstdTabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Tabi's Standard Maxed";
        const profileDescKey = "customprofile-tabi-standard";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Tabi/Standard_Maxed";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthTASBot (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Zero to Hero by TASBot";
        const profileDescKey = "customprofile-TASBot-ZeroToHero";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/TASBot/ZeroToHero";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthGray404 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Zero to Hero by Gray404";
        const profileDescKey = "customprofile-Gray404-ZeroToHero";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Gray404/ZeroToHero";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthJed16338 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "Zero to Hero by Jed16338";
        const profileDescKey = "customprofile-Jed16338-ZeroToHero";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Jed16338/ZeroToHero";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthVixeusVii (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileName = "BareBones by VixeusVii";
        const profileDescKey = "customprofile-VixeusVii-BareBones";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/VixeusVii/BareBones";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }
}
