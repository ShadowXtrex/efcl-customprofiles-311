/*
 * author: ShadowXtrex,
 * Version: 398.0.1
 * Date: 19/08/2024
*/

// Dependencies
import { DependencyContainer } from "tsyringe";

// DBTools
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";

// Utils
import { ILogger } from "@spt/models/spt/utils/ILogger";

export class GammaContainer 
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;

    public eodContainer (container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        const trader = this.db.traders["5a7c2eca46aef81a7ca2145d"];
        const eodGamma = {"_id": "669b181050e5b218998a8512","_tpl": "5857a8bc2459772bad15db29","parentId": "hideout","slotId": "hideout","upd":{"StackObjectsCount": 20,"BuyRestrictionMax": 1,"BuyRestrictionCurrent": 0}}
        trader.assort.items.push(eodGamma);
        trader.assort.barter_scheme["669b181050e5b218998a8512"]=[[{"count": 2800000,"_tpl": "5449016a4bdc2d6f028b456f"}]]
        trader.assort.loyal_level_items["669b181050e5b218998a8512"] = 2;

        this.logger.success("EoD Gamma Container added in Mechanic LL4 enabled.");
    }
    public tueContainer (container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        const trader = this.db.traders["58330581ace78e27b8b10cee"];
        const tueGamma = {"_id": "669b182ab58de9189b94b622","_tpl": "665ee77ccf2d642e98220bca","parentId": "hideout","slotId": "hideout","upd":{"StackObjectsCount": 20,"BuyRestrictionMax": 1,"BuyRestrictionCurrent": 0}}
        trader.assort.items.push(tueGamma);
        trader.assort.barter_scheme["669b182ab58de9189b94b622"]=[[{"count": 1,"_tpl": "5857a8bc2459772bad15db29"},{"count": 4,"_tpl":"5d0377ce86f774186372f689"},{"count": 4,"_tpl":"5c05308086f7746b2101e90b"},{"count": 2,"_tpl":"5d0375ff86f774186372f685"},{"count": 6,"_tpl":"5fc64ea372b0dd78d51159dc"}]]
        trader.assort.loyal_level_items["669b182ab58de9189b94b622"] = 4;

        this.logger.success("TUE Gamma Container added in Skier LL4 enabled.");
    }
}