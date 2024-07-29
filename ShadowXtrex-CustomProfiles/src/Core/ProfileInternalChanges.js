"use strict";
/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/naming-convention */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileInternalChanges = void 0;
class ProfileInternalChanges {
    dbSrv;
    db;
    logger;
    trader_assorts(container) {
        this.logger = container.resolve("WinstonLogger");
        this.dbSrv = container.resolve("DatabaseServer");
        this.db = this.dbSrv.getTables();
        const traderID = this.db.traders;
        for (let traderAssorts in traderID) {
            let trader = traderID[traderAssorts];
            if (trader.questassort != null) {
                trader.questassort.success = {};
            }
        }
        this.logger.success("Extras [Quests reward items] enabled.");
    }
    char_pockets(container) {
        this.logger = container.resolve("WinstonLogger");
        this.dbSrv = container.resolve("DatabaseServer");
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
exports.ProfileInternalChanges = ProfileInternalChanges;
//# sourceMappingURL=ProfileInternalChanges.js.map