import { readFileSync } from "fs";
import { join } from "path";

export class ProfileHandler
{
    private loadData(path:string): any
    {
        return JSON.parse(readFileSync(join(__dirname, path), "utf-8"));
    }

    private loadDataContent (
        cloneProfile    : any,
        profileData     : string,
        pmc             : string,
        options:
        {
            includeBonuses?     : boolean,
            includeCustomization?     : boolean,
            includeHealth?      : boolean,
            includeHideout?     : boolean,
            includeInventory?   : boolean,
            includeSkills?      : boolean,
            includeInfo?        : boolean,
            includeCustomUnlocks?     : boolean,
            includeTraders?     : boolean,
            includePresets?     : boolean
        }
    ): void
    {
        const profileInfo = this.loadData(`${profileData}/ProfileInfo.json`);
        cloneProfile.descriptionLocaleKey = profileInfo.descriptionLocaleKey;

        if (options.includeBonuses)
        {
            const accInventorySlots = this.loadData(`${profileData}/Bonuses.json`);
            cloneProfile[pmc].character.Bonuses = accInventorySlots;
        }

        if (options.includeCustomization)
        {
            const accCustomization = this.loadData(`${profileData}/Customization.json`);
            cloneProfile[pmc].character.Hideout = accCustomization;
        }

        if (options.includeHealth)
        {
            const accHealth = this.loadData(`${profileData}/Health.json`);
            cloneProfile[pmc].character.Health = accHealth;
        }

        if (options.includeHideout)
        {
            const accHideoutModLv = this.loadData(`${profileData}/Hideout.json`);
            cloneProfile[pmc].character.Hideout = accHideoutModLv;
        }

        if (options.includeInventory)
        {
            const pmcInventory = this.loadData(`${profileData}/${pmc}/Inventory.json`);
            cloneProfile[pmc].character.Inventory = pmcInventory;
        }

        if (options.includeSkills)
        {
            const pmcSkills = this.loadData(`${profileData}/${pmc}/Skills.json`);
            cloneProfile[pmc].character.Skills = pmcSkills;
        }

        if (options.includeInfo)
        {
            const pmcInfo = this.loadData(`${profileData}/${pmc}/Info.json`);
            cloneProfile[pmc].character.Info = pmcInfo;
        }

        if (options.includeCustomUnlocks)
        {
            const pmcCustomUnlocks = this.loadData(`${profileData}/${pmc}/Customisation.json`);
            cloneProfile[pmc].suits = pmcCustomUnlocks;
        }

        if (options.includeTraders)
        {
            const accTradersLLv = this.loadData(`${profileData}/Traders.json`);
            cloneProfile[pmc].trader = accTradersLLv;
        }

        if (options.includePresets)
        {
            const accPresets = this.loadData(`${profileData}/Presets.json`);
            cloneProfile[pmc].userbuilds = accPresets;
        }
    }

    private initializeClone(gameEdition: any): any
    {
        return JSON.parse(JSON.stringify(gameEdition));
    }

    public defaultClone(gameEdition: any, profileData: string): any
    {
        const cloneProfile = this.initializeClone(gameEdition);
        

        ["bear", "usec"].forEach(pmc =>
        {
            this.loadDataContent(
                cloneProfile, profileData, pmc,
                {
                    includeBonuses: true,
                    includeHideout: true,
                    includeInventory: true,
                    includeSkills: true,
                    includeCustomUnlocks: true,
                    includeTraders: true,
                    includePresets: true
                }
            );
        });

        return cloneProfile;
    }

    public basicClone(gameEdition: any, profileData: string): any
    {
        const cloneProfile = this.initializeClone(gameEdition);

        ["bear", "usec"].forEach(pmc =>
        {
            this.loadDataContent(
                cloneProfile, profileData, pmc,
                {
                    includeBonuses: true,
                    includeCustomUnlocks: true,
                    includePresets: true
                }
            );
        });
        return cloneProfile;
    }

    public enhancedClone(gameEdition: any, profileData: string): any
    {
        const cloneProfile = this.initializeClone(gameEdition);

        ["bear", "usec"].forEach(pmc =>
        {
            this.loadDataContent(
                cloneProfile, profileData, pmc,
                {
                    includeBonuses: true,
                    includeCustomUnlocks: true
                }
            );
        });
        return cloneProfile;
    }

    public noPlusClone(gameEdition: any, profileData: string): any
    {
        const cloneProfile = this.initializeClone(gameEdition);

        ["bear", "usec"].forEach(pmc =>
        {
            this.loadDataContent(
                cloneProfile, profileData, pmc,
                {
                    includeInventory: true,
                    includePresets: true
                }
            );
        });
        return cloneProfile;
    }

    public fullchanges(gameEdition: any, profileData: string): any
    {
        const cloneProfile = this.initializeClone(gameEdition);
        

        ["bear", "usec"].forEach(pmc =>
        {
            this.loadDataContent(
                cloneProfile, profileData, pmc,
                {
                    includeBonuses: true,
                    includeHealth: true,
                    includeHideout: true,
                    includeInventory: true,
                    includeSkills: true,
                    includeInfo: true,
                    includeCustomization: true,
                    includeCustomUnlocks: true,
                    includeTraders: true,
                    includePresets: true
                }
            );
        });

        return cloneProfile;
    }
}
