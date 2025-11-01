import path from "node:path"
import { DependencyContainer } from "tsyringe";

import { IPostDBLoadMod } from "@spt/models/external/IPostDBLoadMod";
import { FileSystemSync } from "@spt/utils/FileSystemSync";

import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { ITemplates } from "@spt/models/spt/templates/ITemplates";
import { ILocaleBase } from "@spt/models/spt/server/ILocaleBase";

import { ILogger } from "@spt/models/spt/utils/ILogger";

import { ConfigServer } from "@spt/servers/ConfigServer";
import { ICoreConfig } from "@spt/models/spt/config/ICoreConfig";
import { ConfigTypes } from "@spt/models/enums/ConfigTypes";

import { ProfileHandler } from "./ProfileHandler";
import { readFileSync } from "fs";
import { join } from "path";


import { jsonc } from "jsonc";
import { PreSptModLoader } from "@spt/loaders/PreSptModLoader";

class ProfileLoader implements IPostDBLoadMod
{
    private container: DependencyContainer;
    private databaseServer: DatabaseServer;
    private templates: ITemplates;
    private locales: ILocaleBase;
    private preSptModLoader: PreSptModLoader;

    private mod: string;
    private logger: ILogger;
    private PHandler: ProfileHandler;

    private fSystemSync: FileSystemSync;
    private coreCfg: ICoreConfig;

    constructor()
    {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        this.mod = `${require("../package.json").name}`;
        this.PHandler = new ProfileHandler();
    }
    
    private initialize(container: DependencyContainer):void
    {
        this.logger = this.container.resolve<ILogger>("WinstonLogger");
        this.databaseServer = this.container.resolve<DatabaseServer>("DatabaseServer");
        this.templates = this.databaseServer.getTables().templates;
        this.locales = this.databaseServer.getTables().locales;
    }

    private modDetection()
    {
        this.logger = this.container.resolve<ILogger>("WinstonLogger");
        this.preSptModLoader = this.container.resolve<PreSptModLoader>("PreSptModLoader");

        const sptlb = this.preSptModLoader.getImportedModsNames().includes("SPT-Leaderboard");
        
        if (sptlb)
        {
            this.logger.error(`[${this.mod}] ERROR - server mod: SPT-Leaderboard detected.\nTo use CustomProfiles remove SPT-LeaderBoard from server mods folder.`)
            throw new Error();
        }
    }

    private loadData(path:string):any
    {
        return JSON.parse(readFileSync(join(__dirname, path), "utf-8"));
    }
    
    public postDBLoad(container: DependencyContainer): void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.logger.debug(`[${this.mod}] Loading... `);

        this.fSystemSync = container.resolve<FileSystemSync>("FileSystemSync");
        this.container = container;
        this.modDetection();
        
        this.coreCfg = container.resolve<ConfigServer>("ConfigServer").getConfig<ICoreConfig>(ConfigTypes.CORE);
        const profBL = this.coreCfg.features.createNewProfileTypesBlacklist;
        const config = jsonc.parse(this.fSystemSync.read(path.resolve(__dirname, "../config.jsonc")));
        const sProfiles  = ["Standard","Left Behind","Prepare To Escape","Edge Of Darkness","Unheard"];
        const nsProfiles  = ["Tournament","SPT Developer","SPT Easy start","SPT Zero to hero"];

        if (config.Hide.allNonFIKA)
        {
            profBL.push(...sProfiles);
            profBL.push(...nsProfiles);
        }
        if (config.Hide.allFIKA)
        {
            profBL.push(...sProfiles);
        }
        
        if (config.Profiles.Profile1)   this.profile1(this.container);
        if (config.Profiles.Profile2)   this.profile2(this.container);
        if (config.Profiles.Profile3)   this.profile3(this.container);

