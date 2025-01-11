import { DependencyContainer } from "tsyringe";
import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";
import { ILogger } from "@spt/models/spt/utils/ILogger";

import { SOF } from "./mainProfiles"
import { CustomRequested } from "./requestedProfiles"
import { TestProfile } from "./testProfile"

class ProfileLoader implements IPostDBLoadMod
{
    private logger: ILogger;
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    
    public postDBLoad(container: DependencyContainer): void
    { 
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
    }
}

export const mod = new ProfileLoader();