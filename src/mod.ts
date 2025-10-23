import path from "node:path"
import { DependencyContainer } from "tsyringe";

import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { FileSystemSync } from "@spt/utils/FileSystemSync";

import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { ITemplates } from "@spt/models/spt/templates/ITemplates";
import { ILocaleBase } from "@spt/models/spt/server/ILocaleBase";

import { ILogger } from "@spt/models/spt/utils/ILogger";

import { ConfigServer } from "@spt/servers/ConfigServer";
import { ICoreConfig } from "@spt/models/spt/config/ICoreConfig";
import { ConfigTypes } from "@spt/models/enums/ConfigTypes";

import { ProfileHandler } from "./ProfileHandler";
import { readFileSync } from "fs";
import { join } from "path";


import { jsonc } from "jsonc";

class ProfileLoader implements IPostDBLoadMod
{
    private container: DependencyContainer;
    private databaseServer: DatabaseServer;
    private templates: ITemplates;
    private locales: ILocaleBase;

    private mod: string;
    private logger: ILogger;
    private PHandler: ProfileHandler;

    private fSystemSync: FileSystemSync;
    private coreCfg: ICoreConfig;

    constructor()
    {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        this.mod = `${require("../package.json").name}`;
    }
    
    private initialize(container: DependencyContainer):void
    {
        this.logger =   container.resolve<ILogger>("WinstonLogger");
        this.databaseServer =   container.resolve<DatabaseServer>("DatabaseServer");
        this.templates  =   this.databaseServer.getTables().templates;
        this.locales    =   this.databaseServer.getTables().locales;
    }

    private loadData(path:string):any
    {
        return JSON.parse(readFileSync(join(__dirname, path), "utf-8"));
    }
    
    public postDBLoad(container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.logger.debug(`[${this.mod}] CustomProfiles Loading... `);

        this.fSystemSync = container.resolve<FileSystemSync>("FileSystemSync");
        this.container = container;
    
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
        
        if (config.Profiles.Profile1)   this.profile1(this.container);
        if (config.Profiles.Profile2)   this.profile2(this.container);
        if (config.Profiles.Profile3)   this.profile3(this.container);

        if (config.profiles.developer)  this.develProfile(this.container);
    }

    public develProfile (container: DependencyContainer): void
    {
        this.initialize(container);
        
        // Your profile files location
        const profileData = `${this.mod}/activeProfiles/devel`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`); // Your profile info

        const profileName       : string                  = profileInfo.name;
        const profileDescKey    : string                  = profileInfo.descriptionLocaleKey;
        const profileDescription: Record<string, string>  = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        // Profile to use as base. If you delete ["Edge Of Darkness"] and write [ will appear the options.
        const gameEdition = this.templates.profiles["Edge Of Darkness"]; 
        // On this line, use the config with better match to your profile content. Refer to ProfileHandler.ts to see what load every one.
        const clonedProfile = this.PHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database.`);
    }

    public profile1 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.mod}/activeProfiles/profile1`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;
        
        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Edge Of Darkness"];    
        
        const clonedProfile = this.PHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public profile2 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.mod}/activeProfiles/profile2`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.PHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public profile3 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `${this.mod}/activeProfiles/profile3`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription: string        = profileInfo.description;

        for (const [locale, description] of Object.entries(profileDescription))
        {
            this.locales.server[locale][profileDescKey] = description;
        }

        const gameEdition = this.templates.profiles["Unheard"];
        
        const clonedProfile = this.PHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }
}

export const mod = new ProfileLoader();