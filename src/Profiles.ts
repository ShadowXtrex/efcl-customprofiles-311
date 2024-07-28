/* eslint-disable @typescript-eslint/brace-style */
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

//Utils
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { VFS } from "@spt/utils/VFS";
import { jsonc } from "jsonc";
import { readFileSync } from "fs";

import path from "path";

export class CustomProfile_Loader 
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    private vfs: VFS;

    public loader (container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.vfs = container.resolve<VFS>("VFS");
        this.db = this.dbSrv.getTables();

        const Profiles = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));
        const newProfiles = this.db.templates.profiles
        const locale = this.db.locales.global;

        // Enable Test profile
        // Default value: false
        const testing = true;
        
        if (typeof testing === "boolean"){ if (testing === true)
        {
            locale["en"]["customprofile-test"] = ""
            newProfiles["TEST PROFILE"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/00_TEST.json"), "utf-8"))
            this.logger.success("Profile 00: [Test] enabled."); // Announce the profile is enabled and loaded
        }}
        
        if (typeof Profiles.missingProfiles.tourney === "boolean"){ if (Profiles.missingProfiles.tourney === true)
        {
            /*
            * Use global reference
            * locale["en"][""] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/locales/00_TourneyBackup.json"), "utf-8")); 
            */
            newProfiles["Tournament Edition"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/00_TourneyBackup.json"), "utf-8"))
            this.logger.success("Tournament Edition enabled.");
        }}
        if (typeof Profiles.missingProfiles.zero2hero === "boolean"){ if (Profiles.missingProfiles.zero2hero === true)
        {
            /*
            * Use global reference
            * locale["en"][""] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/locales/00_ZHBackup.json"), "utf-8")); 
            */
            newProfiles["Zero To Hero"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/00_ZHBackup.json"), "utf-8"))
            this.logger.success("Zero to Hero enabled.");
        }}

        this.sof_loader(container);
        this.spins_loader(container);
        this.requested_loader(container);
    }

    public sof_loader (container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.vfs = container.resolve<VFS>("VFS");
        this.db = this.dbSrv.getTables();

        const Profiles = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));
        const newProfiles = this.db.templates.profiles
        const locale = this.db.locales.global;

        if (typeof Profiles.sof5Profiles.sof5b === "boolean"){ if (Profiles.sof5Profiles.sof5b === true)
        {
            locale["en"]["customprofile-sof5b"] = "Same as EoD in 'soul'. Double money, Illumination, Lavatory and Workbench at Lv 1. Better ammo, weapons moded, and some skills up to Lv 25.";
            newProfiles["Special Operations Forces '5'"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/01_SOF5B.json"), "utf-8"))
            this.logger.success("Profile 01: [Special Operations Forces '5'] enabled.");
        }}
        if (typeof Profiles.sof5Profiles.sof5p === "boolean"){ if (Profiles.sof5Profiles.sof5p === true)
        {
            locale["en"]["customprofile-sof5p"] = "Same as SOF5, but weapons have more mods, and some Gifts are added with the ammo upgrade included.";
            newProfiles["Special Operations Forces '5' Plus"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/02_SOF5P.json"), "utf-8"))
            this.logger.success("Profile 02: [Special Operations Forces '5' Plus] enabled.");
        }}
        if (typeof Profiles.sof5Profiles.sof5u === "boolean"){ if (Profiles.sof5Profiles.sof5u === true)
        {
            locale["en"]["customprofile-sof5u"] = "Same as SOF5Plus, but with the Unheard content upgrade.";
            newProfiles["Special Operations Forces '5' Unheard"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/03_SOF5U.json"), "utf-8"))
            this.logger.success("Profile 03: [Special Operations Forces '5' Unheard] enabled.");
        }}  
        if (typeof Profiles.sof5Profiles.sof5m === "boolean"){ if (Profiles.sof5Profiles.sof5m === true)
        {
            locale["en"]["customprofile-sof5m"] = "Same as SOF5Unheard but with USEC and BEAR inventory merged in cases.";
            newProfiles["Special Operations Forces '5' Merged"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/07_SOF5M.json"), "utf-8"))
            this.logger.success("Profile 07: [Special Operations Forces '5' Merged] enabled.");
        }}
        
        // SOF7
        if (typeof Profiles.sof7Profiles.sof7b === "boolean"){ if (Profiles.sof7Profiles.sof7b === true)
        {
            locale["en"]["customprofile-sof7b"] = "Same as EoD in 'soul' but in caliber 7.xx variation. As SOF5, Double money, Illumination, Lavatory and Workbench at Lv 1. Better ammo, weapons moded, and some skills up to Lv 25.";
            newProfiles["Special Operations Forces '7'"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/10_SOF7B.json"), "utf-8"))
            this.logger.success("Profile 00: [Special Operations Forces '7'] enabled.");
        }}
        if (typeof Profiles.sof7Profiles.sof7p === "boolean"){ if (Profiles.sof7Profiles.sof7p === true)
        {
            locale["en"]["customprofile-sof7p"] = "Same as SOF7, but weapons have more mods, and some Gifts are added with the ammo upgrade included.";
            newProfiles["Special Operations Forces '7' Plus"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/11_SOF7P.json"), "utf-8"))
            this.logger.success("Profile 00: [Special Operations Forces '7' Plus] enabled.");
        }}
        if (typeof Profiles.sof7Profiles.sof7u === "boolean"){ if (Profiles.sof7Profiles.sof7u === true)
        {
            locale["en"]["customprofile-sof7u"] = "Same as SOF7Plus, but with the Unheard content upgrade.";
            newProfiles["Special Operations Forces '7' Unheard"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/12_SOF7U.json"), "utf-8"))
            this.logger.success("Profile 00: [Special Operations Forces '7' Unheard] enabled.");
        }}
        if (typeof Profiles.sof7Profiles.sof7m === "boolean"){ if (Profiles.sof7Profiles.sof7m === true)
        {
            locale["en"]["customprofile-sof7m"] = "Same as SOF7Unheard but with USEC and BEAR inventory merged in cases.";
            newProfiles["Special Operations Forces '7' Merged"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/17_SOF7M.json"), "utf-8"))
            this.logger.success("Profile 00: [Special Operations Forces '7' Merged] enabled.");
        }}
    }

    public spins_loader (container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.vfs = container.resolve<VFS>("VFS");
        this.db = this.dbSrv.getTables();

        const Profiles = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));
        const newProfiles = this.db.templates.profiles
        const locale = this.db.locales.global;
    
        // SPINS
        if (typeof Profiles.spinProfiles.gigachad === "boolean"){ if (Profiles.spinProfiles.gigachad === true)
        {
            locale["en"]["customprofile-gigachad"] = "Custom profile which lets you start out at the level of some of the top EFT players.";
            newProfiles[""] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/20_Gigachad.json"), "utf-8"))
            this.logger.success("Profile 20: [Kronzky-GigaChad] enabled.");
        }}
        if (typeof Profiles.spinProfiles.worsethan === "boolean"){ if (Profiles.spinProfiles.worsethan === true)
        {
            locale["en"]["customprofile-worsethan"] = "Based in Standard Edition but worse. But with 'some money'. Shitty ammo, weapons in bad state, and traders with negative standing.";
            newProfiles[""] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/21_WorseThan.json"), "utf-8"))
            this.logger.success("Profile 21: [WorseThan] enabled.");
        }}
    }

    public requested_loader (container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.vfs = container.resolve<VFS>("VFS");
        this.db = this.dbSrv.getTables();

        const Profiles = jsonc.parse(this.vfs.readFile(path.resolve(__dirname, "../config/config.jsonc")));
        const newProfiles = this.db.templates.profiles
        const locale = this.db.locales.global;

        // Requested
        if (typeof Profiles.requestedProfiles.customTabi === "boolean"){ if (Profiles.requestedProfiles.customTabi === true)
        {
            locale["en"]["customprofile-tabi-sof7"] = "Same as Standard Edition in 'soul' but in caliber 7.xx variation. Custom profile requeriment.";
            newProfiles["Special Operations Forces '7' Tabi"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/25_Custom_Tabi.json"), "utf-8"))
            this.logger.success("Profile 25: [Special Operations Forces '7' Tabi] enabled.");
        }}
        if (typeof Profiles.requestedProfiles.customITR === "boolean"){ if (Profiles.requestedProfiles.customITR === true)
        {
            locale["en"]["customprofile-rocky-std"] = "Rocky's Standard Fika Experience.";
            newProfiles["Rocky's Standard"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/26_Custom_InTheRock.json"), "utf-8"))
            this.logger.success("Profile 26: [Rocky's Standard] enabled.");
        }}
        if (typeof Profiles.requestedProfiles.customTASBot === "boolean"){ if (Profiles.requestedProfiles.customTASBot === true)
        {
            locale["en"]["customprofile-zhTASBot"] = "Based in SPT Zero to Hero but with Sektant outfit.";
            newProfiles["Zero to Hero TASBot"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/27_Custom_TASBot.json"), "utf-8"))
            this.logger.success("Profile 27: [Zero to Hero TASBot] enabled.");
        }}
        if (typeof Profiles.requestedProfiles.customKushJones === "boolean"){ if (Profiles.requestedProfiles.customKushJones === true)
        {
            locale["en"]["customprofile-gigachad-KushJones"] = "Gigachad profile but based in SPT Developer profile." 
            newProfiles["Gigachad-Developer"] = JSON.parse(readFileSync(path.resolve(__dirname, "../database/profiles/28_SOF.json"), "utf-8"))
            this.logger.success("Profile 28: [Gigachad KushJones] enabled.");
        }}
    }
}