/*
 * author: ShadowXtrex,
 * Based on code of: Kronzky
 * Version: 360.0.1,
 * Compatible with AKI 3.6.0,
 * Date: 05/08/2023
*/

import { DependencyContainer } from "tsyringe";
import { IPreAkiLoadMod } from "@spt-aki/models/external/IPreAkiLoadMod";
import { IPostDBLoadMod } from "@spt-aki/models/external/IPostDBLoadMod";
import { ILogger } from "@spt-aki/models/spt/utils/ILogger";
import { LogTextColor } from "@spt-aki/models/spt/logging/LogTextColor";
import { LogBackgroundColor } from "@spt-aki/models/spt/logging/LogBackgroundColor";
import { DatabaseServer } from "@spt-aki/servers/DatabaseServer";
import { ImporterUtil } from "@spt-aki/utils/ImporterUtil";
import { PreAkiModLoader } from "@spt-aki/loaders/PreAkiModLoader";
import { ConfigServer } from "@spt-aki/servers/ConfigServer";
import { ConfigTypes } from "@spt-aki/models/enums/ConfigTypes";
import { IBotConfig } from "@spt-aki/models/spt/config/IBotConfig";

let bbdb

class BBSOF implements IPreAkiLoadMod, IPostDBLoadMod
{
    private modinfo = require("../package.json");
    private logger: ILogger;
    // eslint-disable-next-line @typescript-eslint/quotes
    private path = require('path');
    // eslint-disable-next-line @typescript-eslint/quotes
    private modName = this.path.basename(this.path.dirname(__dirname.split('/').pop()));

    public preAkiLoad(container: DependencyContainer): void 
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.logger.logWithColor(
            `Loading: ${this.modinfo.author}-NewProfiles[SOF] v${this.modinfo.version} with Mods [BodyBlessings,WelcomeGifts]`,
            LogTextColor.CYAN, 
            LogBackgroundColor.BLACK
        );

