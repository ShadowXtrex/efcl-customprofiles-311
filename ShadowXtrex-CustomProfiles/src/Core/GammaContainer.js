"use strict";
/*
 * author: ShadowXtrex,
 * Version: 394.0.1
 * Date: 29/07/2024
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.GammaContainer = void 0;
class GammaContainer {
    dbSrv;
    db;
    logger;
    eodContainer(container) {
        this.logger = container.resolve("WinstonLogger");
        this.dbSrv = container.resolve("DatabaseServer");
        this.db = this.dbSrv.getTables();
        const trader = this.db.traders["5a7c2eca46aef81a7ca2145d"];
        const eodGamma = { "_id": "669b181050e5b218998a8512", "_tpl": "5857a8bc2459772bad15db29", "parentId": "hideout", "slotId": "hideout", "upd": { "StackObjectsCount": 20, "BuyRestrictionMax": 1, "BuyRestrictionCurrent": 0 } };
        trader.assort.items.push(eodGamma);
        trader.assort.barter_scheme["669b181050e5b218998a8512"] = [[{ "count": 2800000, "_tpl": "5449016a4bdc2d6f028b456f" }]];
        trader.assort.loyal_level_items["669b181050e5b218998a8512"] = 2;
        this.logger.success("EoD Gamma Container added in Mechanic LL4 enabled.");
    }
    tueContainer(container) {
        this.logger = container.resolve("WinstonLogger");
        this.dbSrv = container.resolve("DatabaseServer");
        this.db = this.dbSrv.getTables();
        const trader = this.db.traders["5a7c2eca46aef81a7ca2145d"];
        const tueGamma = { "_id": "669b182ab58de9189b94b622", "_tpl": "665ee77ccf2d642e98220bca", "parentId": "hideout", "slotId": "hideout", "upd": { "StackObjectsCount": 20, "BuyRestrictionMax": 1, "BuyRestrictionCurrent": 0 } };
        trader.assort.items.push(tueGamma);
        trader.assort.barter_scheme["669b182ab58de9189b94b622"] = [[{ "count": 2800000, "_tpl": "5449016a4bdc2d6f028b456f" }]];
        trader.assort.loyal_level_items["669b182ab58de9189b94b622"] = 4;
        this.logger.success("TUE Gamma Container added in Mechanic LL4 enabled.");
    }
}
exports.GammaContainer = GammaContainer;
//# sourceMappingURL=GammaContainer.js.map