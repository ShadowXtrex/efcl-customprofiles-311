import { DependencyContainer } from "tsyringe";
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { ProfileHandler } from "./ProfileHandler";
import { readFileSync } from "fs";
import { join } from "path";
export class DevProfile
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

    /* If you are making your own mod, you can use mod.ts, profileHandler.ts and this file only to make all works, only copy the next code. Is one per profile */

    public exampleDev (container: DependencyContainer): void
    {
        this.initialize(container);
        
        const profileName = "ExampleProfile";           // The profile name displayed in the launcher
        const profileDescKey = "customprofile-devProfile";  // description-locale-key; will have a use in future updates. Its linked to the content in locale.json

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"]; // Profile to use as base. If you delete ["Edge Of Darkness"] and write [ will appear the options.
        const profileData = "../db/profiles/dev/Example";                   // Your profile files location
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        // On this line, use the config with better match to your profile content. Refer to ProfileHandler.ts to see what load every one.
        const clonedProfile = this.profileHandler.defaultClone(gameVersion, profileName, profileData);
        // const clonedProfile = this.profileHandler.enhancedClone(gameVersion, profileName, profileData);
        // const clonedProfile = this.profileHandler.basicClone(gameVersion, profileName, profileData);
        // const clonedProfile = this.profileHandler.noPlusClone(gameVersion, profileName, profileData)

        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.templates.profiles[profileName].descriptionLocaleKey = profileDescKey;

        this.logger.success(`Added profile [${profileName}] to the database.`);
    }
}
