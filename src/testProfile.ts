import { DependencyContainer } from "tsyringe";
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { ProfileHandler } from "./profileHandler";

export class TestProfile
{
    private logger: ILogger;
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private profileHandler: ProfileHandler;

    public constructor()
    {
        this.profileHandler = new ProfileHandler();
    }

    public sof5Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "678224eb6b37730561c47a5d"; // Dev use only.
        const profileName = "ExampleProfile";

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const profileData = "../db/profiles/TEST/Example";
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile ${profileID} as ${profileName} to the database`);
    }


    private initialize(container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
    }
}