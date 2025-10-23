/* eslint-disable @typescript-eslint/quotes */
import { DependencyContainer } from "tsyringe";

import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { ITemplates } from "@spt/models/spt/templates/ITemplates";
import { ILocaleBase } from "@spt/models/spt/server/ILocaleBase";

import { ILogger } from "@spt/models/spt/utils/ILogger";

import { ProfileHandler } from "./ProfileHandler";
import { readFileSync } from "fs";
import { join } from "path";


export class ProfileManagement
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

    public profile1 (container: DependencyContainer): void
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

    public profile2 (container: DependencyContainer): void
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

    public profile3 (container: DependencyContainer): void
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
}
