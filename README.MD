# EFCL-CustomProfiles v4.2.1
The mod had a refactor, now is more easy to fix issues (to me) and more easy to create new profiles (you).

Inspired by the method used by @TheDevilsrevenge but with some important changes to make it work as expected.

Please note you can't move these profiles to this mod without do some changes, because you will see a lot of errors.

On the other hand, I have included a 'dev' version of the playground so that you can use it yourself.

The database management is as follows:

```
modfolder/
└─── db
    └─── profiles
        └─── developer
            └─── ExampleDev
                ├─── BEAR/
                    ├─── Inventory.json  <- Inventory items.
                    ├─── Skills.json     <- Skills and masteries.
                    ├─── Customisation.json      <- Suits unlocked
                    └─── Info.json       <- Character info, like starting level, version, etc.
                ├─── USEC/
                    ├─── Inventory.json  <- Inventory items.
                    ├─── Skills.json     <- Skills and masteries.
                    ├─── Customisation.json      <- Suits unlocked
                    └─── Info.json       <- Character info, like starting level, version, etc.
                ├─── Bonuses.json        <- Common config: Stash size
                ├─── Hideout.json        <- Common config: Hideout modules build.
                ├─── ProfileInfo.json         <- Will be used in a future update for the description of the profile.
                ├─── Presets.json    <- Common config: PMC Presets, Weapon presets and Magazine presets. You can found it in profiles.json in the fields with same names.
                └─── Traders.json        <- Common config: Traders loyalty and unlocks info.
```

If you want to make a profile you can use the dev folder.
Pay attention to config.jsonc file, because you need to enable the devProfile.
All file are required to make it work.

You can find the content of the profiles in:

```
SPT(Root)
└───SPT_Data
    └───Server
        └───database
            └───templates
                └───profiles.json
```

equipmentBuilds = pmcPresets 

As optional with the new profiles from LiNvsk, the structure is this: 
modfolder/
```
modfolder/
└─── db
    └─── profiles
        └─── custom
            └─── <profile>
                ├─── BEAR/
                    ├─── Inventory.json  <- Inventory items.
                    ├─── Skills.json     <- Skills and masteries.
                    └─── Customisation.json      <- Suits unlocked
                ├─── USEC/
                    ├─── Inventory.json  <- Inventory items.
                    ├─── Skills.json     <- Skills and masteries.
                    └─── Customisation.json      <- Suits unlocked
                ├─── Bonuses.json        <- Common config: Stash size
                ├─── Customization.json  <- Common config: Contains the info of Head, body, hands, feets.
                ├─── Health.json         <- Common config: health values of the profile.
                ├─── Hideout.json        <- Common config: Hideout modules build.
                ├─── ProfileInfo.json         <- Will be used in a future update for the description of the profile.
                ├─── Presets.json    <- Common config: PMC Presets, Weapon presets and Magazine presets. You can found it in profiles.json in the fields with same names.
                └─── Traders.json        <- Common config: Traders loyalty and unlocks info.
```