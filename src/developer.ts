/* eslint-disable @typescript-eslint/quotes */
import { DependencyContainer } from "tsyringe";

import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { ITemplates } from "@spt/models/spt/templates/ITemplates";
import { ILocaleBase } from "@spt/models/spt/server/ILocaleBase";

import { ILogger } from "@spt/models/spt/utils/ILogger";

import { ProfileHandler } from "./ProfileHandler";
import { readFileSync } from "fs";
import { join } from "path";

export class DeveloperProfile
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

    /* If you are making your own mod, you can use mod.ts, profileHandler.ts and this file only to make all works, only copy the next code. Is one per profile */

    public exampleDev (container: DependencyContainer): void
    {
        this.initialize(container);
        
        // Your profile files location
        const profileData = `${this.profilePath}/developer/ExampleDev`;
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
        const clonedProfile = this.profileHandler.defaultClone(gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database.`);
    }
}
