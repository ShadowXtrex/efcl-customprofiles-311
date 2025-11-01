# EFCL-CustomProfiles v4.3.0 LTS
Inspired by the method used by @TheDevilsrevenge but with some important changes to make it work as expected.

The mod will load any profile data inside db/profiles/profile# (# means 1 or 2 or 3) folders, but need to have all the files as requirement, like below
A special profile to use as playground is inside  is included inside db/profiles/devel to learn how to make your own profiles.
mods.ts have a section fully documented to know what the mod do loading stuff.

The default profiles are:
- Profile1: SOF5
- Profile2: SOF7Plus
- Profile3: Rocky's Standard 2025

To change a profile you need to:
- Delete all content of one or all profiles# folders.
- Copy the content of one of the profiles where are inside db/pool folder
  - Example: Delete all file/folders content inside activeProfiles/profile1
  - Go to db/pool/Kronzky-Gigachad/ and copy all folder content.
  - Paste it inside db/profiles/profile1

Some profiles have 2 extra stash lines, this is by desing to avoid issue with other traders and their quests. The old value was 28.
The faction folders are in lowered case to avoid issues with linux systems.

The database management is as follows:

```
modfolder/
└─── db
    └─── profiles
        └─── devel
            ├─── bear/
                ├─── Inventory.json  <- Inventory items.
                ├─── Skills.json     <- Skills and masteries.
                ├─── Customisation.json      <- Suits unlocked
                └─── Info.json       <- Character info, like starting level, version, etc.
            ├─── usec/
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

As optional with the new profiles from LiNvsk, the cloneTemplate is: `fullChanges` and the structure is this: 
modfolder/
```
modfolder/
└─── db
    └─── profiles
        └─── <profile1/2/3>
            ├─── bear/
                ├─── Inventory.json  <- Inventory items.
                ├─── Skills.json     <- Skills and masteries.
                └─── Customisation.json      <- Suits unlocked
            ├─── usec/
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