/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/naming-convention */

/*
 * author: ShadowXtrex,
 * Version: 393.1.1
 * Date: 20/07/2024
*/

// Dependencies
import { DependencyContainer } from "tsyringe";

// DBTools
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";

// Utils
import { ILogger } from "@spt/models/spt/utils/ILogger";

export class ProfileInternalChanges 
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;

    public trader_assorts(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        const traderID = this.db.traders;
        for (let traderAssorts in traderID)
        {
            let trader = traderID[traderAssorts];
            if (trader.questassort!=null)
            {
                trader.questassort.success = {};
            }
        }

        this.logger.success("Extras [Quests reward items] enabled.");
    }

    public char_pockets(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        const items = this.db.templates.items;
        let pockets = items["627a4e6b255f7527fb05a0f6"];
        pockets._props.Grids[1]._props.cellsH = 1;
        pockets._props.Grids[1]._props.cellsV = 2;
        pockets._props.Grids[2]._props.cellsH = 1;
        pockets._props.Grids[2]._props.cellsV = 2;

        this.logger.success("Extras [Unheard pockets] enabled.");
    }
}