        return;
    }
    
    public postDBLoad(container: DependencyContainer): void 
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        const db = container.resolve<DatabaseServer>("DatabaseServer").getTables();
        const profiles = db.templates.profiles;
        const preAkiModLoader = container.resolve<PreAkiModLoader>("PreAkiModLoader");
        const databaseImporter = container.resolve<ImporterUtil>("ImporterUtil");
        const locales = db.locales.global;
        
        profiles["Special Operations Forces"] = {
            "bear": {
                "character": {
                    "BackendCounters": {},
                    "Bonuses": [{
                            "templateId": "566abbc34bdc2d92178b4576",
                            "type": "StashSize"
                        },
                        {
                            "templateId": "5811ce572459770cba1a34ea",
                            "type": "StashSize"
                        },
                        {
                            "templateId": "5811ce662459770f6f490f32",
                            "type": "StashSize"
                        },
                        {
                            "templateId": "5811ce772459770e9e5f9532",
                            "type": "StashSize"
                        }
                    ],
                    "ConditionCounters": {
                        "Counters": []
                    },
                    "Customization": {
                        "Body": "5cc0858d14c02e000c6bea66",
                        "Feet": "5cc085bb14c02e000e67a5c5",
                        "Hands": "5cc0876314c02e000c6bea6b",
                        "Head": "__REPLACEME__"
                    },
                    "Encyclopedia": {
                        "5448bd6b4bdc2dfc2f8b4569": false,
                        "5448be9a4bdc2dfd2f8b456a": true,
                        "5448c12b4bdc2d02308b456f": false,
                        "5448fee04bdc2dbc018b4567": false,
                        "5449016a4bdc2d6f028b456f": false,
                        "544a11ac4bdc2d470e8b456a": false,
                        "544a5caa4bdc2d1a388b4568": false,
                        "544a5cde4bdc2d39388b456b": false,
                        "544fb25a4bdc2dfb738b4567": false,
                        "544fb3364bdc2d34748b456a": false,
                        "544fb37f4bdc2dee738b4567": false,
                        "544fb3f34bdc2d03748b456a": true,
                        "544fb45d4bdc2dee738b4568": true,
                        "54527a984bdc2d4e668b4567": false,
                        "545cdae64bdc2d39198b4568": true,
                        "545cdb794bdc2d3a198b456a": true,
                        "557ff21e4bdc2d89578b4586": false,
                        "557ffd194bdc2d28148b457f": false,
                        "55801eed4bdc2d89578b4588": true,
                        "55802d5f4bdc2dac148b458e": false,
                        "559ba5b34bdc2d1f1a8b4582": true,
                        "55d480c04bdc2d1d4e8b456a": false,
                        "55d4887d4bdc2d962f8b4570": false,
                        "55d7217a4bdc2d86028b456d": false,
                        "56083e1b4bdc2dc8488b4572": true,
                        "56083eab4bdc2d26448b456a": true,
                        "560d5e524bdc2d25448b4571": false,
                        "560e620e4bdc2d724b8b456b": true,
                        "5644bd2b4bdc2d3b4c8b4572": true,
                        "5645bc214bdc2d363b8b4571": true,
                        "5645bcc04bdc2d363b8b4572": false,
                        "5648a7494bdc2d9d488b4583": false,
                        "5648b0744bdc2d363b8b4578": false,
                        "5648b1504bdc2d9d488b4584": false,
                        "5649aa744bdc2ded0b8b457e": false,
                        "5649ad3f4bdc2df8348b4585": false,
                        "5649ade84bdc2d1b2b8b4587": false,
                        "5649af094bdc2df8348b4586": false,
                        "5649b0544bdc2d1b2b8b458a": true,
                        "5649b1c04bdc2d16268b457c": false,
                        "564ca99c4bdc2d16268b4589": false,
                        "567143bf4bdc2d1a0f8b4567": true,
                        "5696686a4bdc2da3298b456a": false,
                        "569668774bdc2da2298b4568": false,
                        "56d59d3ad2720bdb418b4577": false,
                        "56dfef82d2720bbd668b4567": true,
                        "56dff3afd2720bba668b4567": false,
                        "56e294cdd2720b603a8b4575": false,
                        "56ea8222d2720b69698b4567": true,
                        "570fd6c2d2720bc6458b457f": false,
                        "5710c24ad2720bc3458b45a3": false,
                        "57347d7224597744596b4e72": false,
                        "57347da92459774491567cf5": false,
                        "573718ba2459775a75491131": false,
                        "5751a25924597722c463c472": false,
                        "5755356824597772cb798962": false,
                        "5755383e24597772cb798966": false,
                        "576a581d2459771e7b1bc4f1": true,
                        "576a5ed62459771e9c2096cb": false,
                        "576a63cd2459771e796e0e11": false,
                        "576a7c512459771e796e0e17": true,
                        "57cd379a24597778e7682ecf": false,
                        "57dc2fa62459775949412633": false,
                        "57dc324a24597759501edc20": true,
                        "57dc32dc245977596d4ef3d3": false,
                        "57dc334d245977597164366f": true,
                        "57dc347d245977596754e7a1": false,
                        "5811ce772459770e9e5f9532": false,
                        "584984812459776a704a82a6": true,
                        "5857a8bc2459772bad15db29": false,
                        "58864a4f2459770fcc257101": true,
                        "5887431f2459777e1612938f": true,
                        "58948c8e86f77409493f7266": true,
                        "58949dea86f77409483e16a8": true,
                        "58949edd86f77409483e16a9": true,
                        "5894a05586f774094708ef75": false,
                        "5894a13e86f7742405482982": true,
                        "5894a2c386f77427140b8342": true,
                        "5894a42086f77426d2590762": true,
                        "5894a51286f77426d13baf02": true,
                        "5894a5b586f77426d2590767": true,
                        "5894a73486f77426d259076c": true,
                        "5894a81786f77427140b8347": true,
                        "590c5d4b86f774784e1b9c45": false,
                        "590c657e86f77412b013051d": true,
                        "590c661e86f7741e566b646a": false,
                        "590c678286f77426c9660122": true,
                        "590c695186f7741e566b64a2": false,
                        "592c2d1a86f7746dbe2af32a": true,
                        "595cf16b86f77427440c32e2": true,
                        "59984ab886f7743e98271174": true,
                        "5998517986f7746017232f7e": false,
                        "599851db86f77467372f0a18": false,
                        "5998597786f77414ea6da093": false,
                        "59985a8086f77414ec448d1a": true,
                        "599860ac86f77436b225ed1a": false,
                        "599860e986f7743bb57573a6": true,
                        "59bffbb386f77435b379b9c2": true,
                        "59bffc1f86f77435b128b872": true,
                        "59c6633186f7740cf0493bb9": true,
                        "59ccd11386f77428f24a488f": true,
                        "59ccfdba86f7747f2109a587": true,
                        "59d36a0086f7747e673f3946": true,
                        "59e770b986f7742cbd762754": false,
                        "5a0c27731526d80618476ac4": false,
                        "5aa2b87de5b5b00016327c25": false,
                        "5aa7cfc0e5b5b00015693143": false,
                        "5aafbde786f774389d0cbc0f": false,
                        "5ab8f39486f7745cd93a1cca": false,
                        "5ac4cd105acfc40016339859": false,
                        "5ac50c185acfc400163398d4": false,
                        "5ac50da15acfc4001718d287": false,
                        "5ac72e475acfc400180ae6fe": false,
                        "5ac7655e5acfc40016339a19": false,
                        "5af0454c86f7746bf20992e8": false,
                        "5b40e5e25acfc4001a599bea": false,
                        "5b432b965acfc47a8774094e": false,
                        "5b432d215acfc4771e1c6624": false,
                        "5bed625c0db834001c062946": false,
                        "5beec1bd0db834001e6006f3": false,
                        "5beec3420db834001b095429": false,
                        "5beec3e30db8340019619424": false,
                        "5beec8b20db834001961942a": false,
                        "5beec8c20db834001d2c465c": false,
                        "5beec8ea0db834001a6f9dbf": false,
                        "5beec91a0db834001961942d": false,
                        "5beec9450db83400970084fd": false,
                        "5beecbb80db834001d2c465e": false,
                        "5beed0f50db834001c062b12": false,
                        "5bf3f59f0db834001a6fa060": false,
                        "5bffdc370db834001d23eca8": false,
                        "5c0505e00db834001b735073": false,
                        "5c0e530286f7747fa1419862": false,
                        "5c0e53c886f7747fa54205c7": false,
                        "5c0e722886f7740458316a57": false,
                        "5c488a752e221602b412af63": false,
                        "5c48a14f2e2216152006edd7": false,
                        "5c48a2852e221602b21d5923": false,
                        "5c48a2a42e221602b66d1e07": false,
                        "5c48a2c22e221602b313fb6c": false,
                        "5ca20abf86f77418567a43f2": false,
                        "5ca20d5986f774331e7c9602": false,
                        "5d02778e86f774203e7dedbe": false,
                        "5d02797c86f774203f38e30a": false,
                        "5d0a29fed7ad1a002769ad08": false,
                        "5d0a3e8cd7ad1a6f6a3d35bd": false,
                        "5d1b36a186f7742523398433": false,
                        "5d1b371186f774253763a656": false,
                        "5d40407c86f774318526545a": false,
                        "5d5d85c586f774279a21cbdb": false,
                        "5d5d940f86f7742797262046": false,
                        "5d5e9c74a4b9364855191c40": false,
                        "5e2af47786f7746d404f3aaa": false,
                        "5e2af4a786f7746d3f3c3400": false,
                        "5e831507ea0a7c419c2f9bd9": false,
                        "5e8488fa988a8701445df1e4": false,
                        "5e870397991fd70db46995c8": false,
                        "5e87071478f43e51ca2de5e1": false,
                        "5e87076ce2db31558c75a11d": false,
                        "5e87080c81c4ed43e83cefda": false,
                        "5e8708d4ae379e67d22e0102": false,
                        "5e87114fe2db31558c75a120": false,
                        "5e87116b81c4ed43e83cefdd": false,
                        "5f4f9eb969cdc30ff33f09db": false
                    },
                    "Health": {
                        "BodyParts": {
                            "Chest": {
                                "Health": {
                                    "Current": 170,
                                    "Maximum": 170
                                }
                            },
                            "Head": {
                                "Health": {
                                    "Current": 70,
                                    "Maximum": 70
                                }
                            },
                            "LeftArm": {
                                "Health": {
                                    "Current": 120,
                                    "Maximum": 120
                                }
                            },
                            "LeftLeg": {
                                "Health": {
                                    "Current": 130,
                                    "Maximum": 130
                                }
                            },
                            "RightArm": {
                                "Health": {
                                    "Current": 120,
                                    "Maximum": 120
                                }
                            },
                            "RightLeg": {
                                "Health": {
                                    "Current": 130,
                                    "Maximum": 130
                                }
                            },
                            "Stomach": {
                                "Health": {
                                    "Current": 140,
                                    "Maximum": 140
                                }
                            }
                        },
                        "Energy": {
                            "Current": 100,
                            "Maximum": 100
                        },
                        "Hydration": {
                            "Current": 100,
                            "Maximum": 100
                        },
                        "Temperature": {
                            "Current": 36.6,
                            "Maximum": 40
                        },
                        "UpdateTime": 1608815684
                    },
                    "Hideout": {
                        "Areas": [{
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 4,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 3
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 0
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 1
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 2
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 4
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 5
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 6
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 7
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 8
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 9
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 3,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 10
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 11
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 12
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 13
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 14
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 15
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 16
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": false,
                                "slots": [],
                                "type": 17
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 18
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 19
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 20
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 21
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 22
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 23
                            }
                        ],
                        "Improvements": {},
                        "Production": {}
                    },
                    "Info": {
                        "AccountType": 0,
                        "BannedState": false,
                        "BannedUntil": 0,
                        "Bans": [],
                        "Experience": 0,
                        "GameVersion": "edge_of_darkness",
                        "IsStreamerModeAvailable": true,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 2,
                        "Nickname": "__REPLACEME__",
                        "NicknameChangeDate": 0,
                        "RegistrationDate": "__REPLACEME__",
                        "SavageLockTime": 0,
                        "Settings": {
                            "BotDifficulty": "easy",
                            "Experience": -1,
                            "Role": "assault"
                        },
                        "Side": "Bear",
                        "Voice": "__REPLACEME__",
                        "lockedMoveCommands": false
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "5fe49444ae6628187a2e77b8",
                        "fastPanel": {},
                        "items": [
                            {
                                "_id": "5fe49444ae6628187a2e77b8",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "a797e819df958aad39cdbd3c",
                                "_tpl": "5ac4cd105acfc40016339859",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "FirstPrimaryWeapon",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "43e3a7bd752424eaa0c800e0",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "1cdd4c79345d24be45ae4e5f",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "43e3a7bd752424eaa0c800e0",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "a20279119c4931eceb8a097e",
                                "_tpl": "615d8f5dd92c473c770212ef",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "b2430220da94fb22c0d65693",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "94751193011013ee7734b4fe",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "276460f843affd97cad97da7",
                                "_tpl": "5ac72e475acfc400180ae6fe",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "8cf886617f5211d237aa5a1f",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "48d82e5be78ae8d5937339a2",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "parentId": "8cf886617f5211d237aa5a1f",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "a9cb81802a05229cb65b11ef",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "909e88f6ba6571e5ab4a3476",
                                "_tpl": "61962b617c6c7b169525f168",
                                "parentId": "a9cb81802a05229cb65b11ef",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "0250844ab4d1320f304fdfcb",
                                "_tpl": "5bffdc370db834001d23eca8",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Scabbard",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 80,
                                        "MaxDurability": 80
                                    }
                                }
                            },
                            {
                                "_id": "03470cbbef724cc5017f6538",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Headwear",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "490e6180d045eeaf5cef9073",
                                "_tpl": "603648ff5a45383c122086ac",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "9c22fdef66c45863afa4a8de",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "490e6180d045eeaf5cef9073",
                                "slotId": "1"
                            },
                            {
                                "_id": "11eadc612502a26aeb1611df",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "9c22fdef66c45863afa4a8de",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "01ea8735feb7d3b5ab772dde",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "490e6180d045eeaf5cef9073",
                                "slotId": "2"
                            },
                            {
                                "_id": "28605b3f275070610f47af1b",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "01ea8735feb7d3b5ab772dde",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "98f1e5b11f4f85e12db463cf",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "490e6180d045eeaf5cef9073",
                                "slotId": "3"
                            },
                            {
                                "_id": "62c13892d6d745050dad38b0",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "98f1e5b11f4f85e12db463cf",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "dbda40032725eb2924b01fbe",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "490e6180d045eeaf5cef9073",
                                "slotId": "4",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "f5e6bdac05e699d687993249",
                                "_tpl": "5857a8bc2459772bad15db29",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "13117a5a113a6246a2db5fff",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "8b6f0bac70f8f2d91c2a0c74",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 0
                                },
                                "parentId": "13117a5a113a6246a2db5fff",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "c063ca857d900564f913197f",
                                "_tpl": "61962b617c6c7b169525f168",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 1
                                },
                                "parentId": "13117a5a113a6246a2db5fff",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "b4bef7715cfbfde49f9deb57",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "13117a5a113a6246a2db5fff",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "4ea0df06a22b64ea321dafec",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "13117a5a113a6246a2db5fff",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "af4d8b34228a85208fb85895",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "ArmorVest",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 50
                                    }
                                }
                            },
                            {
                                "_id": "01e9d751f10e4e9aebdd94d5",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "4ca0cf14b0ae5bd2753a0a87",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "01e9d751f10e4e9aebdd94d5",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "749309e76ce2fdcf316f29fe",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "01e9d751f10e4e9aebdd94d5",
                                "slotId": "pocket2",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "729ecfc38cce5672b1dc1ad1",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "01e9d751f10e4e9aebdd94d5",
                                "slotId": "pocket3",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "ad076f81dc918f5e4c7fbd18",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78b8",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "702bdc5dfd91ed316b175b3c",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "fb08ac9e01a36533563a4389",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 50
                                    }
                                }
                            },
                            {
                                "_id": "686cfcc458f923cb2e76b8d7",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 13
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1936371534d82e70c76a7645",
                                "_tpl": "628e4e576d783146b124c64d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 9
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "12be6d1147d04252aacaa083",
                                "_tpl": "603648ff5a45383c122086ac",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6342de84cd397d00cb31e87f",
                                "_tpl": "603409c80ca681766b6a0fb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "81a756ebe7ce1ea490962f9e",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 13
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a9bccb7b590bf286c6e0a0c3",
                                "_tpl": "603648ff5a45383c122086ac",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 3
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cfd59c8e3cd5cce89c53b10f",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "b2fe6975cd7ba911fbf6bf42",
                                "_tpl": "5d40407c86f774318526545a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "f587cf58fc9d1c6cf7899bf1",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500000
                                }
                            },
                            {
                                "_id": "26578d87ce5797ff5e87fd3c",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "feb9c6ec3ad0f62f2cac447c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "26578d87ce5797ff5e87fd3c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "7a3a6fdbd690c6e3767a096d",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 3
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 50
                                    }
                                }
                            },
                            {
                                "_id": "a498d5c84a16a8700486b51e",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "90ceaf3a032fbddb4d8ba181",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "106af131dbdc7fd37bd14dfb",
                                "_tpl": "628e4e576d783146b124c64d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 11
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "78a938654650e34abbc5b8ba",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "d74a1797a4c614b767fc3bae",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 3
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "90770873e582d91803aab334",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d74a1797a4c614b767fc3bae",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "d9cbc2cd84237f98ff2755c3",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 4
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8f79a44ad63d889117296f4c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d9cbc2cd84237f98ff2755c3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "2812b9183017676294379dca",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 6
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d8f30bca23ad344542332c2b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2812b9183017676294379dca",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "793165a59cd9851376721225",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 5
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a8063d54da55fb4f5f65e5db",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "793165a59cd9851376721225",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "5c38985edc19d2dcabbae35c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "e1ea22ee08f9df9510ba0d78",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "cfefb0ba82b5146fc31a6950",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "b6672157bc48c99a22bddfc0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "eb9fdb0d060da5428fda443c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "79d2d8c7e5beea7eacdd182b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "627d2a20092c113b5becf64d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "ca80652ee36de43007d8efcc",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "008684957ef010140bcaab5d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "ca80652ee36de43007d8efcc",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a3c7c8cc79286d6977471596",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0ec7e3bf2f3c7c3ba38239eb",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a3c7c8cc79286d6977471596",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "feb6dfb5498cd78530ef127c",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e8bb934c6185c10053db2644",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "feb6dfb5498cd78530ef127c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "98f8acadeebdbfc5dc71e3d1",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5d1d600c9966b2a55a7b2753",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "98f8acadeebdbfc5dc71e3d1",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "865d1f2ad642b3b4f1215069",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b66581c029631a7b55a32047",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "865d1f2ad642b3b4f1215069",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "84e1c2763a73328da1f12d47",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 11
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a41d51a5df91ab76147f4f67",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 11
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "da12ff8da976f0b65169a4c6",
                                "_tpl": "61962b617c6c7b169525f168",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 17
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "cff77612829a2bca05bb12fe",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 8,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 220
                                    }
                                }
                            },
                            {
                                "_id": "bf4e22ad1b7491a3b64952f0",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500000
                                }
                            },
                            {
                                "_id": "0d433004c6fbce3e87cab553",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 8,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 220
                                    }
                                }
                            },
                            {
                                "_id": "45f4260eb5b8f95b76169117",
                                "_tpl": "5751a89d24597722aa0e8db0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5b5939c98d57a378a0028aab",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "6090c8f36c2c7ea96450338f",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 15
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ab849c066c608b391089b7ec",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 15
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "778249f3797805c34e11eb12",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 16
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "62357ba0ab9508b9dd3122e6",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "778249f3797805c34e11eb12",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "e7758bee1260861bf7002b97",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 16
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "44919bf9dd35679ad2f2f05a",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "e7758bee1260861bf7002b97",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "fa48d505a5d4b745d87738db",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 16
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6f052efd98ed56034614d0c8",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "fa48d505a5d4b745d87738db",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "791c40db74e01311fe25e1f6",
                                "_tpl": "61962b617c6c7b169525f168",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 16
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "ae94aebd712a154aa5507d95",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 16
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ff0ff90e0cf7c5e3e7010ea4",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "ae94aebd712a154aa5507d95",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "08dfb883d785b8f6c2cb3c55",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "d669a3bb766f4b5372d397c8",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "151c9e54ab15b0671f73dbc8",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "ab975022dba4a048a89bab1f",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "6e7c46c087fbb3c5c75d8289",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 60
                                    }
                                }
                            },
                            {
                                "_id": "2c2328ec1d21a33e4672ff5d",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "7f0dce2c6b47b1eeac74f3fd",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "f34845e66c2fb4d3a724610e",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "14d7acac0cfb3b83a75f338e",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e9a6f02b0bdcb5396e649244",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "370172a19dfd4e467aef1dbe",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d4dce1062cb9cc8a826ea03b",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d3ce4df1bc5894e2f78882f3",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ae8149b8dc0ae253f174b6f4",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4daad698cf5b72487346e0d5",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "f880ae41ce81ab084a2f4eab",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "64277b11e912b968a9c41b3b",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "239a4b43740b84e90db4fb17",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c4332600c7ea3d4dc9a3eeeb",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "87961dd2d7e7ee05db9e45c9",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9dd9d821cffb585482fd1389",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "87961dd2d7e7ee05db9e45c9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "9417e493bc4c277a6adee960",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 6
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9492c6ec9a2a58c03fb3ae07",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "9417e493bc4c277a6adee960",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "50e24912547aecad4244f96c",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 18
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "bf299763ba7c6d6130aeb67c",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 14
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "169fca7757fa58518380f4ed",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 14
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "94614a61c5f560ec575b96f5",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 28
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "a9f69caa9c291288d3af3f70",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "86c426e5603f11f3973a7c2e",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "423c59d7d0be625133067ff9",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d987a0a70512510f633e21d5",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d51b419b7f442422bcf2fab6",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "03cd7851e89f43020e24bafb",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "57daa3f963e75470cebe4fef",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "e63b5a4e5a3c84dde743edd1",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 2
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "4c138d4262cfdd01efc8145a",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 2
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "f0f9c3ff0b3b1dbdeffee6ea",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 18
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "a8b2466d0350461c4b04fd2c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "fe4dbfce77eb6008a8f4d09d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 10
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "11ae2930e3accdc5f124876b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 9
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "c8a0ba51f519cfde0fe997e8",
                                "_tpl": "5f5f41476bdad616ad46d631",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 19
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 47,
                                        "MaxDurability": 47
                                    }
                                }
                            },
                            {
                                "_id": "cd688bf5123e7f7b524bf826",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 18
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "44ebc2c1ad7f620ebe405367",
                                "_tpl": "5d1b36a186f7742523398433",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 100
                                    }
                                }
                            },
                            {
                                "_id": "c71ab08b792188701a79e839",
                                "_tpl": "5d1b371186f774253763a656",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 60
                                    }
                                }
                            },
                            {
                                "_id": "f5de5b058e07bcacee8c97d0",
                                "_tpl": "5b2389515acfc4771e1be0c0",
                                "parentId": "60c86df7ed1a4e3ce394a0f6",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "397548000c256475a0813829",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "f5de5b058e07bcacee8c97d0",
                                "slotId": "mod_scope_000",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "612d78111fdcbf34bd2d7b28",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "100de389aa4e70a171270a83",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e58c0f483fce36e55aec165e",
                                "_tpl": "559ba5b34bdc2d1f1a8b4582",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 18
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e20ddc9d3b8849fbdc251ea0",
                                "_tpl": "5e023d34e8a400319a28ed44",
                                "parentId": "e58c0f483fce36e55aec165e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "dd6cb088cfc11365f794ec4b",
                                "_tpl": "559ba5b34bdc2d1f1a8b4582",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 20
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "da6373f4e09dd3d4eea68bf0",
                                "_tpl": "5e023d34e8a400319a28ed44",
                                "parentId": "dd6cb088cfc11365f794ec4b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "9cad0271722c938b71f12f95",
                                "_tpl": "559ba5b34bdc2d1f1a8b4582",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 19
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d9d62e8db1303bbf4a88c7e9",
                                "_tpl": "5e023d34e8a400319a28ed44",
                                "parentId": "9cad0271722c938b71f12f95",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "25a617ea956575203cdf0a09",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "deed2ec92f8ebf37cf3e639a",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "e4c6958acc50164d2387b53a",
                                "_tpl": "5b432d215acfc4771e1c6624",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 25,
                                        "MaxDurability": 25
                                    }
                                }
                            },
                            {
                                "_id": "599a234277a564d9dd5bdd1c",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "8683fa7212c9bdd366063dd0",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "4abf4d970ec5b19afe8e126d",
                                "_tpl": "569668774bdc2da2298b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 2
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "7ca437210f63ee92275b37fe",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "7ad655c1e45bc6a9f49b4b99",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "f602250b1405f266cfe696f7",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "8b672ab1e2278d787bed7cf9",
                                "_tpl": "5d5d940f86f7742797262046",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "da478b8f22969edb7af064a8",
                                "_tpl": "57cd379a24597778e7682ecf",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 4,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "49fbfbdeed8888564938c8cb",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8da531704ee0e9cabfc6dce2",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3cd0e5ffd24f9e4c1f206741",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "24f71b418e8670d740e6024b",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "17f350695fd709de9e868610",
                                "_tpl": "628cd624459354321c4b7fa2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "380b954613fc6559dee3e19e",
                                "_tpl": "5ab8dced86f774646209ec87",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 65,
                                        "MaxDurability": 65
                                    }
                                }
                            },
                            {
                                "_id": "b410bdab51c195ffe3c83d1b",
                                "_tpl": "5a154d5cfcdbcb001a3b00da",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 30,
                                        "MaxDurability": 30
                                    }
                                }
                            },
                            {
                                "_id": "172f0b166eec3c78e6c3ea84",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 3
                                    }
                                }
                            },
                            {
                                "_id": "ccac1906f229352147a9934b",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 3
                                    }
                                }
                            },
                            {
                                "_id": "c728563377b6a440482d77b9",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "b43973e59452e707816a5857",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 39
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "dd039504d446bd7af0992a1b",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "dc189c626993ff517fc61236",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 28
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7d644abc323d82b9ba729740",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "dc189c626993ff517fc61236",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "661a3936e62f490e219582dc",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 28
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "449d62388f2f639a64045d71",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 28
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "52399e2f1a3044a514b2030b",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "467a6cdeeb6cd75a7c538872",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "52399e2f1a3044a514b2030b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "e0419baa0c2d4f3619acb5cc",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1e4a2fd745c006867fb88f79",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5784837a07c8f380cb2950cd",
                                "_tpl": "559ba5b34bdc2d1f1a8b4582",
                                "parentId": "60c86df7ed1a4e3ce394a0f6",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "de67e78c4fb859322f766194",
                                "_tpl": "5e023d34e8a400319a28ed44",
                                "parentId": "5784837a07c8f380cb2950cd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "1eb47c86694ab2fce9904af6",
                                "_tpl": "591c4efa86f7741030027726",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 24
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "1772d219adce434a029346c1",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b04747fbdbeb0707a3f7340d",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "1772d219adce434a029346c1",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "12572b486734c09b8839733d",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 5,
                                    "y": 24
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8f08e02573f940e71f37feb2",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "12572b486734c09b8839733d",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "4da90923d1e3133f938bdeec",
                                "_tpl": "590c657e86f77412b013051d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 1800
                                    }
                                }
                            },
                            {
                                "_id": "c6d58ede5aa9d24744187054",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "0bc3a80d48bac27550c6a15a",
                                "_tpl": "628e4e576d783146b124c64d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5f13a6fbf32fbcd1c5796899",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 27
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "f0c60e3787fa3aca66dcc74a",
                                "_tpl": "5e023d34e8a400319a28ed44",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "44e01b1a96be81711f7dc93e",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "7dd0fe67076e301ba04210dc",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5253b6b2ca3428ab303af52b",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "99eaa80a461346eda014048d",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 39
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "9812a8a58953878fa4242cd3",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "1f7bfa7312cdaa64f4133089",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "04e14fd3d1294042f7cb618d",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "93ca8f31b67632bc7f8caf74",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 6
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d96c035dd972bb5b42a7951a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "93ca8f31b67632bc7f8caf74",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "217bde33f66867ae88e11af1",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 6
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d7ab0baf36814edcd1c33e20",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "217bde33f66867ae88e11af1",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "32c8f2ea6a975dafe2f4daba",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "97861a122e2e3e84c07e34b3",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "32c8f2ea6a975dafe2f4daba",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "6c232b354c34836ee2627544",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "e4d6da7d7327f32138181741",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8698b23a78a8dc22f4c69609",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 9
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "3497bff150a35f338ca823f6",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "9942ed330f84122f06ba4db4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "bc683f19adbaab56ff115d51",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "1064afb08ab86ccac101d94f",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "c844cb2dba7d609cbcba4770",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5ed1e6bac123c3b2c9eeaf35",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3c4bcc0334a58d0aed4f0f57",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 4
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Repairable": {
                                        "Durability": 66,
                                        "MaxDurability": 98
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "da73d3afcf0041e4bec73844",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "3c4bcc0334a58d0aed4f0f57",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "047b6cdcbbb52aa4c27372df",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "3c4bcc0334a58d0aed4f0f57",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f2d950a8390ee07bf8bc1bc7",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "3c4bcc0334a58d0aed4f0f57",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "c9233eae0dd6719d0757b319",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "047b6cdcbbb52aa4c27372df",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "8395ab59ad7e0d40340b9c4f",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "047b6cdcbbb52aa4c27372df",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "b1c5d10c0b6bb788d1a1d032",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f2d950a8390ee07bf8bc1bc7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "aee2db2a5b61e09942c5b7d7",
                                "_tpl": "59984ab886f7743e98271174",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 6
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "e73fe8ced9426d992f6bb3c0",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "88641f60682745d0bf04747e",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "48d82e5be78ae8d5937339a2",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "88641f60682745d0bf04747e",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "6393b7d3728b809b054baa31",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "77489a635cff7fb941b58382",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6393b7d3728b809b054baa31",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "54d27d8d60eb93aa6598377a",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "249ccd46eb7413434545be77",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "673088d03e5d01e4138ef4ab",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "e629647af1a768658f2576a9",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "6ae2eff0b14c553cdaf9c4be",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "e629647af1a768658f2576a9",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "90ae4e4bb3246802b5934c64",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 3
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Repairable": {
                                        "Durability": 88,
                                        "MaxDurability": 88
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "cee086ea354f24858c54440c",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "90ae4e4bb3246802b5934c64",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "d57f71bffd9dc7561bf547ac",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "90ae4e4bb3246802b5934c64",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "4a92c148c6de4961113aca26",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "90ae4e4bb3246802b5934c64",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f5f0aff9eabd852a8811afb5",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "d57f71bffd9dc7561bf547ac",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "0d6bee2e757479abf6fb8ac3",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "d57f71bffd9dc7561bf547ac",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "2d1261c888e045fc764e4a11",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "4a92c148c6de4961113aca26",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
    
                            {
                                "_id": "bf42e9c5e85f7a87a14370cb",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 5
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Repairable": {
                                        "Durability": 61,
                                        "MaxDurability": 73
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "bfbb915822e6033dd66c65e8",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "bf42e9c5e85f7a87a14370cb",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f49e55dbf8569a4f493d1d83",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "bf42e9c5e85f7a87a14370cb",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "997728a5b99d8c04540ac61a",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "bf42e9c5e85f7a87a14370cb",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "d0501fe36ff762bd186b8de5",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "f49e55dbf8569a4f493d1d83",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "72818cd2858a4078f665da4c",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "f49e55dbf8569a4f493d1d83",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5dbe4c5e5b4795f82ed6144a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "997728a5b99d8c04540ac61a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "b81104333cd5e913c1abd001",
                                "_tpl": "59984ab886f7743e98271174",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 6
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "caae6d1eec454357902beeba",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "d1904664ab60713b9fd815be",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "48d82e5be78ae8d5937339a2",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "d1904664ab60713b9fd815be",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "9dad59f2a5e9ff7e955c5a56",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "0a21f9564f0c58050b5dd2d2",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "9dad59f2a5e9ff7e955c5a56",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "ae896c83b9422ef05d676b06",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "fc407b8aa1339bba319c2ef6",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "6a7502a02962e7c027c15a63",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "67fe260376be3f6cb6ded9cf",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "f19cdda8faee5021d4a08f81",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "67fe260376be3f6cb6ded9cf",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "88d67c13e89abba40c550ef1",
                                "_tpl": "5ac4cd105acfc40016339859",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 16
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "ec876c03e80b8c3c46e59399",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "da186a0d6c299a65a317ed61",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "ec876c03e80b8c3c46e59399",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "cfacc8f134240e1223fcb615",
                                "_tpl": "615d8f5dd92c473c770212ef",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "cc181f04ada4abe087e17234",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "d8c5662e3f953c5e4c9f4613",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "ad816afec6245fb529b58600",
                                "_tpl": "5ac72e475acfc400180ae6fe",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "fec1cfe279af3d3258bd0c90",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "48d82e5be78ae8d5937339a2",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "parentId": "fec1cfe279af3d3258bd0c90",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "a4e24ac95eb0f569a1866bf3",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "2d1395cba72107e1c9162cf3",
                                "_tpl": "61962b617c6c7b169525f168",
                                "parentId": "a4e24ac95eb0f569a1866bf3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "1c25a131cbb81b7961ef203b",
                                "_tpl": "5e870397991fd70db46995c8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 18
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5df1457876ccab711e118c24",
                                "_tpl": "5e87071478f43e51ca2de5e1",
                                "parentId": "1c25a131cbb81b7961ef203b",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "c0ca8f4dea05e26d4e806a4c",
                                "_tpl": "5e8708d4ae379e67d22e0102",
                                "parentId": "5df1457876ccab711e118c24",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "6919532db9870495a2a7a7c8",
                                "_tpl": "5eea21647547d6330471b3c9",
                                "parentId": "1c25a131cbb81b7961ef203b",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "90e4e6856f705bedd86f56c2",
                                "_tpl": "5e87080c81c4ed43e83cefda",
                                "parentId": "1c25a131cbb81b7961ef203b",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "d8f540e6cfb57e776d01e3ce",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "90e4e6856f705bedd86f56c2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "ce990869892535be8644a87d",
                                "_tpl": "5e87116b81c4ed43e83cefdd",
                                "parentId": "1c25a131cbb81b7961ef203b",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "65c7752f89afb6e9fc368d54",
                                "_tpl": "5eeb2ff5ea4f8b73c827350b",
                                "parentId": "1c25a131cbb81b7961ef203b",
                                "slotId": "mod_mount",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "2fee9ee8b89eb2bc60279765",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "1c25a131cbb81b7961ef203b",
                                "slotId": "patron_in_weapon"
                            },
                            {
                                "_id": "0263e3bc89cb651c5139987e",
                                "_tpl": "559ba5b34bdc2d1f1a8b4582",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 18
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "769a6f15a9b3c58ce40e75ac",
                                "_tpl": "5e023d34e8a400319a28ed44",
                                "parentId": "0263e3bc89cb651c5139987e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "b2edecbf14e5350dfd6e6e5e",
                                "_tpl": "5beed0f50db834001c062b12",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 7,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "64ffc5ccbc2251b698f0fea2",
                                "_tpl": "6087e663132d4d12c81fd96b",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "59a37d06c461cf976c402b80",
                                "_tpl": "5beec91a0db834001961942d",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "cedefb638120dc6d42fb662b",
                                "_tpl": "5beec9450db83400970084fd",
                                "parentId": "59a37d06c461cf976c402b80",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "15fc85f890517a4ef55164ea",
                                "_tpl": "5bf3f59f0db834001a6fa060",
                                "parentId": "cedefb638120dc6d42fb662b",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "169361f6c47d5b6a2a5b119a",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "4062e1a8d731f8aae2570107",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "169361f6c47d5b6a2a5b119a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "d068c0da32fec4264ddefef9",
                                "_tpl": "5beec8b20db834001961942a",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_stock_001"
                            },
                            {
                                "_id": "48d82e5be78ae8d5937339a2",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "d068c0da32fec4264ddefef9",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "c441884a6e358fd88e34aa25",
                                "_tpl": "5beec3e30db8340019619424",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "185af9bc73a14483a29c9535",
                                "_tpl": "5beecbb80db834001d2c465e",
                                "parentId": "c441884a6e358fd88e34aa25",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "61e9f910940ae4f314cf7866",
                                "_tpl": "5beecbb80db834001d2c465e",
                                "parentId": "c441884a6e358fd88e34aa25",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "e871768761a4bfc081a9841e",
                                "_tpl": "5beec1bd0db834001e6006f3",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "e4bde4372417487034344d72",
                                "_tpl": "5cc9a96cd7f00c011c04e04a",
                                "parentId": "e871768761a4bfc081a9841e",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78ba",
                                "_tpl": "5963866b86f7747bfa1c4462"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78b9",
                                "_tpl": "5963866286f7747bf429b572"
                            },
                            {
                                "_id": "60dca3da42ad9b706b369aca",
                                "_tpl": "602543c13fee350cd564d032"
                            },
                            {
                                "_id": "60c86df7ed1a4e3ce394a0f6",
                                "_tpl": "55801eed4bdc2d89578b4588",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 19
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "645a3bf083b382035fcd50c3",
                                "_tpl": "56083eab4bdc2d26448b456a",
                                "parentId": "60c86df7ed1a4e3ce394a0f6",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f230be53d0fb90f23ac0005e",
                                "_tpl": "5c4ee3d62e2216152006f302",
                                "parentId": "60c86df7ed1a4e3ce394a0f6",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "3da4a360d74f2f9628bc5dd2",
                                "_tpl": "61faa91878830f069b6b7967",
                                "parentId": "60c86df7ed1a4e3ce394a0f6",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "969ff4763565268bc52e4d2e",
                                "_tpl": "56ea8222d2720b69698b4567",
                                "parentId": "3da4a360d74f2f9628bc5dd2",
                                "slotId": "mod_bipod",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a23d162cbccde6d806d3cfaa",
                                "_tpl": "AB-PRT-Bear",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "c970ed297529ddd03506bc46",
                                "_tpl": "59fb023c86f7746d0d4b423c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d4a64ac05bd1d9bf5155add6",
                                "_tpl": "59fb023c86f7746d0d4b423c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 47,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f64434ebb8947d4838481097",
                                "_tpl": "57c55efc2459772d2c6271e7",
                                "parentId": "e5eca97544da02e3bb977a4b",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "9228a52706eab8b7b734f0f1",
                                "_tpl": "5fc23426900b1d5091531e15",
                                "parentId": "e5eca97544da02e3bb977a4b",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f0ae93b64a86a50c9bbecbf7",
                                "_tpl": "5fc2369685fd526b824a5713",
                                "parentId": "76f963802f2bb189490e8e4d",
                                "slotId": "mod_stock_000",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "76f963802f2bb189490e8e4d",
                                "_tpl": "5649be884bdc2d79388b4577",
                                "parentId": "e5eca97544da02e3bb977a4b",
                                "slotId": "mod_stock_001",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "314420f7a7eab4a77b0e0635",
                                "_tpl": "5fc23636016cce60e8341b05",
                                "parentId": "fbdb2cea868f68af80870415",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "3bb4756f2c384404e1845f23",
                                "_tpl": "5fc2360f900b1d5091531e19",
                                "parentId": "fbdb2cea868f68af80870415",
                                "slotId": "mod_gas_block",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "fbdb2cea868f68af80870415",
                                "_tpl": "5fc23678ab884124df0cd590",
                                "parentId": "e84cb278c4fae7a4ef55def2",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "16753c7bd0f18f22c1d3a3b9",
                                "_tpl": "5fc235db2770a0045c59c683",
                                "parentId": "e84cb278c4fae7a4ef55def2",
                                "slotId": "mod_handguard",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "e84cb278c4fae7a4ef55def2",
                                "_tpl": "5fc278107283c4046c581489",
                                "parentId": "e5eca97544da02e3bb977a4b",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "e5eca97544da02e3bb977a4b",
                                "_tpl": "5fc22d7c187fea44d52eda44",
                                "parentId": "c970ed297529ddd03506bc46",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "442d537706f9abaab33023e4",
                                "_tpl": "57af48872459771f0b2ebf11",
                                "parentId": "3a9530451961ffc321b6abe4",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "f274143cd3d0074e8c104c31",
                                "_tpl": "5df8f541c41b2312ea3335e3",
                                "parentId": "3a9530451961ffc321b6abe4",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "af2d8b50a4365ca2163fd784",
                                "_tpl": "5fc2369685fd526b824a5713",
                                "parentId": "1e58282d95dc004783e2d095",
                                "slotId": "mod_stock_000"
                            },
                            {
                                "_id": "1e58282d95dc004783e2d095",
                                "_tpl": "5649be884bdc2d79388b4577",
                                "parentId": "3a9530451961ffc321b6abe4",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "eab292254669564b0ab371f2",
                                "_tpl": "618ba27d9008e4636a67f61d",
                                "parentId": "872c9392d6c4a44bb94493c7",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5d82f3e1024fee144bbe4162",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "8ac68ecc16a4bff67b20c3ea",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "8ac68ecc16a4bff67b20c3ea",
                                "_tpl": "618ba92152ecee1505530bd3",
                                "parentId": "872c9392d6c4a44bb94493c7",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "872c9392d6c4a44bb94493c7",
                                "_tpl": "618bab21526131765025ab3f",
                                "parentId": "82bb0ae2844c5bf2bc3f5016",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "bae5a8cfc3df2a49e602e755",
                                "_tpl": "5dfa3d2b0dee1b22f862eade",
                                "parentId": "70b7a257b96f652ec6867ec2",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "70b7a257b96f652ec6867ec2",
                                "_tpl": "5dfa3cd1b33c0951220c079b",
                                "parentId": "feb47dce58874d2849c819ed",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "7457f8dadf82bd5a0fe0eeef",
                                "_tpl": "5dfa3d45dfc58d14537c20b0",
                                "parentId": "feb47dce58874d2849c819ed",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "feb47dce58874d2849c819ed",
                                "_tpl": "5df917564a9f347bc92edca3",
                                "parentId": "82bb0ae2844c5bf2bc3f5016",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "238bc260bc2beb8e36f7cd1b",
                                "_tpl": "544909bb4bdc2d6f028b4577",
                                "parentId": "8657c68e498ec785e8f2352c",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "4c939c5dbb1c176a66bafee7",
                                "_tpl": "5dfa3d950dee1b22f862eae0",
                                "parentId": "8657c68e498ec785e8f2352c",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "38377a68a2660d2566bfb6dc",
                                "_tpl": "57cffcd624597763133760c5",
                                "parentId": "8657c68e498ec785e8f2352c",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "8657c68e498ec785e8f2352c",
                                "_tpl": "5df916dfbb49d91fb446d6b9",
                                "parentId": "82bb0ae2844c5bf2bc3f5016",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "853cd03292cdb5dd8e07a612",
                                "_tpl": "5dfa3d7ac41b2312ea33362a",
                                "parentId": "82bb0ae2844c5bf2bc3f5016",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "82bb0ae2844c5bf2bc3f5016",
                                "_tpl": "5df8e4080b92095fd441e594",
                                "parentId": "3a9530451961ffc321b6abe4",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "990532652b8a320d0d8aad5d",
                                "_tpl": "5df8e085bb49d91fb446d6a8",
                                "parentId": "3a9530451961ffc321b6abe4",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "3a9530451961ffc321b6abe4",
                                "_tpl": "5df8ce05b11454561e39243b",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "c970ed297529ddd03506bc46",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e89f5f7b6da3081372d6f6eb",
                                "_tpl": "59db3a1d86f77429e05b4e92",
                                "parentId": "6687c4ee75c21155ba6b60fa",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "b8c71daca71a4e52e5c7ff88",
                                "_tpl": "59c1383d86f774290a37e0ca",
                                "parentId": "6687c4ee75c21155ba6b60fa",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "a9fb673e930cc77101d1b50d",
                                "_tpl": "57adff4f24597737f373b6e6",
                                "parentId": "c79732827545ec2bb3bfec3c",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "7ff18ff89e6c1cb443b02a13",
                                "_tpl": "59bffbb386f77435b379b9c2",
                                "parentId": "97af0546d69f96a85de24f29",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "97af0546d69f96a85de24f29",
                                "_tpl": "59bffc1f86f77435b128b872",
                                "parentId": "06167852114cf79a2b4cb709",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "513470edd72f28c7cbc339e5",
                                "_tpl": "56eabcd4d2720b66698b4574",
                                "parentId": "06167852114cf79a2b4cb709",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "06167852114cf79a2b4cb709",
                                "_tpl": "55d35ee94bdc2d61338b4568",
                                "parentId": "c79732827545ec2bb3bfec3c",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "d228dcf9627449baaecf6ffb",
                                "_tpl": "58d399e486f77442e0016fe7",
                                "parentId": "26ee976581039589b89223ae",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "26ee976581039589b89223ae",
                                "_tpl": "58d39d3d86f77445bb794ae7",
                                "parentId": "6011c0b748b9457e0f63d046",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "6011c0b748b9457e0f63d046",
                                "_tpl": "5649a2464bdc2d91118b45a8",
                                "parentId": "44ec16c23ec0774acd64a8d9",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "03ffe6c37cdee1a39068aa6e",
                                "_tpl": "59f8a37386f7747af3328f06",
                                "parentId": "c976ebfa8db2754925c1d24d",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "c976ebfa8db2754925c1d24d",
                                "_tpl": "59e0bed186f774156f04ce84",
                                "parentId": "44ec16c23ec0774acd64a8d9",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "c713a33e90d3f4eb51439aaf",
                                "_tpl": "56def37dd2720bec348b456a",
                                "parentId": "c0d681fa3d0ef7d7f598c10f",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "c0d681fa3d0ef7d7f598c10f",
                                "_tpl": "59e0bdb186f774156f04ce82",
                                "parentId": "44ec16c23ec0774acd64a8d9",
                                "slotId": "mod_mount_002"
                            },
                            {
                                "_id": "50da1bf40ec48e1c7d7eba33",
                                "_tpl": "59e0be5d86f7742d48765bd2",
                                "parentId": "44ec16c23ec0774acd64a8d9",
                                "slotId": "mod_mount_003"
                            },
                            {
                                "_id": "c523de9e95194b9e478ccb73",
                                "_tpl": "544909bb4bdc2d6f028b4577",
                                "parentId": "f8cdf413c6916165b2f23fee",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "f8cdf413c6916165b2f23fee",
                                "_tpl": "59e0be5d86f7742d48765bd2",
                                "parentId": "44ec16c23ec0774acd64a8d9",
                                "slotId": "mod_mount_004"
                            },
                            {
                                "_id": "44ec16c23ec0774acd64a8d9",
                                "_tpl": "595cf16b86f77427440c32e2",
                                "parentId": "c79732827545ec2bb3bfec3c",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "c79732827545ec2bb3bfec3c",
                                "_tpl": "59bfe68886f7746004266202",
                                "parentId": "6687c4ee75c21155ba6b60fa",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "2ab849fa1ee84cfedaebd8d5",
                                "_tpl": "5947e98b86f774778f1448bc",
                                "parentId": "6687c4ee75c21155ba6b60fa",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "0c4ac95cdd3c65f4fbb03aa9",
                                "_tpl": "56ea7165d2720b6e518b4583",
                                "parentId": "6687c4ee75c21155ba6b60fa",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "6687c4ee75c21155ba6b60fa",
                                "_tpl": "5447a9cd4bdc2dbd208b4567",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "c970ed297529ddd03506bc46",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0b0377624a1ca136b5455f60",
                                "_tpl": "630e295c984633f1fb0e7c30",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 45,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6e6e13ab519f35b3e8b9192c",
                                "_tpl": "62ebbc53e3c1e1ec7c02c44f",
                                "parentId": "05452e265ae9aecda061a983",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "2308e0565bedeb602cb9244c",
                                "_tpl": "630f28f0cadb1fe05e06f004",
                                "parentId": "76eff2d4f3647997fbe2ff4c",
                                "slotId": "mod_muzzle_000"
                            },
                            {
                                "_id": "369c96caa5981abad0a36e74",
                                "_tpl": "634e61b0767cb15c4601a877",
                                "parentId": "76eff2d4f3647997fbe2ff4c",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "76eff2d4f3647997fbe2ff4c",
                                "_tpl": "62e7c7f3c34ea971710c32fc",
                                "parentId": "44e454b503937206cf647d53",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "62f244d6b7a46e91e8dd7a24",
                                "_tpl": "558022b54bdc2dac148b458d",
                                "parentId": "3c380f2e4a5d1ac6cfa1077d",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "3c380f2e4a5d1ac6cfa1077d",
                                "_tpl": "62e7c8f91cd3fde4d503d690",
                                "parentId": "44e454b503937206cf647d53",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "44e454b503937206cf647d53",
                                "_tpl": "62e7c72df68e7a0676050c77",
                                "parentId": "05452e265ae9aecda061a983",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "05452e265ae9aecda061a983",
                                "_tpl": "63171672192e68c5460cebc5",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "c970ed297529ddd03506bc46",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "10b9e8b4e9180d36661fa97e",
                                "_tpl": "590c678286f77426c9660122",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "8c9e6153bd988bc04df2e3a2",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "parentId": "d28b4a9de51bf731ac1f17f1",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "ce10d60d56743ea378689ac7",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "parentId": "d28b4a9de51bf731ac1f17f1",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "2778e11def7e5f2c4a7eb281",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "parentId": "362f72d865686388633561f8",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "362f72d865686388633561f8",
                                "_tpl": "544a3a774bdc2d3a388b4567",
                                "parentId": "89cf1acf93d9b04fdb22ec58",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5b4855aa0bf0c0daf79e9ff2",
                                "_tpl": "56ea6fafd2720b844b8b4593",
                                "parentId": "9af63d91b1cc97fca58a5f59",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "bcb48ee943d12990e082117c",
                                "_tpl": "61816fcad92c473c770215cc",
                                "parentId": "9af63d91b1cc97fca58a5f59",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "9af63d91b1cc97fca58a5f59",
                                "_tpl": "6183fd911cb55961fa0fdce9",
                                "parentId": "89cf1acf93d9b04fdb22ec58",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "e0438db11af8988f0672beb1",
                                "_tpl": "61817865d3a39d50044c13a4",
                                "parentId": "89cf1acf93d9b04fdb22ec58",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "55919adbeebe411dadcdb2b6",
                                "_tpl": "5c1bc5612e221602b5429350",
                                "parentId": "4349edd2a4c82c09b6e413d0",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "330c5604466eaf797904d6e7",
                                "_tpl": "61965d9058ef8c428c287e0d",
                                "parentId": "4349edd2a4c82c09b6e413d0",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "4349edd2a4c82c09b6e413d0",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "parentId": "89cf1acf93d9b04fdb22ec58",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "314409e7452cd433f53eddd3",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "parentId": "89cf1acf93d9b04fdb22ec58",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "89cf1acf93d9b04fdb22ec58",
                                "_tpl": "618405198004cc50514c3594",
                                "parentId": "d28b4a9de51bf731ac1f17f1",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "1b9e9e82ee7bde1e9cbc4596",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "parentId": "c6b83649154553cb9dc7488d",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "c6b83649154553cb9dc7488d",
                                "_tpl": "61825d136ef05c2ce828f1cc",
                                "parentId": "473ef5ac113007ef9750b37b",
                                "slotId": "mod_stock_001"
                            },
                            {
                                "_id": "93d07185e30f2e55a166c4fa",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "parentId": "473ef5ac113007ef9750b37b",
                                "slotId": "mod_stock_002"
                            },
                            {
                                "_id": "473ef5ac113007ef9750b37b",
                                "_tpl": "61825d06d92c473c770215de",
                                "parentId": "d28b4a9de51bf731ac1f17f1",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "fc6c092469fcc9ed74f5c3c0",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "parentId": "d28b4a9de51bf731ac1f17f1",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "d28b4a9de51bf731ac1f17f1",
                                "_tpl": "618428466ef05c2ce828f218",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "Foldable": {
                                        "Folded": true
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e923e9d586cbc8a8fde9ed69",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "814818135312408336c8a0c2",
                                "_tpl": "59ecc3dd86f7746dc827481c",
                                "parentId": "59b46624bdf4ce8642dc6f67",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "59b46624bdf4ce8642dc6f67",
                                "_tpl": "59ecc28286f7746d7a68aa8c",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "b087de1c0c26e49c4a5941b2",
                                "_tpl": "5648ac824bdc2ded0b8b457d",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "d0cbb000df7265bd45493d99",
                                "_tpl": "56dfef82d2720bbd668b4567",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "29f60f633701e329944c1aba",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "29f60f633701e329944c1aba",
                                "_tpl": "55d480c04bdc2d1d4e8b456a",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "12a64c3426b122b76feb386c",
                                "_tpl": "5649ab884bdc2ded0b8b457f",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "ffcc1cefd6795b8871ab2102",
                                "_tpl": "584924ec24597768f12ae244",
                                "parentId": "656e2f7f7abf06d9aaa0f635",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "656e2f7f7abf06d9aaa0f635",
                                "_tpl": "57ffb0062459777a045af529",
                                "parentId": "24f13e0a74dd6d36c48f1810",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "24f13e0a74dd6d36c48f1810",
                                "_tpl": "57dc334d245977597164366f",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "7b94e319c9b3f89aa0f429cc",
                                "_tpl": "59fc48e086f77463b1118392",
                                "parentId": "c627427301ee4c01c6bff235",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "1a0244cbbe6954ddf6505a3b",
                                "_tpl": "57fd23e32459772d0805bcf1",
                                "parentId": "c627427301ee4c01c6bff235",
                                "slotId": "mod_tactical_002",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "c627427301ee4c01c6bff235",
                                "_tpl": "5a957c3fa2750c00137fa5f7",
                                "parentId": "e068ce4693d5899c4d3e933b",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "e068ce4693d5899c4d3e933b",
                                "_tpl": "59d36a0086f7747e673f3946",
                                "parentId": "10fe0473bdc535e5c94aeeaa",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "10fe0473bdc535e5c94aeeaa",
                                "_tpl": "57dc2fa62459775949412633",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4b0b17371c16995595a66dbc",
                                "_tpl": "5c48a2c22e221602b313fb6c",
                                "parentId": "b729a51456a242b36875b297",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "b23da42ff3d12802383698f5",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "parentId": "b729a51456a242b36875b297",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "b13815618186d1ebcf609d36",
                                "_tpl": "58c157be86f77403c74b2bb6",
                                "parentId": "027104c9a80a150147cf921d",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "027104c9a80a150147cf921d",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "a2463ac84ab0fac5ab0b63ea",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "91f0bb9ae88e8baf830d1f8e",
                                "_tpl": "5c06595c0db834001a66af6c",
                                "parentId": "a2463ac84ab0fac5ab0b63ea",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "a2463ac84ab0fac5ab0b63ea",
                                "_tpl": "5dcbd6b46ec07c0c4347a564",
                                "parentId": "b729a51456a242b36875b297",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "2669dced2732939e29f5553c",
                                "_tpl": "5a34fd2bc4a282329a73b4c5",
                                "parentId": "c6c28019098286ca456044fe",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "c6c28019098286ca456044fe",
                                "_tpl": "5dcbe9431e1f4616d354987e",
                                "parentId": "b729a51456a242b36875b297",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "c9972584c4e5a9276820fd7c",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "99f9382f492cd8ded8890f39",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "99f9382f492cd8ded8890f39",
                                "_tpl": "5a33bab6c4a28200741e22f8",
                                "parentId": "9ac5a6b9a41c1d89fad756b2",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "9ac5a6b9a41c1d89fad756b2",
                                "_tpl": "5c052a900db834001a66acbd",
                                "parentId": "ea5e1874164f09157bb05a3a",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "ea5e1874164f09157bb05a3a",
                                "_tpl": "59db7eed86f77461f8380365",
                                "parentId": "b729a51456a242b36875b297",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "fd65603acf5f2e07dd95b4b3",
                                "_tpl": "5dfa3d7ac41b2312ea33362a",
                                "parentId": "b729a51456a242b36875b297",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "b729a51456a242b36875b297",
                                "_tpl": "5dcbd56fdbd3d91b3e5468d5",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "eb6accfb3ae1c1be43933484",
                                "_tpl": "5ba264f6d4351e0034777d52",
                                "parentId": "725f0048347e0f58ba155139",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "916167e0b42d37038d5f4e7e",
                                "_tpl": "5ba26acdd4351e003562908e",
                                "parentId": "725f0048347e0f58ba155139",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "451cb05e0099281ce835cd61",
                                "_tpl": "5ba26b01d4351e0085325a51",
                                "parentId": "725f0048347e0f58ba155139",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "f090114b3cbb489f465c6116",
                                "_tpl": "5ba26b17d4351e00367f9bdd",
                                "parentId": "725f0048347e0f58ba155139",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "362d66d3e08149fa3be55296",
                                "_tpl": "5bcf0213d4351e0085327c17",
                                "parentId": "725f0048347e0f58ba155139",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "725f0048347e0f58ba155139",
                                "_tpl": "5ba26383d4351e00334c93d9",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "Foldable": {
                                        "Folded": true
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2fe9f86e0ef373d6aef47a2a",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6fa575a6670282814ea8fd5d",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "08353d7b26ba4fdc477efb11",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9ae6cccc39630a3bd8207b98",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5e1122890ba59071ac3d76c2",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "06df04acf5dcbbd1f16b8279",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c28a0d1a0506bcc4df41e069",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e357f5471e5f89abaafdcd0c",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5851ecf8288f3e4e7a99f8a4",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0b6ddda3e11509b29d916870",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d6cdf4969071199e79609e17",
                                "_tpl": "5ba26586d4351e44f824b340",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e79ad4f397de5557a3af9e4d",
                                "_tpl": "5ba26586d4351e44f824b340",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "d4a64ac05bd1d9bf5155add6",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "86f7a5edbde9bc08c862a307",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d5f6eab01484ade2b68e6d27",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "86f7a5edbde9bc08c862a307",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9a7e250a2bb0d5f6dec45cfa",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "86f7a5edbde9bc08c862a307",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "57ae9e19e966f35cebb482fc",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "86f7a5edbde9bc08c862a307",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2f3d0689fa8e5e1b34fe1915",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "86f7a5edbde9bc08c862a307",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c219865cf384fc4609b1f776",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "86f7a5edbde9bc08c862a307",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f5b20e136fa9f9bc1e4e7475",
                                "_tpl": "63a39fc0af870e651d58e6ae",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fbda5ebd1ae4db5637d2e72c",
                                "_tpl": "591094e086f7747caa7bb2ef",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "449db4e73e64d5d542e3e6e9",
                                "_tpl": "5aafbcd986f7745e590fff23",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c1186bc97e4a9b855a266606",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4ac36b629a2f1a1ed8392c70",
                                "_tpl": "5c0e533786f7747fa23f4d47",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "62e8e65f54bfb6e33d1ba076",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c666dd8ed62258aa275d1872",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "331dd0aea155e98547420f26",
                                "_tpl": "5c0e531d86f7747fa23f4d42",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "315f019487da8300ff39000e",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2e984b263e5d0ebfe1644e82",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "449db4e73e64d5d542e3e6e9",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3809c1602320cb0f5873f9dc",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Tag": {
                                        "Color": 0,
                                        "Name": "ASR"
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0029a91c7801838427c243aa",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Tag": {
                                        "Color": 2,
                                        "Name": "SMG"
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0e730c24d5d305cef814209c",
                                "_tpl": "59e690b686f7746c9f75e848",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "76191a25e250f951b1b1a2a3",
                                "_tpl": "59e690b686f7746c9f75e848",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6eeff2dcdf734d18ec417364",
                                "_tpl": "59e68f6f86f7746c9f75e846",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "83d59dba118e7afe43ae03bd",
                                "_tpl": "59e68f6f86f7746c9f75e846",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "10bc8968718e303b63accfa8",
                                "_tpl": "59e68f6f86f7746c9f75e846",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f35423d4d0aadafaa26a7dba",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "759ffe3f99ad6aa932aed65c",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "768f28f6de037725d5276bfe",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "735d2785862e0da3236c677e",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fa6b97f236209cabadeff252",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3ae62db630be1e3ecd394a5c",
                                "_tpl": "5ba2678ad4351e44f824b344",
                                "upd": {
                                    "StackObjectsCount": 70
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "93303a0d25ccca5cefafc05c",
                                "_tpl": "5ba2678ad4351e44f824b344",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fc58067b2e2f0dccd7c02983",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "dbfc7bbbcc10129573a6c986",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3d153459e9944c0f87f4d896",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c4394f1112c00623ee5acb8c",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ff63d18f47f058abd6814fb6",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c442b77178f33666ed27e4f5",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a35bab7157066070a4400f8f",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b47a7360c1c7a8139fad95f7",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fc1a8d786b005422f7a1764d",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ff5950ddcaccdfc4754eaa98",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7f587e85675b0040024d45bc",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f2f45892111936c6820a3b31",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b2ba7fcfa9cf69cbb94b0f76",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "083c7d0b4fda2f123399e3de",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "0029a91c7801838427c243aa",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ea50eb4323653d43bea74e78",
                                "_tpl": "5d1b376e86f774252519444e",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 49,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b8b51ef05334c164ef6ee415",
                                "_tpl": "60a3c68c37ea821725773ef5",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 49,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "07a13a236ad547dae321e31d",
                                "_tpl": "633ec6ee025b096d320a3b15",
                                "parentId": "4ea191299e4f9cfc70a544d3",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "fe142c7238e98110a9b901fb",
                                "_tpl": "633ec8e4025b096d320a3b1e",
                                "parentId": "4ea191299e4f9cfc70a544d3",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "4ea191299e4f9cfc70a544d3",
                                "_tpl": "633ec7c2a6918cb895019c6c",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "location": {
                                    "x": 8,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5677e904ab0a38d8cdcbbe31",
                                "_tpl": "619f54a1d25cbd424731fb99",
                                "parentId": "59506455b03c4c5e4d5efa5b",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "15b8cd4c8ed30c75a0b02547",
                                "_tpl": "619f4cee4c58466fe1228435",
                                "parentId": "59506455b03c4c5e4d5efa5b",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "026b8ceaf911517f77b9fcd7",
                                "_tpl": "619f4d304c58466fe1228437",
                                "parentId": "59506455b03c4c5e4d5efa5b",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f27eced8d974eda36845d581",
                                "_tpl": "619f4bffd25cbd424731fb97",
                                "parentId": "59506455b03c4c5e4d5efa5b",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "59506455b03c4c5e4d5efa5b",
                                "_tpl": "61a4c8884f95bc3b2c5dc96f",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "location": {
                                    "x": 5,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d0cd39b871124bd9eeddc02a",
                                "_tpl": "5e4abb5086f77406975c9342",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1c66f78c16ca7fb9be5dc5e6",
                                "_tpl": "5ca2151486f774244a3b8d30",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 52,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "84a1ecd3d098925c735fd390",
                                "_tpl": "5a43957686f7742a2c2f11b0",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ee44433019272843b86bd9a9",
                                "_tpl": "628b9c7d45122232a872358f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 52,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e5bb41e31b4d64756593fc00",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Tag": {
                                        "Color": 1,
                                        "Name": "SNR"
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a6dbcb27cd09c7f890ec939f",
                                "_tpl": "5fc382a9d724d907e2077dab",
                                "upd": {
                                    "StackObjectsCount": 20
                                },
                                "parentId": "e5bb41e31b4d64756593fc00",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "79f46962e30bedfc962255b3",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "e5bb41e31b4d64756593fc00",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "8f3f8f3eccea250431c0bb48",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "e5bb41e31b4d64756593fc00",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9e255efeb384254e463516ca",
                                "_tpl": "59e690b686f7746c9f75e848",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "3809c1602320cb0f5873f9dc",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5f3b4a3f4975842f7c1d0367",
                                "_tpl": "5c1a1e3f2e221602b66cc4c2",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "03aa4d88bc29eec90a26f4c8",
                                "_tpl": "62963c18dbc8ab5f0d382d0b",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6205c07198f5ebf6a684e4ce",
                                "_tpl": "6389c6463485cf0eeb260715",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1e7873376891494723d76f09",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "41c3f6ad808568e6c1463e74",
                                "_tpl": "5d1b371186f774253763a656",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "MedKit": {
                                        "HpResource": 60
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fde0689f2de04486e6047881",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "68ca36724085fc3239204c58",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "68ca36724085fc3239204c58",
                                "_tpl": "5a33b2c9c4a282000c5a9511",
                                "parentId": "d48c3093ab12acde152f181b",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "d48c3093ab12acde152f181b",
                                "_tpl": "5a33a8ebc4a282000c5a950d",
                                "parentId": "75d5d876fd8f5d78271950c7",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "75d5d876fd8f5d78271950c7",
                                "_tpl": "587de4282459771bca0ec90b",
                                "parentId": "16e0f848bdd4d630ef7cc795",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "7567c7c8f9f428a9cc39adf5",
                                "_tpl": "56d5a2bbd2720bb8418b456a",
                                "parentId": "16e0f848bdd4d630ef7cc795",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "79cd73761611fde869a0f194",
                                "_tpl": "56d5a77ed2720b90418b4568",
                                "parentId": "0d2c2b56ed8cae0b5ed06c01",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "9a034b475a3c3893c275dee7",
                                "_tpl": "56d5a661d2720bd8418b456b",
                                "parentId": "0d2c2b56ed8cae0b5ed06c01",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "0d2c2b56ed8cae0b5ed06c01",
                                "_tpl": "56d5a407d2720bb3418b456b",
                                "parentId": "16e0f848bdd4d630ef7cc795",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "81e7cddd8968c0184ef1d54a",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 15
                                },
                                "parentId": "9bd380719a61265a8a92bfdc",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "9bd380719a61265a8a92bfdc",
                                "_tpl": "56d59948d2720bb7418b4582",
                                "parentId": "16e0f848bdd4d630ef7cc795",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "16e0f848bdd4d630ef7cc795",
                                "_tpl": "56d59856d2720bd8418b456a",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "c970ed297529ddd03506bc46",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "372f150ed91d25ab52bc7d6f",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b5e03e025b80885e7cebc53e",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0e12f3f191e0a29099aec2ba",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "478fb129b49c9b3fcd5102ab",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "25873266129fbc70ac00d423",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "de0896ec6199a9335f59001c",
                                "_tpl": "5c0558060db834001b735271",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "BuyRestrictionMax": 1,
                                    "BuyRestrictionCurrent": 0,
                                    "Togglable": {
                                        "On": true
                                    }
                                },
                                "parentId": "4857e4a76fd071c15e7dc5c7",
                                "slotId": "mod_nvg"
                            },
                            {
                                "_id": "4857e4a76fd071c15e7dc5c7",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 57,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1c54c1de1f4a3951118b58da",
                                "_tpl": "5c0fa877d174af02a012e1cf",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 57,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            }
                        ],
                        "questRaidItems": "5fe49444ae6628187a2e78b9",
                        "questStashItems": "5fe49444ae6628187a2e78ba",
                        "sortingTable": "60dca3da42ad9b706b369aca",
                        "stash": "5fe49444ae6628187a2e78b8"
                    },
                    "Notes": {
                        "Notes": []
                    },
                    "Quests": [],
                    "RagfairInfo": {
                        "isRatingGrowing": true,
                        "offers": [],
                        "rating": 0.2
                    },
                    "Skills": {
                        "Common": [
                            {
                                "Id": "BotReload",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "BotSound",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Endurance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Strength",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Vitality",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Health",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "StressResistance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Metabolism",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Immunity",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Perception",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Intellect",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Attention",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Charisma",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Memory",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Pistol",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Revolver",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "SMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Assault",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Shotgun",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Sniper",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "LMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "HMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Launcher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "AttachedLauncher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Throwing",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Melee",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "DMR",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "RecoilControl",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "AimDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "TroubleShooting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Surgery",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "CovertMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Search",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "MagDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Sniping",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "ProneMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "FieldMedicine",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "FirstAid",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "LightVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "HeavyVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "WeaponModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "AdvancedModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "NightOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "SilentOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Lockpicking",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "WeaponTreatment",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Freetrading",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Auctions",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Cleanoperations",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Barter",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Shadowconnections",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Taskperformance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Crafting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }
                        ],
                        "Mastering": [
                            {
                                "Id": "AK74",
                                "Progress": 2000.0
                            },
                            {
                                "Id": "M4",
                                "Progress": 1000.0
                            },
                            {
                                "Id": "MCX",
                                "Progress": 0
                            },
                            {
                                "Id": "MK47",
                                "Progress": 0
                            },
                            {
                                "Id": "GLOCK17",
                                "Progress": 0
                            }
                        ],
                        "Points": 0
                    },
                    "Stats": {
                        "Aggressor": null,
                        "CarriedQuestItems": [],
                        "DamageHistory": {
                            "BodyParts": [],
                            "LethalDamage": null,
                            "LethalDamagePart": "Head"
                        },
                        "DroppedItems": [],
                        "ExperienceBonusMult": 0,
                        "FoundInRaidItems": [],
                        "LastPlayerState": null,
                        "LastSessionDate": 0,
                        "OverallCounters": {
                            "Items": []
                        },
                        "SessionCounters": null,
                        "SessionExperienceMult": 0,
                        "SurvivorClass": "Unknown",
                        "TotalInGameTime": 0,
                        "TotalSessionExperience": 0,
                        "Victims": []
                    },
                    "TradersInfo": {},
                    "WishList": [],
                    "_id": "__REPLACEME__",
                    "aid": "__REPLACEME__",
                    "savage": "__REPLACEME__"
                },
                "dialogues": {
                    "SystemDialogs": {
                        "_id": "SystemDialogs",
                        "type": 2,
                        "messages": [
                            {
                                "_id": "23c6833b72eb074929fea852",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - PINEWOOD",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "4447b4aa655f81e85cfa8dcb",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "1b32345ecc3f97b67b749b92",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - TRAMBON",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "eca5ab0e79e393c26da8ede3",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "a70324ef2267d521da44360e",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - S00NS00N",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "062df729d8e0afdeaac79159",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "f9faf4251e25c5adbe95acf3",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - BARMALEY",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "48410cab740796f58b3f0dd0",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "b1aad66dc7c6ede7fd57b9e0",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - 1CLICKDRESSUP",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "1c7c4a8e146f39e0935d5ba8",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "241d339224ccb97f883d152d",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - You made it, good work. If something doesn't work.. then blame Philbo",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "54a93fc973ac971bfd643798",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "75c6e99c063c58c1598b7e5c",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - Happy New year! Best wishes, Battlestate Games team.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "25dc3b4e51b76731da466aa0",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "dec11453d4927e359bf0f833",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - Insert a msg from Chomp to who test the alpha.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "82823d570d0302a618d7dc41",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "15dd0fcd3b890d5a93806cc4",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "2023 - Happy Lunar New Year! May the year of the Rabbit bring good luck.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "3eafe9a004049895936d3a74",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "9c8cc85cd201b7b2b790a466",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "Ebook 1 - Thank you for purchasing of the first book in EFT series by A, Kontorovich. We are glad to give you this theme package with ingame items.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "e60da0973c1b9563d2205b07",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "29ef449595e1a91c877f549d",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691220190,
                                "text": "Ebook 2 - Thank you for purchasing of the second book in EFT series by A, Kontorovich. We are glad to give you this theme package with ingame items.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "ad9441f5a100d4fc75a61732",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            }
                        ],
                        "pinned": false,
                        "new": 0,
                        "attachmentsNew": 0
                    }
                },
                "suits": [
                    "5cd946231388ce000d572fe3",
                    "5cd945d71388ce000a659dfb"
                ],
                "trader": {
                    "initialLoyaltyLevel": 1,
                    "initialSalesSum": 2600000,
                    "initialStanding": 0.2,
                    "jaegerUnlocked": false
                },
                "weaponbuilds": {}
            },
            "usec": {
                "character": {
                    "BackendCounters": {},
                    "Bonuses": [
                        {
                            "templateId": "566abbc34bdc2d92178b4576",
                            "type": "StashSize"
                        },
                        {
                            "templateId": "5811ce572459770cba1a34ea",
                            "type": "StashSize"
                        },
                        {
                            "templateId": "5811ce662459770f6f490f32",
                            "type": "StashSize"
                        },
                        {
                            "templateId": "5811ce772459770e9e5f9532",
                            "type": "StashSize"
                        }
                    ],
                    "ConditionCounters": {
                        "Counters": []
                    },
                    "Customization": {
                        "Body": "5cde95d97d6c8b647a3769b0",
                        "Feet": "5cde95ef7d6c8b04713c4f2d",
                        "Hands": "5cde95fa7d6c8b04737c2d13",
                        "Head": "__REPLACEME__"
                    },
                    "Encyclopedia": {
                        "5447a9cd4bdc2dbd208b4567": false,
                        "5448bd6b4bdc2dfc2f8b4569": false,
                        "5448be9a4bdc2dfd2f8b456a": true,
                        "5448c12b4bdc2d02308b456f": false,
                        "5448fee04bdc2dbc018b4567": false,
                        "5449016a4bdc2d6f028b456f": false,
                        "54491bb74bdc2d09088b4567": false,
                        "544a11ac4bdc2d470e8b456a": false,
                        "544a38634bdc2d58388b4568": false,
                        "544a5caa4bdc2d1a388b4568": false,
                        "544a5cde4bdc2d39388b456b": false,
                        "544fb25a4bdc2dfb738b4567": false,
                        "544fb3364bdc2d34748b456a": false,
                        "544fb37f4bdc2dee738b4567": false,
                        "544fb3f34bdc2d03748b456a": true,
                        "544fb45d4bdc2dee738b4568": true,
                        "54527a984bdc2d4e668b4567": false,
                        "545cdae64bdc2d39198b4568": true,
                        "545cdb794bdc2d3a198b456a": true,
                        "557ff21e4bdc2d89578b4586": false,
                        "557ffd194bdc2d28148b457f": false,
                        "55801eed4bdc2d89578b4588": true,
                        "559ba5b34bdc2d1f1a8b4582": true,
                        "55d355e64bdc2d962f8b4569": false,
                        "55d3632e4bdc2d972f8b4569": false,
                        "55d44fd14bdc2d962f8b456e": false,
                        "55d459824bdc2d892f8b4573": false,
                        "55d482194bdc2d1d4e8b456b": true,
                        "55d4887d4bdc2d962f8b4570": false,
                        "55d4ae6c4bdc2d8b2f8b456e": false,
                        "55d4af3a4bdc2d972f8b456f": false,
                        "55d4b9964bdc2d1d4e8b456e": false,
                        "55d5f46a4bdc2d1b198b4567": false,
                        "55d7217a4bdc2d86028b456d": false,
                        "56083e1b4bdc2dc8488b4572": true,
                        "56083eab4bdc2d26448b456a": true,
                        "560d5e524bdc2d25448b4571": false,
                        "560e620e4bdc2d724b8b456b": true,
                        "5644bd2b4bdc2d3b4c8b4572": true,
                        "5645bc214bdc2d363b8b4571": true,
                        "5645bcc04bdc2d363b8b4572": false,
                        "5648a7494bdc2d9d488b4583": false,
                        "5648b0744bdc2d363b8b4578": false,
                        "5649aa744bdc2ded0b8b457e": false,
                        "5649ad3f4bdc2df8348b4585": false,
                        "5649af094bdc2df8348b4586": false,
                        "5649b0544bdc2d1b2b8b458a": true,
                        "5649b1c04bdc2d16268b457c": false,
                        "5649be884bdc2d79388b4577": false,
                        "564ca99c4bdc2d16268b4589": false,
                        "567143bf4bdc2d1a0f8b4567": true,
                        "5696686a4bdc2da3298b456a": false,
                        "569668774bdc2da2298b4568": false,
                        "56d59856d2720bd8418b456a": false,
                        "56d59948d2720bb7418b4582": false,
                        "56d59d3ad2720bdb418b4577": false,
                        "56d5a1f7d2720bb3418b456a": false,
                        "56d5a2bbd2720bb8418b456a": true,
                        "56d5a407d2720bb3418b456b": true,
                        "56d5a661d2720bd8418b456b": false,
                        "56d5a77ed2720b90418b4568": false,
                        "56dfef82d2720bbd668b4567": true,
                        "56ea8222d2720b69698b4567": true,
                        "56ea8d2fd2720b7c698b4570": false,
                        "570fd6c2d2720bc6458b457f": false,
                        "572b7fa524597762b747ce82": false,
                        "57347d7224597744596b4e72": false,
                        "57347da92459774491567cf5": false,
                        "573718ba2459775a75491131": false,
                        "5751a25924597722c463c472": false,
                        "5755356824597772cb798962": false,
                        "5755383e24597772cb798966": false,
                        "57c5ac0824597754771e88a9": false,
                        "57cd379a24597778e7682ecf": false,
                        "57dc2fa62459775949412633": false,
                        "57dc324a24597759501edc20": true,
                        "57dc32dc245977596d4ef3d3": false,
                        "57dc334d245977597164366f": true,
                        "57dc347d245977596754e7a1": false,
                        "5811ce772459770e9e5f9532": false,
                        "584984812459776a704a82a6": true,
                        "5857a8bc2459772bad15db29": false,
                        "58864a4f2459770fcc257101": true,
                        "5887431f2459777e1612938f": true,
                        "58948c8e86f77409493f7266": true,
                        "58949dea86f77409483e16a8": true,
                        "58949edd86f77409483e16a9": true,
                        "5894a05586f774094708ef75": false,
                        "5894a13e86f7742405482982": true,
                        "5894a2c386f77427140b8342": true,
                        "5894a42086f77426d2590762": true,
                        "5894a51286f77426d13baf02": true,
                        "5894a5b586f77426d2590767": true,
                        "5894a73486f77426d259076c": true,
                        "5894a81786f77427140b8347": true,
                        "58d3db5386f77426186285a0": false,
                        "58dd3ad986f77403051cba8f": false,
                        "590c5f0d86f77413997acfab": false,
                        "590c657e86f77412b013051d": true,
                        "590c661e86f7741e566b646a": false,
                        "590c678286f77426c9660122": true,
                        "590c695186f7741e566b64a2": false,
                        "5926bb2186f7744b1c6c6e60": true,
                        "5926c0df86f77462f647f764": true,
                        "5926c32286f774616e42de99": true,
                        "5926c36d86f77467a92a8629": true,
                        "5926c3b286f774640d189b6b": true,
                        "5926d2be86f774134d668e4e": true,
                        "5926d3c686f77410de68ebc8": true,
                        "5926e16e86f7742f5a0f7ecb": true,
                        "592c2d1a86f7746dbe2af32a": true,
                        "595cf16b86f77427440c32e2": true,
                        "59bffbb386f77435b379b9c2": true,
                        "59bffc1f86f77435b128b872": true,
                        "59c6633186f7740cf0493bb9": true,
                        "59ccfdba86f7747f2109a587": true,
                        "59d36a0086f7747e673f3946": true,
                        "5a0c27731526d80618476ac4": false,
                        "5aa2a7e8e5b5b00016327c16": false,
                        "5aa7d03ae5b5b00016327db5": false,
                        "5aafbde786f774389d0cbc0f": false,
                        "5ab8f39486f7745cd93a1cca": false,
                        "5ae30bad5acfc400185c2dc4": false,
                        "5ae30db85acfc408fb139a05": false,
                        "5ae30e795acfc408fb139a0b": false,
                        "5af0454c86f7746bf20992e8": false,
                        "5b44c8ea86f7742d1627baf1": false,
                        "5bfea6e90db834001b7347f3": false,
                        "5bfea7ad0db834001c38f1ee": false,
                        "5bfeaa0f0db834001b734927": false,
                        "5bfeb32b0db834001a6694d9": false,
                        "5bfebc320db8340019668d79": false,
                        "5bfebc5e0db834001a6694e5": false,
                        "5c0e530286f7747fa1419862": false,
                        "5c0e655586f774045612eeb2": false,
                        "5c0e9f2c86f77432297fe0a3": false,
                        "5c165d832e2216398b5a7e36": false,
                        "5c18b90d2e2216152142466b": false,
                        "5c18b9192e2216398b5a8104": false,
                        "5c488a752e221602b412af63": false,
                        "5c48a14f2e2216152006edd7": false,
                        "5c48a2852e221602b21d5923": false,
                        "5c48a2a42e221602b66d1e07": false,
                        "5c48a2c22e221602b313fb6c": false,
                        "5cadc190ae921500103bb3b6": false,
                        "5cadc1c6ae9215000f2775a4": false,
                        "5cadc2e0ae9215051e1c21e7": false,
                        "5cadc390ae921500126a77f1": false,
                        "5cadc431ae921500113bb8d5": false,
                        "5cadc55cae921500103bb3be": false,
                        "5cadd919ae921500126a77f3": false,
                        "5cadd940ae9215051e1c2316": false,
                        "5d02778e86f774203e7dedbe": false,
                        "5d02797c86f774203f38e30a": false,
                        "5d1b36a186f7742523398433": false,
                        "5d1b371186f774253763a656": false,
                        "5d2f213448f0355009199284": false,
                        "5d403f9186f7743cac3f229b": false,
                        "5d5d85c586f774279a21cbdb": false,
                        "5d5d940f86f7742797262046": false,
                        "5d5e9c74a4b9364855191c40": false,
                        "5e2af47786f7746d404f3aaa": false,
                        "5e2af4a786f7746d3f3c3400": false,
                        "5e4d34ca86f774264f758330": false,
                        "5e831507ea0a7c419c2f9bd9": false,
                        "5e8488fa988a8701445df1e4": false,
                        "5e870397991fd70db46995c8": false,
                        "5e87071478f43e51ca2de5e1": false,
                        "5e87076ce2db31558c75a11d": false,
                        "5e87080c81c4ed43e83cefda": false,
                        "5e8708d4ae379e67d22e0102": false,
                        "5e87114fe2db31558c75a120": false,
                        "5e87116b81c4ed43e83cefdd": false,
                        "5e9dcf5986f7746c417435b3": false,
                        "5f4f9eb969cdc30ff33f09db": false
                    },
                    "Health": {
                        "BodyParts": {
                            "Chest": {
                                "Health": {
                                    "Current": 170,
                                    "Maximum": 170
                                }
                            },
                            "Head": {
                                "Health": {
                                    "Current": 70,
                                    "Maximum": 70
                                }
                            },
                            "LeftArm": {
                                "Health": {
                                    "Current": 120,
                                    "Maximum": 120
                                }
                            },
                            "LeftLeg": {
                                "Health": {
                                    "Current": 130,
                                    "Maximum": 130
                                }
                            },
                            "RightArm": {
                                "Health": {
                                    "Current": 120,
                                    "Maximum": 120
                                }
                            },
                            "RightLeg": {
                                "Health": {
                                    "Current": 130,
                                    "Maximum": 130
                                }
                            },
                            "Stomach": {
                                "Health": {
                                    "Current": 140,
                                    "Maximum": 140
                                }
                            }
                        },
                        "Energy": {
                            "Current": 100,
                            "Maximum": 100
                        },
                        "Hydration": {
                            "Current": 100,
                            "Maximum": 100
                        },
                        "Temperature": {
                            "Current": 36.6,
                            "Maximum": 40
                        },
                        "UpdateTime": 1608817166
                    },
                    "Hideout": {
                        "Areas": [{
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 4,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 3
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 0
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 1
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 2
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 4
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 5
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 6
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 7
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 8
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 9
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 3,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 10
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 11
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 12
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 13
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 14
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 15
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 16
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": false,
                                "slots": [],
                                "type": 17
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 18
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 19
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 20
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 21
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 22
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 23
                            }
                        ],
                        "Improvements": {},
                        "Production": {}
                    },
                    "Info": {
                        "AccountType": 0,
                        "BannedState": false,
                        "BannedUntil": 0,
                        "Bans": [],
                        "Experience": 0,
                        "GameVersion": "edge_of_darkness",
                        "IsStreamerModeAvailable": true,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 2,
                        "Nickname": "__REPLACEME__",
                        "NicknameChangeDate": 0,
                        "RegistrationDate": "__REPLACEME__",
                        "SavageLockTime": 0,
                        "Settings": {
                            "BotDifficulty": "easy",
                            "Experience": -1,
                            "Role": "assault"
                        },
                        "Side": "Usec",
                        "Voice": "__REPLACEME__",
                        "lockedMoveCommands": false
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "5fe49a0e2694b0755a50476c",
                        "fastPanel": {},
                        "items": [
                            {
                                "_id": "5fe49a0e2694b0755a50476c",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504755",
                                "_tpl": "5447a9cd4bdc2dbd208b4567",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "FirstPrimaryWeapon",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504749",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "parentId": "5fe49a0e2694b0755a504755",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50474b",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "parentId": "5fe49a0e2694b0755a504755",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50474a",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a50474b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504751",
                                "_tpl": "55d355e64bdc2d962f8b4569",
                                "parentId": "5fe49a0e2694b0755a504755",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50474e",
                                "_tpl": "55d3632e4bdc2d972f8b4569",
                                "parentId": "5fe49a0e2694b0755a504751",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50474c",
                                "_tpl": "609269c3b0e443224b421cc1",
                                "parentId": "5fe49a0e2694b0755a50474e",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50474d",
                                "_tpl": "56ea8d2fd2720b7c698b4570",
                                "parentId": "5fe49a0e2694b0755a50474e",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "8a42d6f498315c2e8372e7ac",
                                "_tpl": "55d4af3a4bdc2d972f8b456f",
                                "parentId": "5fe49a0e2694b0755a50474d",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50474f",
                                "_tpl": "55d459824bdc2d892f8b4573",
                                "parentId": "5fe49a0e2694b0755a504751",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "6396b722d604e334650f972e",
                                "_tpl": "637f57b78d137b27f70c496a",
                                "parentId": "5fe49a0e2694b0755a50474f",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504750",
                                "_tpl": "55d5f46a4bdc2d1b198b4567",
                                "parentId": "5fe49a0e2694b0755a504751",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504753",
                                "_tpl": "5c793fb92e221644f31bfb64",
                                "parentId": "5fe49a0e2694b0755a504755",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504752",
                                "_tpl": "5d135ecbd7ad1a21c176542e",
                                "parentId": "5fe49a0e2694b0755a504753",
                                "slotId": "mod_stock_000"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504754",
                                "_tpl": "55d44fd14bdc2d962f8b456e",
                                "parentId": "5fe49a0e2694b0755a504755",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504756",
                                "_tpl": "54491bb74bdc2d09088b4567",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "Scabbard",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504757",
                                "_tpl": "572b7fa524597762b747ce82",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "FaceCover",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504758",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "Headwear",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504760",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50475a",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504760",
                                "slotId": "1"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504759",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a50475a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50475c",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504760",
                                "slotId": "2"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50475b",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a50475c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50475e",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504760",
                                "slotId": "3"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50475d",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a50475e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50475f",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504760",
                                "slotId": "4",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504761",
                                "_tpl": "5857a8bc2459772bad15db29",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504765",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504762",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504765",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504763",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504765",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504764",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504765",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504766",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "ArmorVest",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50476a",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504767",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a50476a",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504768",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a50476a",
                                "slotId": "pocket2",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504769",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a50476a",
                                "slotId": "pocket3",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50476b",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504876",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50476d",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50476e",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 9
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50476f",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 14
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504771",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 4
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504770",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504771",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504773",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 14
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504772",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a504773",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504774",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504775",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 9,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 220
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504776",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504777",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504779",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 15
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504778",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a504779",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50477a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50477b",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50477d",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 14
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50477c",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a50477d",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50477e",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 13
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50477f",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504780",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 220
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504781",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504782",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 14
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504783",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 13
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504785",
                                "_tpl": "5bfeaa0f0db834001b734927",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504784",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a504785",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504786",
                                "_tpl": "5e4d34ca86f774264f758330",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 11
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504787",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504788",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 6,
                                    "y": 3
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504789",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50478a",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50478b",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 3
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50478c",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50478d",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50478f",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 6
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50478e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a50478f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504790",
                                "_tpl": "5e4d34ca86f774264f758330",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 9
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504791",
                                "_tpl": "5d403f9186f7743cac3f229b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504792",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 6,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504793",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504794",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504795",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504796",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504797",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504798",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504799",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50479b",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 5
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50479a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a50479b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50479c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50479d",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 9
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50479e",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50479f",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a0",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a1",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a3",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a2",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047a3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a5",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 6
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047a5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a7",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a6",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047a7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a9",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047a8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047a9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ab",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047aa",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047ab",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ac",
                                "_tpl": "5751a89d24597722aa0e8db0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ae",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 3,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ad",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a5047ae",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047af",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b1",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b2",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b3",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 2
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b6",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 3
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b5",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047b6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b8",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047b8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047b9",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ba",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047bb",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 8
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047bc",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047bd",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047be",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500000
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047bf",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500000
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c1",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 14
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c0",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a5047c1",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c2",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 3
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c3",
                                "_tpl": "569668774bdc2da2298b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 2
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c5",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 6
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047c5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c7",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c6",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047c7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c9",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047c8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047c9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047cb",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ca",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a5047cb",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047cc",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 16
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047cd",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 15
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ce",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047cf",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 28
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d0",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d1",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 27
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d2",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d3",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d4",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d5",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d6",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d7",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d8",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047d9",
                                "_tpl": "63737f448b28897f2802b874",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 85,
                                        "MaxDurability": 85
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047da",
                                "_tpl": "5645bcc04bdc2d363b8b4572",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 21
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047db",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047dc",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047dd",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047de",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047df",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e0",
                                "_tpl": "603409c80ca681766b6a0fb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 22
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e1",
                                "_tpl": "618b9643526131765025ab35",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 19
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f2c8d599fb9c70037eccb503",
                                "_tpl": "618b9671d14d6d5ab879c5ea",
                                "parentId": "5fe49a0e2694b0755a5047e1",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e2",
                                "_tpl": "5a37cb10c4a282329a73b4e7",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 16
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e3",
                                "_tpl": "61bca7cda0eae612383adf57",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 25,
                                        "MaxDurability": 25
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e4",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 25,
                                        "MaxDurability": 25
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e5",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e6",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 6
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e7",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 19
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e8",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 19
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047e9",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047eb",
                                "_tpl": "55802d5f4bdc2dac148b458e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 24
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ea",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a5047eb",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ec",
                                "_tpl": "5d1b371186f774253763a656",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 60
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ed",
                                "_tpl": "5d1b36a186f7742523398433",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ee",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ef",
                                "_tpl": "603409c80ca681766b6a0fb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 23
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f0",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f1",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 5
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f2",
                                "_tpl": "5d5d940f86f7742797262046",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 27
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f3",
                                "_tpl": "57cd379a24597778e7682ecf",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 0,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f4",
                                "_tpl": "544a5caa4bdc2d1a388b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 22
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f5",
                                "_tpl": "61bc85697113f767765c7fe7",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 22
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f6",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f7",
                                "_tpl": "584924ec24597768f12ae244",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f8",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047f9",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 21
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047fa",
                                "_tpl": "590c657e86f77412b013051d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 1800
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047fb",
                                "_tpl": "5b40e2bc5acfc40016388216",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 27,
                                        "MaxDurability": 27
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047fd",
                                "_tpl": "55802d5f4bdc2dac148b458e",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 3,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047fc",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a5047fd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047fe",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a5047ff",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 400
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504800",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504802",
                                "_tpl": "55802d5f4bdc2dac148b458e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 24
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504801",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a504802",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504803",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504804",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 3
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504805",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504806",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504807",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504808",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504809",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50480a",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 2
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50480c",
                                "_tpl": "5bfeaa0f0db834001b734927",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 19
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50480b",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a50480c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50480e",
                                "_tpl": "5bfeaa0f0db834001b734927",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 19
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50480d",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a50480e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504810",
                                "_tpl": "5bfeaa0f0db834001b734927",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50480f",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a504810",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504811",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 19
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504812",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504813",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504815",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504814",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504815",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504817",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 7
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504816",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504817",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504819",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 6
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504818",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504819",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50481a",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 30
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50481b",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 30
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50481c",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 38
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50481d",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50481e",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 39
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "Resource": {
                                        "Value": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50481f",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 16
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504820",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 21
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504821",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 23
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504822",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504823",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504824",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "949370216f876002bd722808",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "9f54324c3a7311b87414baca",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "949370216f876002bd722808",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "7de96b8776e43bb202da1f2e",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "949370216f876002bd722808",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "6e16deec4d7cdfd3291dc9dd",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "949370216f876002bd722808",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "a15a09f60f424569fa45215d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6e16deec4d7cdfd3291dc9dd",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5204dcf71df4058a57db47a9",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "7de96b8776e43bb202da1f2e",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "6dfc6abaeeb61e4f6fdf0137",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "2d3d6719cc84686040676e2b",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "308c20f4aac0dba4933af892",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "91af256b92e96ca4909c161c",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "308c20f4aac0dba4933af892",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "2d3d6719cc84686040676e2b",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "308c20f4aac0dba4933af892",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "4b56a8676d79a2f204e89ed7",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "308c20f4aac0dba4933af892",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "e95eaec318a2a04bcb9cfa86",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "4b56a8676d79a2f204e89ed7",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "958c6ceb086184bc79ebe2f3",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "efafc5354c400c3e5beda375",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "7b4142dc3408b8e5060dcb81",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "7de96b8776e43bb202da1f2e",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "26c842f363835266c1bd3be0",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "86ef6871033bfc7ab7d15686",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "26c842f363835266c1bd3be0",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "efafc5354c400c3e5beda375",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "26c842f363835266c1bd3be0",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "1c50864c04393d332a57640a",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "26c842f363835266c1bd3be0",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "b91d0f1934044c87c3de01b8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1c50864c04393d332a57640a",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "2de37b866b505199cc302858",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "2d3d6719cc84686040676e2b",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "3a718390703aafda580aa8c8",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "6b4077c9256b14cf6eead9c9",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504843",
                                "_tpl": "5447a9cd4bdc2dbd208b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 14
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504837",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "parentId": "5fe49a0e2694b0755a504843",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504839",
                                "_tpl": "5d1340cad7ad1a0b0b249869",
                                "parentId": "5fe49a0e2694b0755a504843",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504838",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a504839",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50483f",
                                "_tpl": "55d355e64bdc2d962f8b4569",
                                "parentId": "5fe49a0e2694b0755a504843",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50483c",
                                "_tpl": "55d3632e4bdc2d972f8b4569",
                                "parentId": "5fe49a0e2694b0755a50483f",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50483a",
                                "_tpl": "609269c3b0e443224b421cc1",
                                "parentId": "5fe49a0e2694b0755a50483c",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50483b",
                                "_tpl": "56ea8d2fd2720b7c698b4570",
                                "parentId": "5fe49a0e2694b0755a50483c",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "8a42d6f498315c2e8372e7ac",
                                "_tpl": "55d4af3a4bdc2d972f8b456f",
                                "parentId": "5fe49a0e2694b0755a50483b",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50483d",
                                "_tpl": "55d459824bdc2d892f8b4573",
                                "parentId": "5fe49a0e2694b0755a50483f",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "6396b722d604e334650f972e",
                                "_tpl": "637f57b78d137b27f70c496a",
                                "parentId": "5fe49a0e2694b0755a50483d",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50483e",
                                "_tpl": "55d5f46a4bdc2d1b198b4567",
                                "parentId": "5fe49a0e2694b0755a50483f",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504841",
                                "_tpl": "5c793fb92e221644f31bfb64",
                                "parentId": "5fe49a0e2694b0755a504843",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504840",
                                "_tpl": "5d135ecbd7ad1a21c176542e",
                                "parentId": "5fe49a0e2694b0755a504841",
                                "slotId": "mod_stock_000"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504842",
                                "_tpl": "55d44fd14bdc2d962f8b456e",
                                "parentId": "5fe49a0e2694b0755a504843",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50484c",
                                "_tpl": "5926bb2186f7744b1c6c6e60",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 6
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504845",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "5fe49a0e2694b0755a50484c",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504844",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504845",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50484a",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "5fe49a0e2694b0755a50484c",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "d84986aacbc96a1c41368144",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "5fe49a0e2694b0755a50484a",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "8e48b26fb5815adc244d2ae8",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "5fe49a0e2694b0755a504849",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504846",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "5fe49a0e2694b0755a50484a",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504847",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "5fe49a0e2694b0755a50484a",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504848",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "5fe49a0e2694b0755a50484a",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504849",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "5fe49a0e2694b0755a50484a",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50484b",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "5fe49a0e2694b0755a50484c",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504855",
                                "_tpl": "5926bb2186f7744b1c6c6e60",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 6
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50484e",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "5fe49a0e2694b0755a504855",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50484d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a50484e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504853",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "5fe49a0e2694b0755a504855",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "d84986aacbc96a1c41368144",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "5fe49a0e2694b0755a504853",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "8e48b26fb5815adc244d2ae8",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "5fe49a0e2694b0755a504852",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50484f",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "5fe49a0e2694b0755a504853",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504850",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "5fe49a0e2694b0755a504853",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504851",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "5fe49a0e2694b0755a504853",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504852",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "5fe49a0e2694b0755a504853",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504854",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "5fe49a0e2694b0755a504855",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504867",
                                "_tpl": "5e870397991fd70db46995c8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 16
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504860",
                                "_tpl": "5e87071478f43e51ca2de5e1",
                                "parentId": "5fe49a0e2694b0755a504867",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50485f",
                                "_tpl": "5e8708d4ae379e67d22e0102",
                                "parentId": "5fe49a0e2694b0755a504860",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504861",
                                "_tpl": "5eea21647547d6330471b3c9",
                                "parentId": "5fe49a0e2694b0755a504867",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504863",
                                "_tpl": "5e87080c81c4ed43e83cefda",
                                "parentId": "5fe49a0e2694b0755a504867",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504862",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "5fe49a0e2694b0755a504863",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504864",
                                "_tpl": "5e87116b81c4ed43e83cefdd",
                                "parentId": "5fe49a0e2694b0755a504867",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504865",
                                "_tpl": "5eeb2ff5ea4f8b73c827350b",
                                "parentId": "5fe49a0e2694b0755a504867",
                                "slotId": "mod_mount",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504866",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "5fe49a0e2694b0755a504867",
                                "slotId": "patron_in_weapon"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50486c",
                                "_tpl": "5bfea6e90db834001b7347f3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 18
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504869",
                                "_tpl": "5bfeaa0f0db834001b734927",
                                "parentId": "5fe49a0e2694b0755a50486c",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504868",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a504869",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50486a",
                                "_tpl": "5bfeb32b0db834001a6694d9",
                                "parentId": "5fe49a0e2694b0755a50486c",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50486b",
                                "_tpl": "5bfebc320db8340019668d79",
                                "parentId": "5fe49a0e2694b0755a50486c",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "dd365c3c05d799812276fd79",
                                "_tpl": "5d026791d7ad1a04a067ea63",
                                "parentId": "5fe49a0e2694b0755a50486b",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "e0c81c85aa78a1c3a638552a",
                                "_tpl": "5bfebc530db834001d23eb65",
                                "parentId": "5fe49a0e2694b0755a50486c",
                                "slotId": "mod_mount",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504875",
                                "_tpl": "5c488a752e221602b412af63",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 27
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50486d",
                                "_tpl": "5dcbd6dddbd3d91b3e5468de",
                                "parentId": "5fe49a0e2694b0755a504875",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50486f",
                                "_tpl": "55802d5f4bdc2dac148b458e",
                                "parentId": "5fe49a0e2694b0755a504875",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a50486e",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "parentId": "5fe49a0e2694b0755a50486f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504871",
                                "_tpl": "5dcbd6b46ec07c0c4347a564",
                                "parentId": "5fe49a0e2694b0755a504875",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504870",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "parentId": "5fe49a0e2694b0755a504871",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504873",
                                "_tpl": "5c48a2852e221602b21d5923",
                                "parentId": "5fe49a0e2694b0755a504875",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504872",
                                "_tpl": "5cf6937cd7f00c056c53fb39",
                                "parentId": "5fe49a0e2694b0755a504873",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504874",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "parentId": "5fe49a0e2694b0755a504875",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "ab1c9261ba343871ea74cf27",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "5fe49a0e2694b0755a504871",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "30ae8fecd17151e959ee2219",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "parentId": "5fe49a0e2694b0755a504871",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "1a87f93f35eef3a8e8ef7a8e",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "parentId": "5fe49a0e2694b0755a504871",
                                "slotId": "mod_mount_002"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504878",
                                "_tpl": "5963866b86f7747bfa1c4462"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504877",
                                "_tpl": "5963866286f7747bf429b572"
                            },
                            {
                                "_id": "60dca3da42ad9b706b369aca",
                                "_tpl": "602543c13fee350cd564d032"
                            },
                            {
                                "_id": "3a0d0653e54f0a1cac458e7d",
                                "_tpl": "AB-PRT-Usec",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "e6efa3aec4779fa91b8e2e69",
                                "_tpl": "59fb023c86f7746d0d4b423c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "52472cb6a2e32352e558e3e9",
                                "_tpl": "59fb023c86f7746d0d4b423c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "64403ef7b8c861e94d24f3c1",
                                "_tpl": "57c55efc2459772d2c6271e7",
                                "parentId": "d9c2fa64af4c1a17f41e5850",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a34cb1c2d498d9817c823b08",
                                "_tpl": "5fc23426900b1d5091531e15",
                                "parentId": "d9c2fa64af4c1a17f41e5850",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "af3f040b170f63bcefdedbbc",
                                "_tpl": "5fc2369685fd526b824a5713",
                                "parentId": "b8e0f762bac66708c58f6ca8",
                                "slotId": "mod_stock_000",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b8e0f762bac66708c58f6ca8",
                                "_tpl": "5649be884bdc2d79388b4577",
                                "parentId": "d9c2fa64af4c1a17f41e5850",
                                "slotId": "mod_stock_001",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "49a27aa00bb813b1010c6b65",
                                "_tpl": "5fc23636016cce60e8341b05",
                                "parentId": "a73326b39082ab75f4914681",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "1c31701f727171288862be7f",
                                "_tpl": "5fc2360f900b1d5091531e19",
                                "parentId": "a73326b39082ab75f4914681",
                                "slotId": "mod_gas_block",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a73326b39082ab75f4914681",
                                "_tpl": "5fc23678ab884124df0cd590",
                                "parentId": "91a409deddc178162246e5ba",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "72d15653a4ac4cd69e53965e",
                                "_tpl": "5fc235db2770a0045c59c683",
                                "parentId": "91a409deddc178162246e5ba",
                                "slotId": "mod_handguard",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "91a409deddc178162246e5ba",
                                "_tpl": "5fc278107283c4046c581489",
                                "parentId": "d9c2fa64af4c1a17f41e5850",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "d9c2fa64af4c1a17f41e5850",
                                "_tpl": "5fc22d7c187fea44d52eda44",
                                "parentId": "e6efa3aec4779fa91b8e2e69",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c4699b3961e9c54e119c03f3",
                                "_tpl": "57af48872459771f0b2ebf11",
                                "parentId": "d78c0cf68e8d86e71a37e6a6",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "a19adb8034da2e7e4c607c7d",
                                "_tpl": "5df8f541c41b2312ea3335e3",
                                "parentId": "d78c0cf68e8d86e71a37e6a6",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "b33d33e1a5780acfc1ca6fe7",
                                "_tpl": "5fc2369685fd526b824a5713",
                                "parentId": "fbab498c15e95761272fc4c4",
                                "slotId": "mod_stock_000"
                            },
                            {
                                "_id": "fbab498c15e95761272fc4c4",
                                "_tpl": "5649be884bdc2d79388b4577",
                                "parentId": "d78c0cf68e8d86e71a37e6a6",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "947d7024179fdcdec4e1de8a",
                                "_tpl": "618ba27d9008e4636a67f61d",
                                "parentId": "b6c6778523c21b4330ae894d",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "1e7298f7d52af1288b9a2067",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "5d54b368f4e0510ee315d99a",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "5d54b368f4e0510ee315d99a",
                                "_tpl": "618ba92152ecee1505530bd3",
                                "parentId": "b6c6778523c21b4330ae894d",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "b6c6778523c21b4330ae894d",
                                "_tpl": "618bab21526131765025ab3f",
                                "parentId": "8a853f19b0ae944587bf9a82",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "8b36d52de50732702393acd1",
                                "_tpl": "5dfa3d2b0dee1b22f862eade",
                                "parentId": "ac0db7d93941f728c95128a1",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "ac0db7d93941f728c95128a1",
                                "_tpl": "5dfa3cd1b33c0951220c079b",
                                "parentId": "4c3e8622b5641665607dd837",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "2742c5280b2d167f76281090",
                                "_tpl": "5dfa3d45dfc58d14537c20b0",
                                "parentId": "4c3e8622b5641665607dd837",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "4c3e8622b5641665607dd837",
                                "_tpl": "5df917564a9f347bc92edca3",
                                "parentId": "8a853f19b0ae944587bf9a82",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "0098ec12f84324b679f4ca9d",
                                "_tpl": "544909bb4bdc2d6f028b4577",
                                "parentId": "c9c7e3c21e54e6bc9a1cd820",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "67dffd58aee295ef79d96f2b",
                                "_tpl": "5dfa3d950dee1b22f862eae0",
                                "parentId": "c9c7e3c21e54e6bc9a1cd820",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "d0141cc55545d0820ddcd841",
                                "_tpl": "57cffcd624597763133760c5",
                                "parentId": "c9c7e3c21e54e6bc9a1cd820",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "c9c7e3c21e54e6bc9a1cd820",
                                "_tpl": "5df916dfbb49d91fb446d6b9",
                                "parentId": "8a853f19b0ae944587bf9a82",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "97b7ff13fbb917f445059003",
                                "_tpl": "5dfa3d7ac41b2312ea33362a",
                                "parentId": "8a853f19b0ae944587bf9a82",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "8a853f19b0ae944587bf9a82",
                                "_tpl": "5df8e4080b92095fd441e594",
                                "parentId": "d78c0cf68e8d86e71a37e6a6",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "263a3ce220806b2265ee4553",
                                "_tpl": "5df8e085bb49d91fb446d6a8",
                                "parentId": "d78c0cf68e8d86e71a37e6a6",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "d78c0cf68e8d86e71a37e6a6",
                                "_tpl": "5df8ce05b11454561e39243b",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "e6efa3aec4779fa91b8e2e69",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2ed1c8315388d4589ac7766b",
                                "_tpl": "59db3a1d86f77429e05b4e92",
                                "parentId": "42d3ccb1c2b81b3882072e5c",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "46f0c944f5dd706465de63fa",
                                "_tpl": "59c1383d86f774290a37e0ca",
                                "parentId": "42d3ccb1c2b81b3882072e5c",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "9245835064efcfc4b89ed36d",
                                "_tpl": "57adff4f24597737f373b6e6",
                                "parentId": "f3bd5ccd476dcef4d332cf4f",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "c121cea35033f369ee5c3dff",
                                "_tpl": "59bffbb386f77435b379b9c2",
                                "parentId": "d94d5c5680650a4aa8b961d4",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "d94d5c5680650a4aa8b961d4",
                                "_tpl": "59bffc1f86f77435b128b872",
                                "parentId": "09a8295f7803de31215bab76",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "cb939e69fd082a017dafc3d4",
                                "_tpl": "56eabcd4d2720b66698b4574",
                                "parentId": "09a8295f7803de31215bab76",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "09a8295f7803de31215bab76",
                                "_tpl": "55d35ee94bdc2d61338b4568",
                                "parentId": "f3bd5ccd476dcef4d332cf4f",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "fe239150cc8d973093bb0042",
                                "_tpl": "58d399e486f77442e0016fe7",
                                "parentId": "9a8c105db8082baadfbb31e7",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "9a8c105db8082baadfbb31e7",
                                "_tpl": "58d39d3d86f77445bb794ae7",
                                "parentId": "3bd54dd5daf01f909f89438b",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "3bd54dd5daf01f909f89438b",
                                "_tpl": "5649a2464bdc2d91118b45a8",
                                "parentId": "ecd9bf366a39a3bf9f73ae64",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "091a79a406fdbfa2fc64b4f3",
                                "_tpl": "59f8a37386f7747af3328f06",
                                "parentId": "776cfd8826d1401291b4e0b8",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "776cfd8826d1401291b4e0b8",
                                "_tpl": "59e0bed186f774156f04ce84",
                                "parentId": "ecd9bf366a39a3bf9f73ae64",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "9ce633222e3e5c58ca5de2c2",
                                "_tpl": "56def37dd2720bec348b456a",
                                "parentId": "4cb1e2f3602ec3d0d94b3a08",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "4cb1e2f3602ec3d0d94b3a08",
                                "_tpl": "59e0bdb186f774156f04ce82",
                                "parentId": "ecd9bf366a39a3bf9f73ae64",
                                "slotId": "mod_mount_002"
                            },
                            {
                                "_id": "0f776a70bb8320042373c683",
                                "_tpl": "59e0be5d86f7742d48765bd2",
                                "parentId": "ecd9bf366a39a3bf9f73ae64",
                                "slotId": "mod_mount_003"
                            },
                            {
                                "_id": "7fb9b767ceb5c2e8e10d57b3",
                                "_tpl": "544909bb4bdc2d6f028b4577",
                                "parentId": "25abf052bbd6628597ef9943",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "25abf052bbd6628597ef9943",
                                "_tpl": "59e0be5d86f7742d48765bd2",
                                "parentId": "ecd9bf366a39a3bf9f73ae64",
                                "slotId": "mod_mount_004"
                            },
                            {
                                "_id": "ecd9bf366a39a3bf9f73ae64",
                                "_tpl": "595cf16b86f77427440c32e2",
                                "parentId": "f3bd5ccd476dcef4d332cf4f",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "f3bd5ccd476dcef4d332cf4f",
                                "_tpl": "59bfe68886f7746004266202",
                                "parentId": "42d3ccb1c2b81b3882072e5c",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "83b3f91bb9234e7b8c503fef",
                                "_tpl": "5947e98b86f774778f1448bc",
                                "parentId": "42d3ccb1c2b81b3882072e5c",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5effa0edd88a5c1387230e10",
                                "_tpl": "56ea7165d2720b6e518b4583",
                                "parentId": "42d3ccb1c2b81b3882072e5c",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "42d3ccb1c2b81b3882072e5c",
                                "_tpl": "5447a9cd4bdc2dbd208b4567",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "e6efa3aec4779fa91b8e2e69",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "89f42fdeadf7bbd90b15725b",
                                "_tpl": "630e295c984633f1fb0e7c30",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 43,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5847ea2e967403a96a19d318",
                                "_tpl": "62ebbc53e3c1e1ec7c02c44f",
                                "parentId": "7f34e6b0119b6bf42b4ff044",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "ec535b86f1a6e7c5884a8914",
                                "_tpl": "630f28f0cadb1fe05e06f004",
                                "parentId": "c77de63954561f037f39601b",
                                "slotId": "mod_muzzle_000"
                            },
                            {
                                "_id": "13eccf8a48d1360f386b6708",
                                "_tpl": "634e61b0767cb15c4601a877",
                                "parentId": "c77de63954561f037f39601b",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "c77de63954561f037f39601b",
                                "_tpl": "62e7c7f3c34ea971710c32fc",
                                "parentId": "0250e37a6f982e5ee33afd2d",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "ffcfa0031cd6ad22d42303e2",
                                "_tpl": "558022b54bdc2dac148b458d",
                                "parentId": "2668f8cb53e6f366257425bc",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "2668f8cb53e6f366257425bc",
                                "_tpl": "62e7c8f91cd3fde4d503d690",
                                "parentId": "0250e37a6f982e5ee33afd2d",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "0250e37a6f982e5ee33afd2d",
                                "_tpl": "62e7c72df68e7a0676050c77",
                                "parentId": "7f34e6b0119b6bf42b4ff044",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "7f34e6b0119b6bf42b4ff044",
                                "_tpl": "63171672192e68c5460cebc5",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "e6efa3aec4779fa91b8e2e69",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c79985c518c8f77dd33b42a0",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "parentId": "75292f9ef91b3cefcc42ada1",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "d0c6ad4c6b91651c259583c2",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "parentId": "75292f9ef91b3cefcc42ada1",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "8d55e7507e4ea897f7a56995",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "parentId": "17246ba4da009ff1a2c4fb9f",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "17246ba4da009ff1a2c4fb9f",
                                "_tpl": "544a3a774bdc2d3a388b4567",
                                "parentId": "d231b7b86df52e5376891fd0",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "edfda38a13d33afde7951765",
                                "_tpl": "56ea6fafd2720b844b8b4593",
                                "parentId": "2229e3e4008ecd543271c6b7",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "de3eb4b92277f251d6290f95",
                                "_tpl": "61816fcad92c473c770215cc",
                                "parentId": "2229e3e4008ecd543271c6b7",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "2229e3e4008ecd543271c6b7",
                                "_tpl": "6183fd911cb55961fa0fdce9",
                                "parentId": "d231b7b86df52e5376891fd0",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "45aff2a199047ad6204a2833",
                                "_tpl": "61817865d3a39d50044c13a4",
                                "parentId": "d231b7b86df52e5376891fd0",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "4392199056bd4cb648c0d9aa",
                                "_tpl": "5c1bc5612e221602b5429350",
                                "parentId": "56d8333e8ed155df24892738",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "24a24d4c7a9034b556483ebf",
                                "_tpl": "61965d9058ef8c428c287e0d",
                                "parentId": "56d8333e8ed155df24892738",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "56d8333e8ed155df24892738",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "parentId": "d231b7b86df52e5376891fd0",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "2050c4c660b8919cf61bf25f",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "parentId": "d231b7b86df52e5376891fd0",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "d231b7b86df52e5376891fd0",
                                "_tpl": "618405198004cc50514c3594",
                                "parentId": "75292f9ef91b3cefcc42ada1",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "ba5e7eed57b3b8cb4da09885",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "parentId": "9b1f94d4ce107fc4a1032e06",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "9b1f94d4ce107fc4a1032e06",
                                "_tpl": "61825d136ef05c2ce828f1cc",
                                "parentId": "f58a915cee5a878e999ad711",
                                "slotId": "mod_stock_001"
                            },
                            {
                                "_id": "c5149dfcf1bdde5fa3dd9852",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "parentId": "f58a915cee5a878e999ad711",
                                "slotId": "mod_stock_002"
                            },
                            {
                                "_id": "f58a915cee5a878e999ad711",
                                "_tpl": "61825d06d92c473c770215de",
                                "parentId": "75292f9ef91b3cefcc42ada1",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "9c6b8ac4be3b75c965588352",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "parentId": "75292f9ef91b3cefcc42ada1",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "75292f9ef91b3cefcc42ada1",
                                "_tpl": "618428466ef05c2ce828f218",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "Foldable": {
                                        "Folded": true
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3e66b01ba4095211e541fed1",
                                "_tpl": "5c48a2c22e221602b313fb6c",
                                "parentId": "548e9f6f541b1e8bdcbf8465",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "19800fd5485f782b651c34b6",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "parentId": "548e9f6f541b1e8bdcbf8465",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "29f68433b7e0b25d2ac69ac7",
                                "_tpl": "58c157be86f77403c74b2bb6",
                                "parentId": "ffa58a65dd50511a18aa4118",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "ffa58a65dd50511a18aa4118",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "8d857c806bbc7206a1e02146",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "8a13041f763134f67ea5d574",
                                "_tpl": "5c06595c0db834001a66af6c",
                                "parentId": "8d857c806bbc7206a1e02146",
                                "slotId": "mod_tactical",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "8d857c806bbc7206a1e02146",
                                "_tpl": "5dcbd6b46ec07c0c4347a564",
                                "parentId": "548e9f6f541b1e8bdcbf8465",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "9f0816081864dc831f5b07a5",
                                "_tpl": "5a34fd2bc4a282329a73b4c5",
                                "parentId": "b5db267d15b5a24e45a09fee",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "b5db267d15b5a24e45a09fee",
                                "_tpl": "5dcbe9431e1f4616d354987e",
                                "parentId": "548e9f6f541b1e8bdcbf8465",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "6600ed0e7db74b023336e02f",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "ea98cca744cf5fd3124818c7",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "ea98cca744cf5fd3124818c7",
                                "_tpl": "5a33bab6c4a28200741e22f8",
                                "parentId": "3927bcd6cb7118e5d0cc9625",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "3927bcd6cb7118e5d0cc9625",
                                "_tpl": "5c052a900db834001a66acbd",
                                "parentId": "b873a0704043dac1dec45c74",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "b873a0704043dac1dec45c74",
                                "_tpl": "59db7eed86f77461f8380365",
                                "parentId": "548e9f6f541b1e8bdcbf8465",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "12ce516e0c614ad0b3074803",
                                "_tpl": "5dfa3d7ac41b2312ea33362a",
                                "parentId": "548e9f6f541b1e8bdcbf8465",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "548e9f6f541b1e8bdcbf8465",
                                "_tpl": "5dcbd56fdbd3d91b3e5468d5",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "94898fa5a6cedfc728295b1a",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "041eb3abff983387cd557d4d",
                                "_tpl": "59ecc3dd86f7746dc827481c",
                                "parentId": "0cf26cb00dbd379061f7ec3d",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "0cf26cb00dbd379061f7ec3d",
                                "_tpl": "59ecc28286f7746d7a68aa8c",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "ba6de4c6817383ac0ec71cb0",
                                "_tpl": "5648ac824bdc2ded0b8b457d",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "50c24b064a01364e128db097",
                                "_tpl": "56dfef82d2720bbd668b4567",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "d9ca23d7450a98e9d123958b",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "d9ca23d7450a98e9d123958b",
                                "_tpl": "55d480c04bdc2d1d4e8b456a",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "ddabe4ab04b19e6420941bd5",
                                "_tpl": "5649ab884bdc2ded0b8b457f",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "c5cd194ea1405de38b0f9ad2",
                                "_tpl": "584924ec24597768f12ae244",
                                "parentId": "bb2d85f5de93dad780e8feb0",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "bb2d85f5de93dad780e8feb0",
                                "_tpl": "57ffb0062459777a045af529",
                                "parentId": "8555398f52db6f2645c7b208",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "8555398f52db6f2645c7b208",
                                "_tpl": "57dc334d245977597164366f",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "7ed2425947591a9cd49ae755",
                                "_tpl": "59fc48e086f77463b1118392",
                                "parentId": "607884d426c73af8a1fb5fb6",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "ffaf3358e7b3325d997d1c2c",
                                "_tpl": "57fd23e32459772d0805bcf1",
                                "parentId": "607884d426c73af8a1fb5fb6",
                                "slotId": "mod_tactical_002",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "607884d426c73af8a1fb5fb6",
                                "_tpl": "5a957c3fa2750c00137fa5f7",
                                "parentId": "adad3da45d381e62105cbb30",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "adad3da45d381e62105cbb30",
                                "_tpl": "59d36a0086f7747e673f3946",
                                "parentId": "f140d039b2ecd9f5d857e21f",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "f140d039b2ecd9f5d857e21f",
                                "_tpl": "57dc2fa62459775949412633",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "72b6e755ee7b489bcf462354",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ffb0db83749c9e389a3aa454",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "00cd2c4af5495d4836940190",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6d59b20ffb061b65fd958fa9",
                                "_tpl": "62e7c98b550c8218d602cbb4",
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b5cf8efc6e121bc5bbed4ba2",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "66068298317d45044b883994",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b5803eb6281bf7f1ac223ea1",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5f37cb59da109cd681167c4e",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "894f8f5a7019b68c76e9440f",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ad29ed33b0937a7ade9c341f",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "cd5db680d3f7d387ccdeb3e4",
                                "_tpl": "5ba26586d4351e44f824b340",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1ec83a53ece5e241ba8a555c",
                                "_tpl": "5ba26586d4351e44f824b340",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "52472cb6a2e32352e558e3e9",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e3d5ec30fc20f58b31ff408f",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "080a69f1c7faa6f8766653c8",
                                "slotId": "mod_scope",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "080a69f1c7faa6f8766653c8",
                                "_tpl": "5a33b2c9c4a282000c5a9511",
                                "parentId": "5c64aa60a7a3267c118983e3",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "5c64aa60a7a3267c118983e3",
                                "_tpl": "5a33a8ebc4a282000c5a950d",
                                "parentId": "e816b7071fe917e3ebf2b025",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "e816b7071fe917e3ebf2b025",
                                "_tpl": "587de4282459771bca0ec90b",
                                "parentId": "99af3ac5155f5a9edf27e651",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "7fb879fea10b1b18c12d4a10",
                                "_tpl": "56d5a2bbd2720bb8418b456a",
                                "parentId": "99af3ac5155f5a9edf27e651",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "4b7684772fff71554166135e",
                                "_tpl": "56d5a77ed2720b90418b4568",
                                "parentId": "39ac6c6d1cfba0b1cd605b3e",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "865f7b2fd9b70c2a64426342",
                                "_tpl": "56d5a661d2720bd8418b456b",
                                "parentId": "39ac6c6d1cfba0b1cd605b3e",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "39ac6c6d1cfba0b1cd605b3e",
                                "_tpl": "56d5a407d2720bb3418b456b",
                                "parentId": "99af3ac5155f5a9edf27e651",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "81ef298d3b3784aa3fa74221",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 15
                                },
                                "parentId": "3ba737d49d06733313f8233d",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "3ba737d49d06733313f8233d",
                                "_tpl": "56d59948d2720bb7418b4582",
                                "parentId": "99af3ac5155f5a9edf27e651",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "99af3ac5155f5a9edf27e651",
                                "_tpl": "56d59856d2720bd8418b456a",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "e6efa3aec4779fa91b8e2e69",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "708a111a35ada11ee7feb093",
                                "_tpl": "5ba264f6d4351e0034777d52",
                                "parentId": "fdd3af442dd2496c0fd0651a",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "5b7ddac08f3be1a05bb47cbc",
                                "_tpl": "5ba26acdd4351e003562908e",
                                "parentId": "fdd3af442dd2496c0fd0651a",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5ed5d8b21705c644f3467cb2",
                                "_tpl": "5ba26b01d4351e0085325a51",
                                "parentId": "fdd3af442dd2496c0fd0651a",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "e523820f51a340a2fceb56fd",
                                "_tpl": "5ba26b17d4351e00367f9bdd",
                                "parentId": "fdd3af442dd2496c0fd0651a",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "Sight": {
                                        "ScopesCurrentCalibPointIndexes": [
                                            0
                                        ],
                                        "ScopesSelectedModes": [
                                            0
                                        ],
                                        "SelectedScope": 0
                                    }
                                }
                            },
                            {
                                "_id": "da5db34f4261f2758b00d765",
                                "_tpl": "5bcf0213d4351e0085327c17",
                                "parentId": "fdd3af442dd2496c0fd0651a",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "fdd3af442dd2496c0fd0651a",
                                "_tpl": "5ba26383d4351e00334c93d9",
                                "upd": {
                                    "Repairable": {
                                        "MaxDurability": 100,
                                        "Durability": 100
                                    },
                                    "Foldable": {
                                        "Folded": true
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "e6efa3aec4779fa91b8e2e69",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 3,
                                    "r": "Vertical",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5eea4b24254d34a99a59c171",
                                "_tpl": "62963c18dbc8ab5f0d382d0b",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6ef4b93c379be07e63b614bf",
                                "_tpl": "5e4abb5086f77406975c9342",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7b5390146175085dc850fad1",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Tag": {
                                        "Color": 0,
                                        "Name": "ASR"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "37456311328dbe5c91a7284e",
                                "_tpl": "59e690b686f7746c9f75e848",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "8697465c06f4f141df9b09ab",
                                "_tpl": "59e690b686f7746c9f75e848",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "91712cad23966f9a156f9a1b",
                                "_tpl": "59e690b686f7746c9f75e848",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f3fff344604e9c2985e285db",
                                "_tpl": "59e68f6f86f7746c9f75e846",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "98814b79eb609033adebe6b8",
                                "_tpl": "59e68f6f86f7746c9f75e846",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f0367f560116d009408dcc72",
                                "_tpl": "59e68f6f86f7746c9f75e846",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "752ff18c38c7a1447f598949",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9b06dde223c4f5c60d25764b",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3436c1780ce1ba3399175cb8",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a35d42f3300150c89be313d9",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5ee34676b999f82065a7f6ac",
                                "_tpl": "54527ac44bdc2d36668b4567",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "7b5390146175085dc850fad1",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a7cab79b572ba2cce9419712",
                                "_tpl": "60a3c68c37ea821725773ef5",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 47,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3d665bf90ea565a3a3b3deb8",
                                "_tpl": "628b9c7d45122232a872358f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 47,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "cd08b5ff5379471790fb967f",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Tag": {
                                        "Color": 2,
                                        "Name": "SMG"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 47,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5a2604ed3ad57779a9b7e9a7",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "27a1db4e97320f8b22cdf9ef",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "007be5f866aaea72bb8a74a7",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "60f6cb0c77cc56fb2924397b",
                                "_tpl": "5cadf6eeae921500134b2799",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c8c33650362a900598bdffcf",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d549df70de08b70e7ff2c508",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f5ef3b75747656a905c74a04",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "74f8c0c8b38fbc22d49a38d9",
                                "_tpl": "62330bfadc5883093563729b",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6edd47e2bb5ade62ca6f2834",
                                "_tpl": "5aafbcd986f7745e590fff23",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "66558571cf6ecc33cc535cce",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Tag": {
                                        "Color": 1,
                                        "Name": "SNR"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 49,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "12c93383731be7c71cce3a33",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "66558571cf6ecc33cc535cce",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6cc08943e0cafb0cf252ddff",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "66558571cf6ecc33cc535cce",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7eed2ae3954a420716ca53c7",
                                "_tpl": "5fc382a9d724d907e2077dab",
                                "upd": {
                                    "StackObjectsCount": 20
                                },
                                "parentId": "66558571cf6ecc33cc535cce",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7175463b7e1e50d07af1988b",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4731bc0503c0afba5d228029",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "13eb625969463c9b2630e2e9",
                                "_tpl": "5c0e533786f7747fa23f4d47",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1d3cd9f453ffee574fc96ddc",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "afa0503e6c0e5c90a63e8bb4",
                                "_tpl": "5c0e531d86f7747fa23f4d42",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a130b41509c94cc4102be4e5",
                                "_tpl": "5ba2678ad4351e44f824b344",
                                "upd": {
                                    "StackObjectsCount": 70
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2c3b32aa75cf1f6d249f67c1",
                                "_tpl": "5ba2678ad4351e44f824b344",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "31eafaf1f57be88f024e7981",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2b91fe29eb192b5385ccf9e1",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 4,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "587f67b78ad1d191ab309107",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5d8a9abb406d220de402481a",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "590a94a83220344b7509bbb7",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "834a24193d5a05fe2d4622c5",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c9e82b2d9ab6eb68664b862f",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "6edd47e2bb5ade62ca6f2834",
                                "slotId": "main",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fa5ae557301af7897c4ac792",
                                "_tpl": "5ca2151486f774244a3b8d30",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c82f0be5e8355db98b631d11",
                                "_tpl": "633ec6ee025b096d320a3b15",
                                "parentId": "aeb6824a8ed90db02f628860",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "6ff712e3712abdcd9e3dd681",
                                "_tpl": "633ec8e4025b096d320a3b1e",
                                "parentId": "aeb6824a8ed90db02f628860",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "aeb6824a8ed90db02f628860",
                                "_tpl": "633ec7c2a6918cb895019c6c",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "location": {
                                    "x": 6,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5d7dc90b22e64ffc07049a9c",
                                "_tpl": "619f54a1d25cbd424731fb99",
                                "parentId": "f0e8a33f0cc93b5aba08df2a",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "86994bad652f7a38e746b7c2",
                                "_tpl": "619f4cee4c58466fe1228435",
                                "parentId": "f0e8a33f0cc93b5aba08df2a",
                                "slotId": "mod_sight_rear",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "015cdfd63cbfca383f8e4ea7",
                                "_tpl": "619f4d304c58466fe1228437",
                                "parentId": "f0e8a33f0cc93b5aba08df2a",
                                "slotId": "mod_sight_front",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "c3a87092e7b607f3a9d87868",
                                "_tpl": "619f4bffd25cbd424731fb97",
                                "parentId": "f0e8a33f0cc93b5aba08df2a",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f0e8a33f0cc93b5aba08df2a",
                                "_tpl": "61a4c8884f95bc3b2c5dc96f",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "location": {
                                    "x": 6,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c1a32a8a4f7030dc58fe1848",
                                "_tpl": "63a39fc0af870e651d58e6ae",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2f480e8ae4aac9132bcd694f",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6b6d7911b9ac0dc6d9656393",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "2f480e8ae4aac9132bcd694f",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d5f64f6698415b478ee582e1",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "2f480e8ae4aac9132bcd694f",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fa52556b1777a2427f2e0934",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "2f480e8ae4aac9132bcd694f",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6bab74bc97211a7b58833dc8",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "2f480e8ae4aac9132bcd694f",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2d416b406102f883059e1237",
                                "_tpl": "5c94bbff86f7747ee735c08f",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "2f480e8ae4aac9132bcd694f",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "12be4be4ece67f3a048f5554",
                                "_tpl": "6389c6463485cf0eeb260715",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 52,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e731609249dbb81822c73047",
                                "_tpl": "5c1a1e3f2e221602b66cc4c2",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 52,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "063dd0c58b3d86af2f99ae89",
                                "_tpl": "5d1b371186f774253763a656",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "MedKit": {
                                        "HpResource": 60
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 52,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9c695fde1b730918e40da1b1",
                                "_tpl": "591094e086f7747caa7bb2ef",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 53,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "36c0b1eb0185eae016a6368b",
                                "_tpl": "5d1b376e86f774252519444e",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0f4670f1f3abef5edd21c4af",
                                "_tpl": "5a43957686f7742a2c2f11b0",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "36ebf96fa36fd7b0bc587de8",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ccf8cd2e7c17eab1961c552a",
                                "_tpl": "590c678286f77426c9660122",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "MedKit": {
                                        "HpResource": 300
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7009bf800f29db5031f682b0",
                                "_tpl": "5c0fa877d174af02a012e1cf",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "FoodDrink": {
                                        "HpPercent": 50
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2b7c2e6e8b82d0bb77312078",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4d3a717df0be4fd5a7a92b2e",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3c9134ff3fdac2b2b15f3086",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c0ae7c14f32880d50349dbe9",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4fe31a7b22dd62e34bdd1864",
                                "_tpl": "5448be9a4bdc2dfd2f8b456a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9e80ea22fa66fe09dab8e107",
                                "_tpl": "5a3c16fe86f77452b62de32a",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "cd08b5ff5379471790fb967f",
                                "slotId": "main",
                                "location": {
                                    "x": 1,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "8b2477e19ef101f369d4fb95",
                                "_tpl": "5c0558060db834001b735271",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "BuyRestrictionMax": 1,
                                    "BuyRestrictionCurrent": 0,
                                    "Togglable": {
                                        "On": true
                                    }
                                },
                                "parentId": "181a4cd081ae85dd599fd518",
                                "slotId": "mod_nvg"
                            },
                            {
                                "_id": "181a4cd081ae85dd599fd518",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            }
                        ],
                        "questRaidItems": "5fe49a0e2694b0755a504877",
                        "questStashItems": "5fe49a0e2694b0755a504878",
                        "sortingTable": "60dca3da42ad9b706b369aca",
                        "stash": "5fe49a0e2694b0755a504876"
                    },
                    "Notes": {
                        "Notes": []
                    },
                    "Quests": [],
                    "RagfairInfo": {
                        "isRatingGrowing": true,
                        "offers": [],
                        "rating": 0.2
                    },
                    "Skills": {
                        "Common": [{
                                "Id": "BotReload",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "BotSound",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Endurance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Strength",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Vitality",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Health",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "StressResistance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Metabolism",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Immunity",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Perception",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Intellect",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Attention",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Charisma",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Memory",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Pistol",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Revolver",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "SMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Assault",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Shotgun",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Sniper",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "LMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "HMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Launcher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "AttachedLauncher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Throwing",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Melee",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "DMR",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "RecoilControl",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "AimDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "TroubleShooting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Surgery",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "CovertMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Search",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "MagDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "Sniping",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "ProneMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "FieldMedicine",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "FirstAid",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "LightVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "HeavyVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "WeaponModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "AdvancedModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "NightOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "SilentOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Lockpicking",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "WeaponTreatment",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Freetrading",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Auctions",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Cleanoperations",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Barter",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Shadowconnections",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Taskperformance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Crafting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
                            },
                            {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }
                        ],
                        "Mastering": [{
                                "Id": "AK74",
                                "Progress": 1000.0
                            },
                            {
                                "Id": "M4",
                                "Progress": 2000.0
                            },
                            {
                                "Id": "MCX",
                                "Progress": 0
                            },
                            {
                                "Id": "MK47",
                                "Progress": 500
                            },
                            {
                                "Id": "GLOCK17",
                                "Progress": 1500
                            }
                        ],
                        "Points": 0
                    },
                    "Stats": {
                        "Aggressor": null,
                        "CarriedQuestItems": [],
                        "DamageHistory": {
                            "BodyParts": [],
                            "LethalDamage": null,
                            "LethalDamagePart": "Head"
                        },
                        "DroppedItems": [],
                        "ExperienceBonusMult": 0,
                        "FoundInRaidItems": [],
                        "LastPlayerState": null,
                        "LastSessionDate": 0,
                        "OverallCounters": {
                            "Items": []
                        },
                        "SessionCounters": null,
                        "SessionExperienceMult": 0,
                        "SurvivorClass": "Unknown",
                        "TotalInGameTime": 0,
                        "TotalSessionExperience": 0,
                        "Victims": []
                    },
                    "TradersInfo": {},
                    "WishList": [],
                    "_id": "__REPLACEME__",
                    "aid": "__REPLACEME__",
                    "savage": "__REPLACEME__"
                },
                "dialogues": {
                    "SystemDialogs": {
                        "_id": "SystemDialogs",
                        "type": 2,
                        "messages": [
                            {
                                "_id": "eba4b38e90636c7300b7c5f7",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - PINEWOOD",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "772cc4dd17b38e353767b572",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "a05fd0232a14d623abb7a294",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - TRAMBON",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "5217819f3dc8cabc8bb3baf2",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "290e36df20fcf68005cbf337",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - S00NS00N",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "2d3cf2ec125eabd92de819a3",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "0d4e4831c99fc75a213993a6",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - BARMALEY",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "dd7aed3f2b72f16e3c19512c",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "0e90fab48ef0890ce33b104e",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - 1CLICKDRESSUP",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "109a00396198a78b95e4a095",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "3ec9737fb7371f293082f662",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - You made it, good work. If something doesn't work.. then blame Philbo",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "b31dce987372abf2f8bb92c1",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "a4e3443f8b21f484c159e603",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - Happy New year! Best wishes, Battlestate Games team.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "5b2ce2e0a70bf3f6aa917c0f",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "6726d77cb00103f2252ff919",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - Insert a msg from Chomp to who test the alpha.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "28223c5200b361f2435443fd",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "cbee4159ab50ed02763db62d",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "2023 - Happy Lunar New Year! May the year of the Rabbit bring good luck.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "14678d10ec13d2cb5d1f0fc3",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "fc9c746d47d2697174d7f32d",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "Ebook 1 - Thank you for purchasing of the first book in EFT series by A, Kontorovich. We are glad to give you this theme package with ingame items.",
                                "hasRewards": true,
                                "rewardCollected": true,
                                "items": {
                                    "stash": "528786e1dacb6b87f00b6e2e",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            },
                            {
                                "_id": "48d986ad79c385c665339e68",
                                "uid": "SystemDialogs",
                                "type": 12,
                                "dt": 1691226094,
                                "text": "Ebook 2 - Thank you for purchasing of the second book in EFT series by A, Kontorovich. We are glad to give you this theme package with ingame items.",
                                "hasRewards": true,
                                "rewardCollected": false,
                                "items": {
                                    "stash": "a3c63168c86bced68f61a5e0",
                                    "data": []
                                },
                                "maxStorageTime": 2592000
                            }
                        ],
                        "pinned": false,
                        "new": 0,
                        "attachmentsNew": 0
                    }
                },
                "suits": [
                    "5cde9ec17d6c8b04723cf479",
                    "5cde9e957d6c8b0474535da7"
                ],
                "trader": {
                    "initialLoyaltyLevel": 1,
                    "initialSalesSum": 2600000,
                    "initialStanding": 0.2,
                    "jaegerUnlocked": false
                },
                "weaponbuilds": {}
            }
        };

        bbdb = databaseImporter.loadRecursive(`${preAkiModLoader.getModPath(this.modName)}db/`);

        for (const i_item in bbdb.templates.items.templates)
        {
            db.templates.items[i_item] = bbdb.templates.items.templates[i_item];
        }

        for (const h_item of bbdb.templates.handbook.Items)
        {
            if (!db.templates.handbook.Items.find(i=>i.Id == h_item.Id))
            {
                db.templates.handbook.Items.push(h_item);
            }
        }

        for (const localeID in locales)
        {
            for (const locale in bbdb.locales.en) 
            {
                locales[localeID][locale] = bbdb.locales.en[locale];
            }
        }

        for (const p_item in bbdb.templates.prices) {
            db.templates.prices[p_item] = bbdb.templates.prices[p_item];
        }

        for (const tradeName in db.traders)
        {
            // Ragman
            if ( tradeName === "5ac3b934156ae10c4430e83c" ){
                for (const ri_item of bbdb.traders.Ragman.items.list)
                {
                    if (!db.traders[tradeName].assort.items.find(i=>i._id == ri_item._id))
                    {
                        db.traders[tradeName].assort.items.push(ri_item);
                    }
                }

                for (const rb_item in bbdb.traders.Ragman.barter_scheme)
                {
                    db.traders[tradeName].assort.barter_scheme[rb_item] = bbdb.traders.Ragman.barter_scheme[rb_item];
                }

                for (const rl_item in bbdb.traders.Ragman.loyal_level_items)
                {
                    db.traders[tradeName].assort.loyal_level_items[rl_item] = bbdb.traders.Ragman.loyal_level_items[rl_item];
                }
            }
        }

        this.setConfigOptions(container);
        this.logger.logWithColor(`[${this.modinfo.name}] Items Cached Successfully`, LogTextColor.GREEN, LogBackgroundColor.BLACK);
    }

    public setConfigOptions(container: DependencyContainer):void
    {
        const db = container.resolve<DatabaseServer>("DatabaseServer").getTables();
        const configServer = container.resolve<ConfigServer>("ConfigServer");
        const botConfig = configServer.getConfig<IBotConfig>(ConfigTypes.BOT);
        const handBook = db.templates.handbook.Items;
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const { Resources, Blacklist } = require("./config.json");

        // Add mod items to their respective inventory category: Armbands.
        
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-Bear");
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-RUA");
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-THrd");
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-Alp");
        
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-Usec");
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-UN-UNPea");
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-Terra");
        db.templates.items["55d7217a4bdc2d86028b456d"]._props.Slots[14]._props.filters[0].Filter.push("AB-PRT-Labs");

        if (typeof Resources.RepairCost === "number") 
        { 
            if ((Resources.RepairCost < 1) || (Resources.RepairCost > 9999999)) 
            { 
                Resources.RepairCost = 1000; 
            } 
        }

        if (typeof Blacklist.Value === "boolean") 
        { 
            if ( Blacklist.Value ) 
            { 
                botConfig.pmc.vestLoot.blacklist.push(
                    "AB-PRT-Bear","AB-PRT-RUA","AB-PRT-THrd","AB-PRT-Alp",
                    "AB-PRT-Usec","AB-UN-UNPea","AB-PRT-Terra","AB-PRT-Labs",
                    "HB-CW-GPNVGB"
                )
            }
        }
                    
        if (typeof Blacklist.Value === "boolean") 
        { 
            if ( Blacklist.Value ) 
            { 
                botConfig.pmc.pocketLoot.blacklist.push(
                    "AB-PRT-Bear","AB-PRT-RUA","AB-PRT-THrd","AB-PRT-Alp",
                    "AB-PRT-Usec","AB-UN-UNPea","AB-PRT-Terra","AB-PRT-Labs",
                    "HB-CW-GPNVGB"
                )
            }
        }

        if (typeof Blacklist.Value === "boolean") 
        { 
            if ( Blacklist.Value ) 
            { 
                botConfig.pmc.backpackLoot.blacklist.push(
                    "AB-PRT-Bear","AB-PRT-RUA","AB-PRT-THrd","AB-PRT-Alp",
                    "AB-PRT-Usec","AB-UN-UNPea","AB-PRT-Terra","AB-PRT-Labs",
                    "HB-CW-GPNVGB"
                )
            }
        }

        db.templates.items["AB-PRT-Bear"]._props.RepairCost = Resources.RepairCost;
        db.templates.items["AB-PRT-RUA"]._props.RepairCost = Resources.RepairCost;
        db.templates.items["AB-PRT-THrd"]._props.RepairCost = Resources.RepairCost;
        db.templates.items["AB-PRT-Alp"]._props.RepairCost = Resources.RepairCost;

        db.templates.items["AB-PRT-Usec"]._props.RepairCost = Resources.RepairCost;
        db.templates.items["AB-UN-UNPea"]._props.RepairCost = Resources.RepairCost;
        db.templates.items["AB-PRT-Terra"]._props.RepairCost = Resources.RepairCost;
        db.templates.items["AB-PRT-Labs"]._props.RepairCost = Resources.RepairCost;

        // eslint-disable-next-line no-var
        for ( var i=0; i<handBook.length; i++ )
        {
            if ( handBook[i].Id == "AB-PRT-Bear" ) { handBook[i].Price = Resources.traderPrice; }
            if ( handBook[i].Id == "AB-PRT-RUA" ) { handBook[i].Price = Resources.traderPrice; }
            if ( handBook[i].Id == "AB-PRT-THrd" ) { handBook[i].Price = Resources.traderPrice; }
            if ( handBook[i].Id == "AB-PRT-Alp" ) { handBook[i].Price = Resources.traderPrice; }

            if ( handBook[i].Id == "AB-PRT-Usec" ) { handBook[i].Price = Resources.traderPrice; }
            if ( handBook[i].Id == "AB-UN-UNPea" ) { handBook[i].Price = Resources.traderPrice; }
            if ( handBook[i].Id == "AB-PRT-Terra" ) { handBook[i].Price = Resources.traderPrice; }
            if ( handBook[i].Id == "AB-PRT-Labs" ) { handBook[i].Price = Resources.traderPrice; }

            if ( handBook[i].Id == "HB-CW-GPNVGB" ) { handBook[i].Price = Resources.traderPrice; }
        }

        const fasthelmetblack = db.templates.items["5a154d5cfcdbcb001a3b00da"];
        const fasttan = db.templates.items["5ac8d6885acfc400180ae7b0"];
        const replica = db.templates.items["5ea05cf85ad9772e6624305d"];
        const lshz = db.templates.items["5b432d215acfc4771e1c6624"];
        const galvion = db.templates.items["5f60b34a41e30a4ab12a6947"];
        const wendyblack = db.templates.items["5e00c1ad86f774747333222c"];
        const wendytan = db.templates.items["5e01ef6886f77445f643baa4"];
        const hjelm = db.templates.items["61bca7cda0eae612383adf57"];
        const ratnik = db.templates.items["5a7c4850e899ef00150be885"];
        const ratnikcover = db.templates.items["5aa7cfc0e5b5b00015693143"];
        const mich2001 = db.templates.items["5d5e7d28a4b936645d161203"];
        const mich2002 = db.templates.items["5d5e9c74a4b9364855191c40"];
        const gallet = db.templates.items["5e4bfc1586f774264f7582d3"];
        const bastion = db.templates.items["5ea17ca01412a1425304d1c0"];
        const airframe = db.templates.items["5c17a7ed2e2216152142459c"];
        const bnti = db.templates.items["5d6d3716a4b9361bc8618872"];
        const mando = db.templates.items["5ea058e01dbce517f324b3e2"];
        const bastionplate = db.templates.items["5ea18c84ecf1982c7712d9a2"];
        const troopermsk = db.templates.items["5ea058e01dbce517f324b3e2"];

        fasthelmetblack._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        fasttan._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        mich2001._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        mich2002._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        replica._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        wendyblack._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        wendytan._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        galvion._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        hjelm._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        ratnik._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        ratnikcover._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        gallet._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        bastion._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        airframe._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        lshz._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        bnti._props.Slots[1]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        mando._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        bastionplate._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
        troopermsk._props.Slots[0]._props.filters[0].Filter.push("HB-CW-GPNVGB");
    }
}

module.exports = { mod: new BBSOF }