        if (config.Profiles.devProfile)  this.develProfile(this.container);
    }

    public develProfile (container: DependencyContainer): void
    {
        this.initialize(container);
        
        // Your profile files location
        const profileData = `../db/profiles/devel`;

        // Read important data for the profile configuration.
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        // As you maybe know, is the profile name and will be showed in the Launcher.
        const profileName       : string                    = profileInfo.name;

        // This one is required for the description. Please do not use as description.
        const profileDescKey    : string                    = profileInfo.descriptionLocaleKey;

        // This line reads the description for the launcher... But for some reason is not working :)
        const profileDescription = profileInfo.description as Record<string, string>;

        // This one is the line to set the description from profileDescription, but as I said, Is not working (only add the DescriptionLocaleKey)
        for (const [locale, description] of Object.entries(profileDescription))
            this.locales.server[locale][profileDescKey] = description;

        // This section reads which edition the profile is based on according to the ProfileInfo setting.
        const editionKey = new Map<string, string>([
            ["Standard", "Standard"],
            ["LeftBehind", "Left Behind"],
            ["PoE", "Prepare To Escape"],
            ["EoD", "Edge Of Darkness"],
            ["Unheard", "Unheard"]
        ]);

        const profileClass = editionKey.get(profileInfo.gameEdition) ?? "Standard";
        const gameEdition = this.templates.profiles[profileClass];

        // On this section, use the config with better match to your profile content. Refer to ProfileHandler.ts to see what load every one.
        const handlerKey = new Map<string, string>([
            ["default", "defaultClone"],
            ["basic", "basicClone"],
            ["noPlus", "noPlusClone"],
            ["full", "fullChanges"]
        ])

        const handlerType = handlerKey.get(profileInfo.cloneTemplate) ?? "defaultClone";

        // This line call ProfileHandler.ts to make the content of the profile. Do not touch it.
        const clonedProfile = this.PHandler[handlerType](gameEdition, profileData);

        // This one add the profile to the game and to the launcher.
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database.`);
    }

    public profile1 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `../db/profiles/profile1`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);

        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription                = profileInfo.description as Record<string, string>;

        for (const [locale, description] of Object.entries(profileDescription))
            this.locales.server[locale][profileDescKey] = description;

        const editionKey = new Map<string, string>([
            ["Standard", "Standard"],
            ["LeftBehind", "Left Behind"],
            ["PoE", "Prepare To Escape"],
            ["EoD", "Edge Of Darkness"],
            ["Unheard", "Unheard"]
        ]);
        
        const profileClass = editionKey.get(profileInfo.gameEdition) ?? "Standard";
        const gameEdition = this.templates.profiles[profileClass];

        const handlerKey = new Map<string, string>([
            ["default", "defaultClone"],
            ["basic", "basicClone"],
            ["noPlus", "noPlusClone"],
            ["full", "fullChanges"]
        ])

        const handlerType = handlerKey.get(profileInfo.cloneTemplate) ?? "defaultClone";
        const clonedProfile = this.PHandler[handlerType](gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public profile2 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `../db/profiles/profile2`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription                = profileInfo.description as Record<string, string>;

        for (const [locale, description] of Object.entries(profileDescription))
            this.locales.server[locale][profileDescKey] = description;

        const editionKey = new Map<string, string>([
            ["Standard", "Standard"],
            ["LeftBehind", "Left Behind"],
            ["PoE", "Prepare To Escape"],
            ["EoD", "Edge Of Darkness"],
            ["Unheard", "Unheard"]
        ]);
        
        const profileClass = editionKey.get(profileInfo.gameEdition) ?? "Standard";
        const gameEdition = this.templates.profiles[profileClass];

        const handlerKey = new Map<string, string>([
            ["default", "defaultClone"],
            ["basic", "basicClone"],
            ["noPlus", "noPlusClone"],
            ["full", "fullChanges"]
        ])

        const handlerType = handlerKey.get(profileInfo.cloneTemplate) ?? "defaultClone";
        const clonedProfile = this.PHandler[handlerType](gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;

        this.logger.success(`Added profile [${profileName}] to the database`);
    }

    public profile3 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileData = `../db/profiles/profile3`;
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        
        const profileName       : string        = profileInfo.name;
        const profileDescKey    : string        = profileInfo.descriptionLocaleKey;
        const profileDescription                = profileInfo.description as Record<string, string>;

        for (const [locale, description] of Object.entries(profileDescription))
            this.locales.server[locale][profileDescKey] = description;

        const editionKey = new Map<string, string>([
            ["Standard", "Standard"],
            ["LeftBehind", "Left Behind"],
            ["PoE", "Prepare To Escape"],
            ["EoD", "Edge Of Darkness"],
            ["Unheard", "Unheard"]
        ]);
        
        const profileClass = editionKey.get(profileInfo.gameEdition) ?? "Standard";
        const gameEdition = this.templates.profiles[profileClass];

        const handlerKey = new Map<string, string>([
            ["default", "defaultClone"],
            ["basic", "basicClone"],
            ["noPlus", "noPlusClone"],
            ["full", "fullChanges"]
        ])

        const handlerType = handlerKey.get(profileInfo.cloneTemplate) ?? "defaultClone";
        const clonedProfile = this.PHandler[handlerType](gameEdition, profileData);
        this.templates.profiles[profileName] = clonedProfile;
        
        this.logger.success(`Added profile [${profileName}] to the database`);
    }
}

export const mod = new ProfileLoader();