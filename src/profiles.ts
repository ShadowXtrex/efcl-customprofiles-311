/* eslint-disable @typescript-eslint/quotes */
import { DependencyContainer } from "tsyringe";

import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { ITemplates } from "@spt/models/spt/templates/ITemplates";
import { ILocaleBase } from "@spt/models/spt/server/ILocaleBase";

import { ILogger } from "@spt/models/spt/utils/ILogger";

import { ProfileHandler } from "./ProfileHandler";
import { readFileSync } from "fs";
import { join } from "path";


export class CustomProfiles
{
    private logger          : ILogger;
    private dbSrv           : DatabaseServer;
    private templates       : ITemplates;
    private profileHandler  : ProfileHandler;
    private locales         : ILocaleBase;

    private readonly profilePath = "../db/profiles";

    public constructor()
    {
        this.profileHandler = new ProfileHandler();
    }

    private initialize(container: DependencyContainer): void
    {
        this.logger     = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv      = container.resolve<DatabaseServer>("DatabaseServer");
        this.templates  = this.dbSrv.getTables().templates;
        this.locales    = this.dbSrv.getTables().locales;
    }

    private loadData(path:string): any
    {
        return JSON.parse(readFileSync(join(__dirname, path), "utf-8"));
    }

    public sof5Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/main/SOF5/Base`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Edge Of Darkness"];    
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof5Plus (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/main/SOF5/Plus`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof5PlusMerged (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/main/SOF5/PlusMerged`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/main/SOF7/Base`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Edge Of Darkness"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Plus (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/main/SOF7/Plus`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7PlusMerged (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/main/SOF7/PlusMerged`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    /*
    * SPINS Profiles
    */

    public worseThan (container: DependencyContainer): void
    {

        this.initialize(container);

        const profileData = `${this.profilePath}/spins/WorseThan`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public unhShadowXtrexfPMC (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/spins/fPMC`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    /*
    * REQUESTED PROFILES BELOW THIS LINE
    */
    
    public stdRocky (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/ItsRock-RockysStandard`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.basicClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public gigachadKronzky (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/Kronzky-Gigachad`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public gigachadKushJones (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/KushJones-Gigachad`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public sof7Tabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/Tabi-SOF7`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.noPlusClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public stdTabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/Tabi-StandardPlus1`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.noPlusClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public mxstdTabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/Tabi-StandardPlus2`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthTASBot (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/TASBot-ZeroToHero`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.basicClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthGray404 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/Gray404-ZeroToHero`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.noPlusClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthJed16338 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/Jed16338-ZeroToHero`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.noPlusClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public zthVixeusVii (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/VixeusVii-BareBones`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    /*
    * ENHANCED PROFILES UNDER THIS LINE
    */

    public enhancedStandard (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/enhanced/Standard`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"]
        
        const clonedProfile = this.profileHandler.enhancedClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public enhancedLeftBehind (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/enhanced/LeftBehind`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Left Behind"];
        
        const clonedProfile = this.profileHandler.enhancedClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public enhancedPrepareForEscape (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/enhanced/PFE`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Prepare To Escape"];
        
        const clonedProfile = this.profileHandler.enhancedClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public enhancedEdgeOfDarkness (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/enhanced/EOD`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Edge Of Darkness"];
        
        const clonedProfile = this.profileHandler.enhancedClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public enhancedTheUnheard (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/enhanced/Unheard`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.profileHandler.enhancedClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    /*
     * Content added by LiNvsk
     */

    public Veteran (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/LiNvsk-Veteran`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];    
        
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public Victim (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/LiNvsk-Victim`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];    
        
        const clonedProfile = this.profileHandler.fullchanges(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public Local (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/LiNvsk-Local`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Standard"];    
        
        const clonedProfile = this.profileHandler.fullchanges(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public Newbie (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/LiNvsk-Newbie`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];    
        
        const clonedProfile = this.profileHandler.fullchanges(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public Samuel_curious_meow (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.profilePath}/custom/LiNvsk-Samuel_curious_meow`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];    
        
        const clonedProfile = this.profileHandler.fullchanges(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }
}
