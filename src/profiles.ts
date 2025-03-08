import { DependencyContainer } from "tsyringe";
import { DatabaseServer } from "@spt/servers/DatabaseServer";
import { IDatabaseTables } from "@spt/models/spt/server/IDatabaseTables";
import { ILogger } from "@spt/models/spt/utils/ILogger";
import { ProfileHandler } from "./profilesHandler";
import { readFileSync } from "fs";
import { join } from "path";

export class CustomProfiles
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

    public sof5Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "678224eb6b37730561c47a5d"; // Dev use only
        const profileName = "Special Operations Forces '5'";
        const profileDescKey = "customprofile-shadowxtrex-sof5b";

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const profileData = "../db/profiles/main/SOF/5/Base";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public sof5Plus (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "67824b467933efd1a2d9672d"; // Dev use only
        const profileName = "Special Operations Forces '5' Plus";
        const profileDescKey = "customprofile-shadowxtrex-sof5p";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/5/Plus";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public sof5Merged (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "67824b487413b0d346aaeab9"; // Dev use only
        const profileName = "Special Operations Forces '5' Merged";
        const profileDescKey = "customprofile-shadowxtrex-sof5m";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/5/Merged";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public sof7Base (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "67825015b8d3152d0c41ec33"; // Dev use only
        const profileName = "Special Operations Forces '7'";
        const profileDescKey = "customprofile-shadowxtrex-sof7b";

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const profileData = "../db/profiles/main/SOF/7/Base";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public sof7Plus (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "678250193fb544c7b882aa20"; // Dev use only
        const profileName = "Special Operations Forces '7' Plus";
        const profileDescKey = "customprofile-shadowxtrex-sof7p";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/7/Plus";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public sof7Merged (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6782501d19fc82f1c5bc09e6"; // Dev use only
        const profileName = "Special Operations Forces '7' Merged";
        const profileDescKey = "customprofile-shadowxtrex-sof7m";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/main/SOF/7/Merged";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public worseThan (container: DependencyContainer): void
    {

        this.initialize(container);

        const profileID = "67825491788331e80a86844c"; // Dev use only
        const profileName = "Worse Than";
        const profileDescKey = "customprofile-shadowxtrex-sof7m";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/main/WorseThan";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    /*
    *
    *
    * LEGACY EXTENDED PROFILES BELOW THIS LINE
    * 
    * 
    */
   
    public expStandard (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6788fafaa574a14122f29cc3"; // Dev use only
        const profileName = "Standard - Store Expanded";
        const profileDescKey = "customprofile-legacy-standard";

        const gameVersion = this.db.templates.profiles["Standard"]
        const profileData = "../db/profiles/legacy/Standard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public expLeftBehind (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6788fafdc861e49ef73d66fe"; // Dev use only
        const profileName = "Left Behind - Store Expanded";
        const profileDescKey = "customprofile-legacy-leftbehind";

        const gameVersion = this.db.templates.profiles["Left Behind"];
        const profileData = "../db/profiles/legacy/LeftBehind";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public expPrepareForEscape (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6788fb00dcfcccfe5eea04b8"; // Dev use only
        const profileName = "Prepare for Escape - Store Expanded";
        const profileDescKey = "customprofile-legacy-prepareforescape";

        const gameVersion = this.db.templates.profiles["Prepare To Escape"];
        const profileData = "../db/profiles/legacy/PFE";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public expEdgeOfDarkness (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6788fb04c28745a8c7eea40b"; // Dev use only
        const profileName = "Edge Of Darkness - Store Expanded";
        const profileDescKey = "customprofile-legacy-edgeofdarkness";

        const gameVersion = this.db.templates.profiles["Edge Of Darkness"];
        const profileData = "../db/profiles/legacy/EOD";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public expTheUnheard (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6788fb07d1f65e724c6d932e"; // Dev use only
        const profileName = "The Unheard - Store Expanded";
        const profileDescKey = "customprofile-legacy-unheard";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/legacy/Unheard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public unhShadowXtrexfPMC (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6789096174e0a74c00fa7e9d"; // Dev use only
        const profileName = "ShadowXtrex Unheard from PVE with friendlyPMC presets";
        const profileDescKey = "customprofile-shadowxtrex-fpmc";

        const gameVersion = this.db.templates.profiles.Unheard;
        const profileData = "../db/profiles/main/fPMC";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    /*
    *
    * REQUESTED PROFILES BELOW THIS LINE
    * 
    * 
    */
    
    public stdRocky (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6782778403f4ff37f4fa2d71"; // Dev use only
        const profileName = "Rocky's Standard 2025";
        const profileDescKey = "customprofile-rocky-standard";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/ItsRock/RockysStandard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public gigachadKronzky (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "67827774d1f15f9bd4dde685"; // Dev use only
        const profileName = "Gigachad by Kronzky";
        const profileDescKey = "customprofile-kronzky-gigachad";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/custom/Kronzky/Gigachad";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public gigachadKushJones (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6782777785b507b5996b0641"; // Dev use only
        const profileName = "Gigachad by KushJones";
        const profileDescKey = "customprofile-kushjones-gigachad";

        const gameVersion = this.db.templates.profiles["Unheard"];
        const profileData = "../db/profiles/custom/KushJones/Gigachad";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public sof7Tabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6782778bd39d74dcc547bc5d"; // Dev use only
        const profileName = "Special Operations Forces '7' Tabi";
        const profileDescKey = "customprofile-tabi-sof7";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Tabi/SOF7";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public stdTabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "678277923647524a290a0d93"; // Dev use only
        const profileName = "Tabi's Standard";
        const profileDescKey = "customprofile-tabi-standard";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Tabi/Standard";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public mxstdTabi (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "678277923647524a290a0d93"; // Dev use only
        const profileName = "Tabi's Standard Maxed";
        const profileDescKey = "customprofile-tabi-standard";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Tabi/Standard_Maxed";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));
        
        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;

        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public zthTASBot (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6782779b2ceaec16fd953f28"; // Dev use only
        const profileName = "Zero to Hero by TASBot";
        const profileDescKey = "customprofile-TASBot-ZeroToHero";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/TASBot/ZeroToHero";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public zthGray404 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6783b09b846c2e0a90e61aa6"; // Dev use only
        const profileName = "Zero to Hero by Gray404";
        const profileDescKey = "customprofile-Gray404-ZeroToHero";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Gray404/ZeroToHero";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public zthJed16338 (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6783b09ff42b030ea05f2f8b"; // Dev use only
        const profileName = "Zero to Hero by Jed16338";
        const profileDescKey = "customprofile-Jed16338-ZeroToHero";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/Jed16338/ZeroToHero";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }

    public zthVixeusVii (container: DependencyContainer): void
    {
        this.initialize(container);

        const profileID = "6783b0a4aa442f995fd68699"; // Dev use only
        const profileName = "BareBones by VixeusVii";
        const profileDescKey = "customprofile-VixeusVii-BareBones";

        const gameVersion = this.db.templates.profiles["Standard"];
        const profileData = "../db/profiles/custom/VixeusVii/BareBones";
        const profileDescription = JSON.parse(readFileSync(join(__dirname, (`${profileData}/locale.json`)), "utf-8"));

        const clonedProfile = this.profileHandler.cloneProfile(gameVersion, profileName, profileData);
        this.db.templates.profiles[profileName] = clonedProfile;
        this.db.locales.server['en'][profileDescKey] = profileDescription;
        
        this.logger.success(`Added profile [${profileID}] as [${profileName}] to the database`);
    }
}
