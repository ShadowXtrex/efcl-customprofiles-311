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
import { readFileSync } from "fs";

import path, { join } from "path";


export class CustomProfileLoader
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    private localeKey: "en";
    
    public mainLoader(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const testing = true;

        if (typeof testing === "boolean")
        { 
            if (testing === true)
            {
                this.db.locales.global[this.localeKey]["customprofile-test"] = "Dev Profile. Use only in debug mode"
                this.db.templates.profiles["TEST PROFILE"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/00_TEST.json"), "utf-8"))
                this.logger.success("Profile 00: [Test] enabled."); // Announce the profile is enabled and loaded
            }
        }
    }

    public sof5bProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        this.localeKey = "en";

        //this.db.locales.global[this.localeKey]["customprofile-sof5b"] = "Same as EoD in 'soul'. Double money, Illumination, Lavatory and Workbench at Lv 1. Better ammo, weapons moded, and some skills up to Lv 25.";
        this.db.templates.profiles["Special Operations Forces '5'"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/01_SOF5B.json"), "utf-8"))
        this.logger.success("Profile 01: [Special Operations Forces '5'] enabled.");
    }
    
    public sof5pProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        //this.db.locales.global[this.localeKey]["customprofile-sof5p"] = "Same as SOF5, but weapons have more mods, and some Gifts are added with the ammo upgrade included.";
        this.db.templates.profiles["Special Operations Forces '5' Plus"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/02_SOF5P.json"), "utf-8"))
        this.logger.success("Profile 02: [Special Operations Forces '5' Plus] enabled.");
    }
    
    public sof5uProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables(); 

        this.db.locales.global[this.localeKey]["customprofile-sof5u"] = "Same as SOF5Plus, but with the Unheard content upgrade.";
        this.db.templates.profiles["Special Operations Forces '5' Unheard"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/03_SOF5U.json"), "utf-8"))
        this.logger.success("Profile 03: [Special Operations Forces '5' Unheard] enabled.");
    }
    
    public sof5mProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-sof5m"] = "Same as SOF5Unheard but with USEC and BEAR inventory merged in cases.";
        this.db.templates.profiles["Special Operations Forces '5' Merged"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/07_SOF5M.json"), "utf-8"))
        this.logger.success("Profile 07: [Special Operations Forces '5' Merged] enabled.");
    }

    public sof7bProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-sof7b"] = "Same as EoD in 'soul' but in caliber 7.xx variation. As SOF5, Double money, Illumination, Lavatory and Workbench at Lv 1. Better ammo, weapons moded, and some skills up to Lv 25.";
        this.db.templates.profiles["Special Operations Forces '7'"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/10_SOF7B.json"), "utf-8"))
        this.logger.success("Profile 00: [Special Operations Forces '7'] enabled.");
    }

    public sof7pProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-sof7p"] = "Same as SOF7, but weapons have more mods, and some Gifts are added with the ammo upgrade included.";
        this.db.templates.profiles["Special Operations Forces '7' Plus"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/11_SOF7P.json"), "utf-8"))
        this.logger.success("Profile 00: [Special Operations Forces '7' Plus] enabled.");
    }

    public sof7uProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-sof7u"] = "Same as SOF7Plus, but with the Unheard content upgrade.";
        this.db.templates.profiles["Special Operations Forces '7' Unheard"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/12_SOF7U.json"), "utf-8"))
        this.logger.success("Profile 00: [Special Operations Forces '7' Unheard] enabled.");
    }

    public sof7mProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-sof7m"] = "Same as SOF7Unheard but with USEC and BEAR inventory merged in cases.";
        this.db.templates.profiles["Special Operations Forces '7' Merged"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/17_SOF7M.json"), "utf-8"))
        this.logger.success("Profile 00: [Special Operations Forces '7' Merged] enabled.");
    }

    public gigachadProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables(); 

        this.db.locales.global[this.localeKey]["customprofile-gigachad"] = "Custom profile which lets you start out at the level of some of the top EFT players.";
        this.db.templates.profiles["Kronzky-GigaChad"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/20_Gigachad.json"), "utf-8"))
        this.logger.success("Profile 20: [Kronzky-GigaChad] enabled.");
    }

    public worseProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        this.db.locales.global[this.localeKey]["customprofile-worsethan"] = "Based in Standard Edition but worse. But with 'some money'. Shitty ammo, weapons in bad state, and traders with negative standing.";
        this.db.templates.profiles["WorseThan"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/21_WorseThan.json"), "utf-8"))
        this.logger.success("Profile 21: [WorseThan] enabled.");
    }

    public customSof7t(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-tabi-sof7"] = "Same as Standard Edition in 'soul' but in caliber 7.xx variation. Custom profile requeriment.";
        this.db.templates.profiles["Special Operations Forces '7' Tabi"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/25_Custom_Tabi.json"), "utf-8"))
        this.logger.success("Profile 25: [Special Operations Forces '7' Tabi] enabled.");
    }

    public customRockySTD(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-rocky-std"] = "Rocky's Standard Fika Experience.";
        this.db.templates.profiles["Rocky's Standard"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/26_Custom_InTheRock.json"), "utf-8"))
        this.logger.success("Profile 26: [Rocky's Standard] enabled.");
    }

    public customZHTASB(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-zhTASBot"] = "Based in SPT Zero to Hero but with Sektant outfit.";
        this.db.templates.profiles["Zero to Hero TASBot"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/27_Custom_TASBot.json"), "utf-8"))
        this.logger.success("Profile 27: [Zero to Hero TASBot] enabled.");
    }

    public customKushJones(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();

        this.db.locales.global[this.localeKey]["customprofile-gigachad-KushJones"] = "Gigachad profile but based in SPT Developer profile." 
        this.db.templates.profiles["Gigachad-Developer"] = JSON.parse(readFileSync(join(__dirname, "../../database/profiles/28_Custom_KushJones.json"), "utf-8"))
        this.logger.success("Profile 28: [Gigachad KushJones] enabled.");
    }


    public tourneyProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        this.db.templates.profiles["Tournament Edition"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/00_TourneyBackup.json"), "utf-8"))
        this.logger.success("Tournament Edition enabled.");
    }

    public zhProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        this.db.templates.profiles["Zero To Hero"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/00_ZHBackup.json"), "utf-8"))
        this.logger.success("Zero to Hero enabled.");
    }
    
}
       