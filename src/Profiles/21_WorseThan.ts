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

export class Worse
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    
    public worseProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const profiles = this.db.templates.profiles;
        
        profiles["WorseThan"] =
        {
            "descriptionLocaleKey": "Based in Standard Edition but worse. But with 'some money'. Shitty ammo, weapons in bad state, and traders with negative standing.",
            "bear": {
                "character": {
                    "TaskConditionCounters": {},
                    "Bonuses": [
                        {
                            "id": "64f5b9e5fa34f11b380756c0",
                            "templateId": "566abbc34bdc2d92178b4576",
                            "type": "StashSize"
                        }
                    ],
                    "Customization": {
                        "Body": "5cc0858d14c02e000c6bea66",
                        "Feet": "5cc085bb14c02e000e67a5c5",
                        "Hands": "5cc0876314c02e000c6bea6b",
                        "Head": "__REPLACEME__"
                    },
                    "Encyclopedia": {
                        "5448bd6b4bdc2dfc2f8b4569": false,
                        "5448c12b4bdc2d02308b456f": false,
                        "5448fee04bdc2dbc018b4567": false,
                        "5449016a4bdc2d6f028b456f": false,
                        "54491bb74bdc2d09088b4567": false,
                        "544a11ac4bdc2d470e8b456a": false,
                        "544a5cde4bdc2d39388b456b": false,
                        "544fb25a4bdc2dfb738b4567": false,
                        "544fb3364bdc2d34748b456a": false,
                        "544fb37f4bdc2dee738b4567": false,
                        "557ffd194bdc2d28148b457f": false,
                        "55d480c04bdc2d1d4e8b456a": false,
                        "55d7217a4bdc2d86028b456d": false,
                        "5645bcc04bdc2d363b8b4572": false,
                        "5648a7494bdc2d9d488b4583": false,
                        "5648b1504bdc2d9d488b4584": false,
                        "5649ad3f4bdc2df8348b4585": false,
                        "5649ade84bdc2d1b2b8b4587": false,
                        "564ca99c4bdc2d16268b4589": false,
                        "566abbc34bdc2d92178b4576": false,
                        "56d59d3ad2720bdb418b4577": false,
                        "56dfef82d2720bbd668b4567": true,
                        "56dff3afd2720bba668b4567": false,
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
                        "57dc2fa62459775949412633": false,
                        "57dc324a24597759501edc20": true,
                        "57dc32dc245977596d4ef3d3": false,
                        "57dc334d245977597164366f": true,
                        "57dc347d245977596754e7a1": false,
                        "590c5d4b86f774784e1b9c45": false,
                        "590c5f0d86f77413997acfab": false,
                        "590c661e86f7741e566b646a": false,
                        "59984ab886f7743e98271174": false,
                        "5998517986f7746017232f7e": false,
                        "599851db86f77467372f0a18": false,
                        "5998597786f77414ea6da093": false,
                        "59985a8086f77414ec448d1a": false,
                        "599860ac86f77436b225ed1a": false,
                        "599860e986f7743bb57573a6": false,
                        "59c6633186f7740cf0493bb9": false,
                        "59ccd11386f77428f24a488f": false,
                        "59d36a0086f7747e673f3946": true,
                        "5a0c27731526d80618476ac4": false,
                        "5aa2b87de5b5b00016327c25": false,
                        "5ac4cd105acfc40016339859": false,
                        "5ac50c185acfc400163398d4": false,
                        "5ac50da15acfc4001718d287": false,
                        "5ac72e475acfc400180ae6fe": false,
                        "5ac7655e5acfc40016339a19": false,
                        "5b40e5e25acfc4001a599bea": false,
                        "5b432b965acfc47a8774094e": false,
                        "5bffdc370db834001d23eca8": false,
                        "5ca20abf86f77418567a43f2": false,
                        "5ca20d5986f774331e7c9602": false,
                        "5d1b371186f774253763a656": false,
                        "5d40407c86f774318526545a": false,
                        "5e2af47786f7746d404f3aaa": false,
                        "5e2af4a786f7746d3f3c3400": false,
                        "5e831507ea0a7c419c2f9bd9": false
                    },
                    "Health": {
                        "BodyParts": {
                            "Chest": {
                                "Health": {
                                    "Current": 85,
                                    "Maximum": 85
                                }
                            },
                            "Head": {
                                "Health": {
                                    "Current": 35,
                                    "Maximum": 35
                                }
                            },
                            "LeftArm": {
                                "Health": {
                                    "Current": 60,
                                    "Maximum": 60
                                }
                            },
                            "LeftLeg": {
                                "Health": {
                                    "Current": 65,
                                    "Maximum": 65
                                }
                            },
                            "RightArm": {
                                "Health": {
                                    "Current": 60,
                                    "Maximum": 60
                                }
                            },
                            "RightLeg": {
                                "Health": {
                                    "Current": 65,
                                    "Maximum": 65
                                }
                            },
                            "Stomach": {
                                "Health": {
                                    "Current": 70,
                                    "Maximum": 70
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
                        "UpdateTime": 1608816501
                    },
                    "Hideout": {
                        "Areas": [
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 1,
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
                                "level": 0,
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
                        "Improvement": {},
                        "Production": {}
                    },
                    "Info": {
                        "AccountType": 0,
                        "BannedState": false,
                        "BannedUntil": 0,
                        "Bans": [],
                        "Experience": 0,
                        "GameVersion": "standard",
                        "IsStreamerModeAvailable": false,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 0,
                        "isMigratedSkills": false,
                        "SelectedMemberCategory": 2,
                        "NeedWipeOptions": [],
                        "Nickname": "__REPLACEME__",
                        "NicknameChangeDate": 0,
                        "RegistrationDate": "__REPLACEME__",
                        "SavageLockTime": 0,
                        "Settings": {
                            "AggressorBonus": 0,
                            "BotDifficulty": "easy",
                            "Experience": -1,
                            "Role": "assault",
                            "StandingForKill": 0
                        },
                        "Side": "Bear",
                        "SquadInviteRestriction": false,
                        "HasCoopExtension": false,
                        "Voice": "__REPLACEME__",
                        "lockedMoveCommands": true
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "5fe4977574f15b4ad31b6631",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "5fe4977574f15b4ad31b6631",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "9f1a19f5386587eea3a1cd1c",
                                "_tpl": "6401c7b213d9b818bf0e7dd7"
                            },
                            {
                                "_id": "1ef0b9b90c993b586314e656",
                                "_tpl": "5ac4cd105acfc40016339859",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "FirstPrimaryWeapon",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 30,
                                        "MaxDurability": 51
                                    }
                                }
                            },
                            {
                                "_id": "8a7ec4dcc6d053617ba0e969",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "1ef0b9b90c993b586314e656",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "73f1e1caa6198b6b9da352fd",
                                "_tpl": "59e6284f86f77440d569536f",
                                "parentId": "8a7ec4dcc6d053617ba0e969",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "0a47845671a90cc634b1a84f",
                                "_tpl": "57dc324a24597759501edc20",
                                "parentId": "1ef0b9b90c993b586314e656",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "d09df5c2b92369fddf31f706",
                                "_tpl": "59e6318286f77444dd62c4cc",
                                "parentId": "1ef0b9b90c993b586314e656",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "63b621de5f66611788203abd",
                                "_tpl": "5ac72e475acfc400180ae6fe",
                                "parentId": "1ef0b9b90c993b586314e656",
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
                                "_id": "a05c930520d7f8c8762c07de",
                                "_tpl": "6386300124a1dc425c00577a",
                                "parentId": "1ef0b9b90c993b586314e656",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "7527946f44897e0abde8a8c8",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "parentId": "1ef0b9b90c993b586314e656",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "2758f693de67fe4a311bdd4e",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "7527946f44897e0abde8a8c8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "c282a888eb61b42c61fff0f5",
                                "_tpl": "5bffdc370db834001d23eca8",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "Scabbard",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 80,
                                        "MaxDurability": 80
                                    }
                                }
                            },
                            {
                                "_id": "5a3e6965c28b723fb9134053",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "b36d4cbef0707c4e7ebe3112",
                                "slotId": "3"
                            },
                            {
                                "_id": "98a2db5f1442d6971e5814c7",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "5a3e6965c28b723fb9134053",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "467b1d83555904d965f6825f",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "b36d4cbef0707c4e7ebe3112",
                                "slotId": "3"
                            },
                            {
                                "_id": "0ba2985e274a1490c997818c",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "467b1d83555904d965f6825f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "05235ac246cce3a9ffb7baa4",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "b36d4cbef0707c4e7ebe3112",
                                "slotId": "4"
                            },
                            {
                                "_id": "fbc1d1b1b668f8573d657d19",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "05235ac246cce3a9ffb7baa4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "8e75d08ef85833f6dfce6f94",
                                "_tpl": "5755356824597772cb798962",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "b36d4cbef0707c4e7ebe3112",
                                "slotId": "5",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 25
                                    }
                                }
                            },
                            {
                                "_id": "2cb026b245c7c96df1d1c26f",
                                "_tpl": "544a11ac4bdc2d470e8b456a",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "e0b11ff37853523c5c14e4c6",
                                "_tpl": "5ab8ee7786f7742d8f33f0b9",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "6f438d30dc873b7bba0a0e77",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "location": {
                                    "x": 1,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "14c7abf2a8e9788a14ab0694",
                                "_tpl": "60098b1705871270cd5352a1",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "e0b11ff37853523c5c14e4c6",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 60
                                    }
                                }
                            },
                            {
                                "_id": "e32c8e999c8d12e085176aa3",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "e0b11ff37853523c5c14e4c6",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "ce737d62f9872b08f7f5887e",
                                "_tpl": "5df8a2ca86f7740bfe6df777",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "ArmorVest",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 25,
                                        "MaxDurability": 40
                                    }
                                }
                            },
                            {
                                "_id": "9b2af48efad6b6d672cf8a11",
                                "_tpl": "656fd7c32668ef0402028fb9",
                                "parentId": "ce737d62f9872b08f7f5887e",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "a2c7409addd358e3bf0315fb",
                                "_tpl": "656fd89bf5a9631d4e042575",
                                "parentId": "ce737d62f9872b08f7f5887e",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "9acaa8a980e7604cee14af4e",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "3b73c49bfbd8a536d6b412b0",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "9acaa8a980e7604cee14af4e",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "42763f2192e034516dd8c7bb",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "9acaa8a980e7604cee14af4e",
                                "slotId": "pocket2",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "e78bc7a4182301291b09213f",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "9acaa8a980e7604cee14af4e",
                                "slotId": "pocket3",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe4977574f15b4ad31b66b6",
                                "_tpl": "566abbc34bdc2d92178b4576"
                            },
                            {
                                "_id": "e5c3e47c21176b8334e8146c",
                                "_tpl": "5755356824597772cb798962",
                                "location": {
                                    "x": 6,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 53
                                    }
                                }
                            },
                            {
                                "_id": "5806e231a30042c12fde181b",
                                "_tpl": "5df8a2ca86f7740bfe6df777",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 32,
                                        "MaxDurability": 49
                                    }
                                }
                            },
                            {
                                "_id": "b51fe7a1890847fed873030c",
                                "_tpl": "656fd7c32668ef0402028fb9",
                                "parentId": "5806e231a30042c12fde181b",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "06e15f4579535caa07d7c0ec",
                                "_tpl": "656fd89bf5a9631d4e042575",
                                "parentId": "5806e231a30042c12fde181b",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "4cfaf5171930c87a1886a8fe",
                                "_tpl": "5b432b965acfc47a8774094e",
                                "location": {
                                    "x": 2,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e3e48944650421c3a9c89794",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "location": {
                                    "x": 5,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "81a8eb4fd830e346c5518ce2",
                                "_tpl": "573719df2459775a626ccbc2",
                                "parentId": "e3e48944650421c3a9c89794",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "8ed5c52d9c9140ae86e5f417",
                                "_tpl": "5710c24ad2720bc3458b45a3",
                                "location": {
                                    "x": 0,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c985733dcd24786be4b22961",
                                "_tpl": "5755356824597772cb798962",
                                "location": {
                                    "x": 5,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 78
                                    }
                                }
                            },
                            {
                                "_id": "a67e23e87d6d9c1899b07c8d",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "location": {
                                    "x": 3,
                                    "y": 11,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 1
                                    }
                                }
                            },
                            {
                                "_id": "314f5a2d44c22696734636c5",
                                "_tpl": "5998529a86f774647f44f421",
                                "location": {
                                    "x": 0,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "eadad20916eba639267237ee",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "314f5a2d44c22696734636c5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "8bc089fccf8e473116e179dd",
                                "_tpl": "5b40e5e25acfc4001a599bea",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 10
                                    }
                                }
                            },
                            {
                                "_id": "b9bc8a471c03bbaeec40455c",
                                "_tpl": "5b432b965acfc47a8774094e",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "0ba9330ad1a7d9d1ec6abd6c",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "location": {
                                    "x": 5,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "86796ab5eebad5989f978786",
                                "_tpl": "573719df2459775a626ccbc2",
                                "parentId": "0ba9330ad1a7d9d1ec6abd6c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "7ee86145bb8fa86637738077",
                                "_tpl": "573719df2459775a626ccbc2",
                                "location": {
                                    "x": 5,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "21d9eb5f86a3ce591de9a584",
                                "_tpl": "58864a4f2459770fcc257101",
                                "location": {
                                    "x": 6,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "c1ae7944c4c0632b2adc85bf",
                                "_tpl": "5998529a86f774647f44f421",
                                "location": {
                                    "x": 1,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b88281dc93e64ee35a374e90",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "c1ae7944c4c0632b2adc85bf",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "7d24166b32916fb95c417acd",
                                "_tpl": "5998529a86f774647f44f421",
                                "location": {
                                    "x": 4,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2a7b9825b8ab37392794b12d",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "7d24166b32916fb95c417acd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "f5abf8a1fe610580a4640fdf",
                                "_tpl": "5998529a86f774647f44f421",
                                "location": {
                                    "x": 3,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c805eb06272a9ca63d5b34f2",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "f5abf8a1fe610580a4640fdf",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "2a87b0b42cd98f7711c91605",
                                "_tpl": "5ab8ee7786f7742d8f33f0b9",
                                "location": {
                                    "x": 4,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "77206a328816bc096ba01214",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "6c6e99d737225500be3fd849",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "x": 4,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 154
                                    }
                                }
                            },
                            {
                                "_id": "0dd2512d39c4a7d2b8f09395",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "x": 3,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a37da0c0a84097275013a6ab",
                                "_tpl": "5a0c27731526d80618476ac4",
                                "location": {
                                    "x": 1,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7d1950debcf72d29dda5e20f",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 2,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "984896ee58d98594211c7b3e",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "7d1950debcf72d29dda5e20f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "a40f9092b0fd69dedeaa5be8",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 2,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "dafacbf3cf93b4022f537ce6",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "a40f9092b0fd69dedeaa5be8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "7a56dc65c675f19577e2c097",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 3,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "079d29d03bb6f818e17803db",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "7a56dc65c675f19577e2c097",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "0867c0a45757d405629f1e36",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3696823160db66e51a4fb0a7",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "0867c0a45757d405629f1e36",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "62c51f6665484230f2291c0f",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 8,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "c1183388513ecd3edcc6f5b3",
                                "_tpl": "60098b1705871270cd5352a1",
                                "location": {
                                    "x": 0,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 60
                                    }
                                }
                            },
                            {
                                "_id": "718cf864d9af8b850f321e41",
                                "_tpl": "60098b1705871270cd5352a1",
                                "location": {
                                    "x": 1,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 60
                                    }
                                }
                            },
                            {
                                "_id": "d801c0aea947c8ca8ee5e95b",
                                "_tpl": "57347d7224597744596b4e72",
                                "location": {
                                    "x": 3,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "ad2d6e922feff9be7fc830f6",
                                "_tpl": "57347d7224597744596b4e72",
                                "location": {
                                    "x": 2,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "36bc1fa54ec11163352d7a80",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "location": {
                                    "x": 4,
                                    "y": 11,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 4
                                    }
                                }
                            },
                            {
                                "_id": "45998352470bf95e5223c6f9",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "x": 4,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7aaa20e52c041b720f740a28",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "x": 1,
                                    "y": 11,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6d3138f0fc4c11bf91098508",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "x": 0,
                                    "y": 11,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "93c9302b4309e8eb38812ad9",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "x": 2,
                                    "y": 11,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7f51d8fa4f4cf24645c36761",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "x": 0,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a33482b2177e26e8b27119f3",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "x": 1,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2eec43f2f15afba27c6dbd75",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "location": {
                                    "x": 2,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cd365771e8db449e94cb00c3",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 7,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "7a97f4ec92a57fb919b06dfe",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e8015ed2d19805236689c5a8",
                                "_tpl": "573719df2459775a626ccbc2",
                                "parentId": "7a97f4ec92a57fb919b06dfe",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "282e614c3ad3e6f5aea22bde",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "location": {
                                    "x": 5,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b70ca7fa4c781a6891a3fb27",
                                "_tpl": "573719df2459775a626ccbc2",
                                "parentId": "282e614c3ad3e6f5aea22bde",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "b522ee60856a0fb93e3f2a17",
                                "_tpl": "58864a4f2459770fcc257101",
                                "location": {
                                    "x": 6,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "16277aee5d54fc561143da94",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "parentId": "c2dbd605cf7ebdebfdfc3860",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "8636d466f4d04c84a4125597",
                                "_tpl": "573719df2459775a626ccbc2",
                                "parentId": "16277aee5d54fc561143da94",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "e6a5f2606d2e711bf91331e0",
                                "_tpl": "59984ab886f7743e98271174",
                                "location": {
                                    "x": 0,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 75
                                    }
                                }
                            },
                            {
                                "_id": "0fc06de6f732a4e979a779fd",
                                "_tpl": "5998517986f7746017232f7e",
                                "parentId": "e6a5f2606d2e711bf91331e0",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "ab0577f4f9d8bfe263e2b172",
                                "_tpl": "599851db86f77467372f0a18",
                                "parentId": "e6a5f2606d2e711bf91331e0",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "c4614104e36157a52c299d04",
                                "_tpl": "5998529a86f774647f44f421",
                                "parentId": "e6a5f2606d2e711bf91331e0",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "6e3f9a06d8615b5d868c74cd",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "c4614104e36157a52c299d04",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "cc28fc9ab3b3334a3b24866c",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "e6a5f2606d2e711bf91331e0",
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
                                "_id": "48a9e3c5b161a22390fdece5",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "e6a5f2606d2e711bf91331e0",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "3c9f56b567f3d66844d1a470",
                                "_tpl": "59e6284f86f77440d569536f",
                                "parentId": "48a9e3c5b161a22390fdece5",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "573a54462dbbfc4dfa484129",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "parentId": "bf864084108a187449290a29",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "33c7cf14df4aae99776ce347",
                                "_tpl": "573719df2459775a626ccbc2",
                                "parentId": "573a54462dbbfc4dfa484129",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "c44b6fb70c528660d2db368b",
                                "_tpl": "5ac4cd105acfc40016339859",
                                "location": {
                                    "x": 7,
                                    "y": 3,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 22
                                    }
                                }
                            },
                            {
                                "_id": "75da4070a8a371080772c3a8",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "c44b6fb70c528660d2db368b",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "e52c319f9b6841faf69d32d2",
                                "_tpl": "59e6284f86f77440d569536f",
                                "parentId": "75da4070a8a371080772c3a8",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "fc91fa76231dbfb9e6270295",
                                "_tpl": "57dc324a24597759501edc20",
                                "parentId": "c44b6fb70c528660d2db368b",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "106bea4a7275d22a1bb6e148",
                                "_tpl": "59e6318286f77444dd62c4cc",
                                "parentId": "c44b6fb70c528660d2db368b",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "39f4e14fe8a6e6ff8ade3a82",
                                "_tpl": "5ac72e475acfc400180ae6fe",
                                "parentId": "c44b6fb70c528660d2db368b",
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
                                "_id": "067a5e68887ac625306ae43e",
                                "_tpl": "6386300124a1dc425c00577a",
                                "parentId": "c44b6fb70c528660d2db368b",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "2e542fbdff8cdf1be022638d",
                                "_tpl": "55d4837c4bdc2d1d4e8b456c",
                                "parentId": "c44b6fb70c528660d2db368b",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "8caabf3d80460b4013af2107",
                                "_tpl": "56dff216d2720bbd668b4568",
                                "parentId": "2e542fbdff8cdf1be022638d",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "5fe4977574f15b4ad31b66b8",
                                "_tpl": "5963866b86f7747bfa1c4462"
                            },
                            {
                                "_id": "5fe4977574f15b4ad31b66b7",
                                "_tpl": "5963866286f7747bf429b572"
                            },
                            {
                                "_id": "60dca3da42ad9b706b369aca",
                                "_tpl": "602543c13fee350cd564d032"
                            },
                            {
                                "_id": "bf864084108a187449290a29",
                                "_tpl": "5448bd6b4bdc2dfc2f8b4569",
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                }
                            },
                            {
                                "_id": "bccde8270fae3f3b01128d94",
                                "_tpl": "6374a822e629013b9c0645c8",
                                "parentId": "bf864084108a187449290a29",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "3559a93cc16a59052f34fd21",
                                "_tpl": "6374a7e7417239a7bf00f042",
                                "parentId": "bf864084108a187449290a29",
                                "slotId": "mod_pistolgrip"
                            },
                            {
                                "_id": "dd4e71f67b738c916f956092",
                                "_tpl": "63c6adcfb4ba094317063742",
                                "parentId": "bccde8270fae3f3b01128d94",
                                "slotId": "mod_sight_rear"
                            },
                            {
                                "_id": "c2dbd605cf7ebdebfdfc3860",
                                "_tpl": "5448bd6b4bdc2dfc2f8b4569",
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 54
                                    }
                                }
                            },
                            {
                                "_id": "2a6272443e4fd59db59eeff3",
                                "_tpl": "6374a822e629013b9c0645c8",
                                "parentId": "c2dbd605cf7ebdebfdfc3860",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "623ee1f27781b00a047694ac",
                                "_tpl": "6374a7e7417239a7bf00f042",
                                "parentId": "c2dbd605cf7ebdebfdfc3860",
                                "slotId": "mod_pistolgrip"
                            },
                            {
                                "_id": "708dbd0c06f404def221fc07",
                                "_tpl": "63c6adcfb4ba094317063742",
                                "parentId": "2a6272443e4fd59db59eeff3",
                                "slotId": "mod_sight_rear"
                            },
                            {
                                "_id": "328147a99ac529e50139e9df",
                                "_tpl": "59e7643b86f7742cbf2c109a",
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b36d4cbef0707c4e7ebe3112",
                                "_tpl": "59e7643b86f7742cbf2c109a",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "7e97bba6da5e9fc43d749567",
                                "_tpl": "60363c0c92ec1c31037959f5",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "FaceCover"
                            },
                            {
                                "_id": "7a2e090b12b983cfe4b382e2",
                                "_tpl": "5a7c4850e899ef00150be885",
                                "parentId": "5fe4977574f15b4ad31b6631",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "ad66f52e1f99d9bed07ffa35",
                                "_tpl": "657baaf0b7e9ca9a02045c02",
                                "parentId": "7a2e090b12b983cfe4b382e2",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "4fa647d817b8fdc003f2fec6",
                                "_tpl": "657bab6ec6f689d3a205b85f",
                                "parentId": "7a2e090b12b983cfe4b382e2",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "ddcd9b6225f40cda8f939e9f",
                                "_tpl": "657babc6f58ba5a6250107a2",
                                "parentId": "7a2e090b12b983cfe4b382e2",
                                "slotId": "Helmet_ears",
                                "upd": {}
                            },
                            {
                                "_id": "1a18b9ccf8bf9f9f31fc0870",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 9500
                                }
                            }
                        ],
                        "questRaidItems": "5fe4977574f15b4ad31b66b7",
                        "questStashItems": "5fe4977574f15b4ad31b66b8",
                        "sortingTable": "60dca3da42ad9b706b369aca",
                        "stash": "5fe4977574f15b4ad31b66b6"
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
                                "Progress": 0
                            },
                            {
                                "Id": "Strength",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Vitality",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Health",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "StressResistance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Metabolism",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Immunity",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Perception",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Intellect",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Attention",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Charisma",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Memory",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Pistol",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Revolver",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "SMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Assault",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Shotgun",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Sniper",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "LMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "HMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Launcher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "AttachedLauncher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Throwing",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Melee",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "DMR",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "RecoilControl",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "AimDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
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
                                "Progress": 0
                            },
                            {
                                "Id": "CovertMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Search",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "MagDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Sniping",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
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
                                "Progress": 0
                            },
                            {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "BearAssaultoperations",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearAuthority",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearAksystems",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearHeavycaliber",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearRawpower",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }
                        ],
                        "Mastering": [],
                        "Points": 0
                    },
                    "Stats": {
                        "Eft": {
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
                            "SessionCounters": {
                                "Items": []
                            },
                            "SessionExperienceMult": 0,
                            "SurvivorClass": "Unknown",
                            "TotalInGameTime": 0,
                            "TotalSessionExperience": 0,
                            "Victims": []
                        }
                    },
                    "TradersInfo": {},
                    "UnlockedInfo": {
                        "unlockedProductionRecipe": []
                    },
                    "moneyTransferLimitData": {
                        "nextResetTime": 1717779074,
                        "remainingLimit": 1000000,
                        "totalLimit": 1000000,
                        "resetInterval": 86400
                    },
                    "WishList": [],
                    "_id": "__REPLACEME__",
                    "aid": "__REPLACEME__",
                    "savage": "__REPLACEME__"
                },
                "dialogues": {},
                "equipmentBuilds": {},
                "suits": [
                    "5cd946231388ce000d572fe3",
                    "5cd945d71388ce000a659dfb",
                    "5f5f45df0bc58666c37e7832",
                    "5f5f46fa5021ce62144be7bd",
                    "5df8e5c886f7744a122d6834",
                    "5e9dcc8a86f77434375990e2",
                    "5e4bb08f86f774069619fbbc",
                    "5df8e72186f7741263108806"
                ],
                "trader": {
                    "initialLoyaltyLevel": {
                        "54cb50c76803fa8b248b4571": 1,
                        "54cb57776803fa99248b456e": 1,
                        "579dc571d53a0658a154fbec": 1,
                        "58330581ace78e27b8b10cee": 1,
                        "5935c25fb3acc3127c3d8cd9": 1,
                        "5a7c2eca46aef81a7ca2145d": 1,
                        "5ac3b934156ae10c4430e83c": 1,
                        "5c0647fdd443bc2504c2d371": 1,
                        "638f541a29ffd1183d187f57": 1
                    },
                    "initialStanding": {
                        "default": -7
                    },
                    "initialSalesSum": 0,
                    "jaegerUnlocked": false,
                    "lockedByDefaultOverride": [
                        "579dc571d53a0658a154fbec"
                    ]
                },
                "weaponbuilds": {}
            },
            "usec": {
                "character": {
                    "TaskConditionCounters": {},
                    "Bonuses": [
                        {
                            "id": "64f5b9e5fa34f11b380756c0",
                            "templateId": "566abbc34bdc2d92178b4576",
                            "type": "StashSize"
                        }
                    ],
                    "Customization": {
                        "Body": "5cde95d97d6c8b647a3769b0",
                        "Feet": "5cde95ef7d6c8b04713c4f2d",
                        "Hands": "5cde95fa7d6c8b04737c2d13",
                        "Head": "__REPLACEME__"
                    },
                    "Encyclopedia": {
                        "5447a9cd4bdc2dbd208b4567": false,
                        "5448bd6b4bdc2dfc2f8b4569": false,
                        "5448c12b4bdc2d02308b456f": false,
                        "5448fee04bdc2dbc018b4567": false,
                        "5449016a4bdc2d6f028b456f": false,
                        "54491bb74bdc2d09088b4567": false,
                        "544a11ac4bdc2d470e8b456a": false,
                        "544a38634bdc2d58388b4568": false,
                        "544a5cde4bdc2d39388b456b": false,
                        "544fb25a4bdc2dfb738b4567": false,
                        "544fb3364bdc2d34748b456a": false,
                        "544fb37f4bdc2dee738b4567": false,
                        "54527a984bdc2d4e668b4567": false,
                        "557ffd194bdc2d28148b457f": false,
                        "55d355e64bdc2d962f8b4569": false,
                        "55d3632e4bdc2d972f8b4569": false,
                        "55d44fd14bdc2d962f8b456e": false,
                        "55d459824bdc2d892f8b4573": false,
                        "55d4887d4bdc2d962f8b4570": false,
                        "55d4ae6c4bdc2d8b2f8b456e": false,
                        "55d4af3a4bdc2d972f8b456f": false,
                        "55d4b9964bdc2d1d4e8b456e": false,
                        "55d5f46a4bdc2d1b198b4567": false,
                        "55d7217a4bdc2d86028b456d": false,
                        "5645bcc04bdc2d363b8b4572": false,
                        "5648a7494bdc2d9d488b4583": false,
                        "5649ad3f4bdc2df8348b4585": false,
                        "5649be884bdc2d79388b4577": false,
                        "564ca99c4bdc2d16268b4589": false,
                        "566abbc34bdc2d92178b4576": false,
                        "56d59856d2720bd8418b456a": false,
                        "56d59948d2720bb7418b4582": false,
                        "56d59d3ad2720bdb418b4577": false,
                        "56d5a1f7d2720bb3418b456a": false,
                        "56d5a2bbd2720bb8418b456a": true,
                        "56d5a407d2720bb3418b456b": true,
                        "56d5a661d2720bd8418b456b": false,
                        "56d5a77ed2720b90418b4568": false,
                        "56dfef82d2720bbd668b4567": true,
                        "56ea8d2fd2720b7c698b4570": false,
                        "572b7fa524597762b747ce82": false,
                        "57347d7224597744596b4e72": false,
                        "57347da92459774491567cf5": false,
                        "573718ba2459775a75491131": false,
                        "5751a25924597722c463c472": false,
                        "5755356824597772cb798962": false,
                        "5755383e24597772cb798966": false,
                        "57dc2fa62459775949412633": false,
                        "57dc324a24597759501edc20": true,
                        "57dc32dc245977596d4ef3d3": false,
                        "57dc334d245977597164366f": true,
                        "57dc347d245977596754e7a1": false,
                        "58864a4f2459770fcc257101": false,
                        "58d3db5386f77426186285a0": false,
                        "590c5f0d86f77413997acfab": false,
                        "590c661e86f7741e566b646a": false,
                        "5926bb2186f7744b1c6c6e60": false,
                        "5926c0df86f77462f647f764": false,
                        "5926c32286f774616e42de99": false,
                        "5926c36d86f77467a92a8629": false,
                        "5926c3b286f774640d189b6b": false,
                        "5926d2be86f774134d668e4e": false,
                        "5926d3c686f77410de68ebc8": false,
                        "5926e16e86f7742f5a0f7ecb": false,
                        "59d36a0086f7747e673f3946": true,
                        "5a0c27731526d80618476ac4": false,
                        "5aa2a7e8e5b5b00016327c16": false,
                        "5ab8f39486f7745cd93a1cca": false,
                        "5ae30bad5acfc400185c2dc4": false,
                        "5ae30db85acfc408fb139a05": false,
                        "5ae30e795acfc408fb139a0b": false,
                        "5b44c8ea86f7742d1627baf1": false,
                        "5c0e9f2c86f77432297fe0a3": false,
                        "5cadc190ae921500103bb3b6": false,
                        "5cadc1c6ae9215000f2775a4": false,
                        "5cadc2e0ae9215051e1c21e7": false,
                        "5cadc390ae921500126a77f1": false,
                        "5cadc431ae921500113bb8d5": false,
                        "5cadc55cae921500103bb3be": false,
                        "5cadd919ae921500126a77f3": false,
                        "5cadd940ae9215051e1c2316": false,
                        "5d1b371186f774253763a656": false,
                        "5d2f213448f0355009199284": false,
                        "5d403f9186f7743cac3f229b": false,
                        "5e2af47786f7746d404f3aaa": false,
                        "5e2af4a786f7746d3f3c3400": false,
                        "5e4d34ca86f774264f758330": false,
                        "5e831507ea0a7c419c2f9bd9": false,
                        "5e9dcf5986f7746c417435b3": false
                    },
                    "Health": {
                        "BodyParts": {
                            "Chest": {
                                "Health": {
                                    "Current": 85,
                                    "Maximum": 85
                                }
                            },
                            "Head": {
                                "Health": {
                                    "Current": 35,
                                    "Maximum": 35
                                }
                            },
                            "LeftArm": {
                                "Health": {
                                    "Current": 60,
                                    "Maximum": 60
                                }
                            },
                            "LeftLeg": {
                                "Health": {
                                    "Current": 65,
                                    "Maximum": 65
                                }
                            },
                            "RightArm": {
                                "Health": {
                                    "Current": 60,
                                    "Maximum": 60
                                }
                            },
                            "RightLeg": {
                                "Health": {
                                    "Current": 65,
                                    "Maximum": 65
                                }
                            },
                            "Stomach": {
                                "Health": {
                                    "Current": 70,
                                    "Maximum": 70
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
                        "UpdateTime": 1608817888
                    },
                    "Hideout": {
                        "Areas": [
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 1,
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
                                "level": 0,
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
                        "Improvement": {},
                        "Production": {}
                    },
                    "Info": {
                        "AccountType": 0,
                        "BannedState": false,
                        "BannedUntil": 0,
                        "Bans": [],
                        "Experience": 0,
                        "GameVersion": "standard",
                        "IsStreamerModeAvailable": false,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 0,
                        "isMigratedSkills": false,
                        "SelectedMemberCategory": 2,
                        "NeedWipeOptions": [],
                        "Nickname": "__REPLACEME__",
                        "NicknameChangeDate": 0,
                        "RegistrationDate": "__REPLACEME__",
                        "SavageLockTime": 0,
                        "Settings": {
                            "AggressorBonus": 0,
                            "BotDifficulty": "easy",
                            "Experience": -1,
                            "Role": "assault",
                            "StandingForKill": 0
                        },
                        "Side": "Usec",
                        "SquadInviteRestriction": false,
                        "HasCoopExtension": false,
                        "Voice": "__REPLACEME__",
                        "lockedMoveCommands": true
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "5fe49cdfa19cac3fa905407f",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "5fe49cdfa19cac3fa905407f",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "a59c7ba8f88289aec3b4c83e",
                                "_tpl": "6401c7b213d9b818bf0e7dd7"
                            },
                            {
                                "_id": "93978f7ebb57ac1dbe9ee3ba",
                                "_tpl": "5447a9cd4bdc2dbd208b4567",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "FirstPrimaryWeapon",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    },
                                    "Repairable": {
                                        "Durability": 51,
                                        "MaxDurability": 30
                                    }
                                }
                            },
                            {
                                "_id": "f48e0a8f545dcf3427d0cf42",
                                "_tpl": "5c0e2ff6d174af02a1659d4a",
                                "parentId": "93978f7ebb57ac1dbe9ee3ba",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "6737c9f8f30c636a3d8d78f0",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "parentId": "93978f7ebb57ac1dbe9ee3ba",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "543be3c0aeff11b162f7fc7a",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "6737c9f8f30c636a3d8d78f0",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "db73ff0f283decb17a5ce048",
                                "_tpl": "55d355e64bdc2d962f8b4569",
                                "parentId": "93978f7ebb57ac1dbe9ee3ba",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "0b5e36eedb9bcd783a0d836e",
                                "_tpl": "5c0faeddd174af02a962601f",
                                "parentId": "93978f7ebb57ac1dbe9ee3ba",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5b86a8ecf31001f987663666",
                                "_tpl": "55d44fd14bdc2d962f8b456e",
                                "parentId": "93978f7ebb57ac1dbe9ee3ba",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "aea685e6a856a6bae8f8ba72",
                                "_tpl": "5c0e2f94d174af029f650d56",
                                "parentId": "db73ff0f283decb17a5ce048",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "88a5d8dfa906bd0eb2bd8af2",
                                "_tpl": "5c0e2f5cd174af02a012cfc9",
                                "parentId": "db73ff0f283decb17a5ce048",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "ec141f102e756ecd38acf734",
                                "_tpl": "5ae30bad5acfc400185c2dc4",
                                "parentId": "db73ff0f283decb17a5ce048",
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
                                "_id": "696f14c78c34a022bdf6e67e",
                                "_tpl": "5c0fafb6d174af02a96260ba",
                                "parentId": "aea685e6a856a6bae8f8ba72",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "dc701dbcb2ee95fa16d09e24",
                                "_tpl": "5ae30e795acfc408fb139a0b",
                                "parentId": "aea685e6a856a6bae8f8ba72",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "27d9542ee2ab1cbb01357e0b",
                                "_tpl": "54491bb74bdc2d09088b4567",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "Scabbard",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                }
                            },
                            {
                                "_id": "cdaf9346f17cce00437d7d2b",
                                "_tpl": "60363c0c92ec1c31037959f5",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "FaceCover",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 100,
                                        "MaxDurability": 100
                                    }
                                }
                            },
                            {
                                "_id": "be8289c2604f45423b2b706f",
                                "_tpl": "64be7110bf597ba84a0a41ea",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "55ff75f5c2e231f2656f4862",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "be8289c2604f45423b2b706f",
                                "slotId": "3"
                            },
                            {
                                "_id": "b71bf5a63a747068b45fbe86",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "55ff75f5c2e231f2656f4862",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "e39e06ce742f7a72db8c4b14",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "be8289c2604f45423b2b706f",
                                "slotId": "2"
                            },
                            {
                                "_id": "549e3ecff3e956e66267486f",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "e39e06ce742f7a72db8c4b14",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "6a41cd0a5c690b7bda1e7bbd",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "be8289c2604f45423b2b706f",
                                "slotId": "1"
                            },
                            {
                                "_id": "abb54aca04ee9a63be97767b",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "6a41cd0a5c690b7bda1e7bbd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "2afb566aab4c555f1215ae2c",
                                "_tpl": "5755356824597772cb798962",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "be8289c2604f45423b2b706f",
                                "slotId": "4",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 25
                                    }
                                }
                            },
                            {
                                "_id": "7a6ce0817c0428d6f97a683a",
                                "_tpl": "544a11ac4bdc2d470e8b456a",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "18399823237ef546eb5e56d2",
                                "_tpl": "5ab8f04f86f774585f4237d8",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "bc01edd6f29ad1e58efaf310",
                                "_tpl": "60098b1705871270cd5352a1",
                                "location": {
                                    "isSearched": true,
                                    "r": "Horizontal",
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "18399823237ef546eb5e56d2",
                                "slotId": "main"
                            },
                            {
                                "_id": "97818c610830b970c7ca08bb",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": "Horizontal",
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "18399823237ef546eb5e56d2",
                                "slotId": "main",
                                "upd": {
                                    "FoodDrink": {
                                        "HpPercent": 1
                                    }
                                }
                            },
                            {
                                "_id": "5d68373a1477ba65381641ae",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "ArmorVest",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 25,
                                        "MaxDurability": 40
                                    }
                                }
                            },
                            {
                                "_id": "19c47c583d1ee0d3a65a38cd",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "5d68373a1477ba65381641ae",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "28ab76e793b58b111be413e0",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "5d68373a1477ba65381641ae",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "43fbe1011ca82c93a3b811f7",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "e08c59336f402d8565637201",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "43fbe1011ca82c93a3b811f7",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "a41f6c9a4b93cbfbea7507d5",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "location": {
                                    "x": 5,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "slotId": "hideout",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 1
                                    }
                                }
                            },
                            {
                                "_id": "aecc3031ffc4cca78e326b74",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "43fbe1011ca82c93a3b811f7",
                                "slotId": "pocket3",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 1
                                    }
                                }
                            },
                            {
                                "_id": "5fe49cdfa19cac3fa9054115",
                                "_tpl": "566abbc34bdc2d92178b4576"
                            },
                            {
                                "_id": "6bbb2b6cda698d8548a9aeea",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "632882b8e69c2d904ba0beb0",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "855d1d507a298c1ea7f0c820",
                                "_tpl": "5926c36d86f77467a92a8629",
                                "parentId": "82dd12b021d0a721e7f9bb35",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "c17018d15b67eaebfbc93dff",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "82dd12b021d0a721e7f9bb35",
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
                                "_id": "3dcb1ccb1a61b6126fda4547",
                                "_tpl": "5c07c9660db834001a66b588",
                                "parentId": "82dd12b021d0a721e7f9bb35",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "e7130c37b28bf4bde7e43abb",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "82dd12b021d0a721e7f9bb35",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "b755dc6afb0a10ee705643b3",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "27544b83f5f92de4a3f0a712",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "e7ffc03474d993e20bf0da7a",
                                "_tpl": "5c0e2f94d174af029f650d56",
                                "parentId": "862f04a30a4fe75bf8101682",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "7ce66e8e3bfc0e2e9978cd73",
                                "_tpl": "5c0e2f5cd174af02a012cfc9",
                                "parentId": "862f04a30a4fe75bf8101682",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "a7365d44d2c1814a1a20f11d",
                                "_tpl": "5ae30bad5acfc400185c2dc4",
                                "parentId": "862f04a30a4fe75bf8101682",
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
                                "_id": "19f664aaa375a59bbf5a0466",
                                "_tpl": "5c0fafb6d174af02a96260ba",
                                "parentId": "e7ffc03474d993e20bf0da7a",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "4debb3c36aeb0ae51447af0b",
                                "_tpl": "5ae30e795acfc408fb139a0b",
                                "parentId": "e7ffc03474d993e20bf0da7a",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "6bacdf5a9d71ef222276a426",
                                "_tpl": "5c05293e0db83400232fff80",
                                "parentId": "a7365d44d2c1814a1a20f11d",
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
                                "_id": "5fe49cdfa19cac3fa9054117",
                                "_tpl": "5963866b86f7747bfa1c4462"
                            },
                            {
                                "_id": "5fe49cdfa19cac3fa9054116",
                                "_tpl": "5963866286f7747bf429b572"
                            },
                            {
                                "_id": "60dca3da42ad9b706b369aca",
                                "_tpl": "602543c13fee350cd564d032"
                            },
                            {
                                "_id": "e584a32c2a23bc405e82274e",
                                "_tpl": "5ea05cf85ad9772e6624305d",
                                "parentId": "5fe49cdfa19cac3fa905407f",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "e8955d477f709182be46a961",
                                "_tpl": "657ba2eef58ba5a625010798",
                                "parentId": "e584a32c2a23bc405e82274e",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "f41cb4195b80780608b68553",
                                "_tpl": "657ba34b9ba22f103e08139b",
                                "parentId": "e584a32c2a23bc405e82274e",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "3d30b7984aeb8337e5a184d6",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 9500
                                }
                            },
                            {
                                "_id": "61fcacf3706a808a1bf7ce15",
                                "_tpl": "5c165d832e2216398b5a7e36",
                                "slotId": "Earpiece",
                                "parentId": "5fe49cdfa19cac3fa905407f"
                            },
                            {
                                "_id": "fa258c6d0eaae51628cb1447",
                                "_tpl": "5c165d832e2216398b5a7e36",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "3f0810107d415134c1f7bd01",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 32,
                                        "MaxDurability": 49
                                    }
                                }
                            },
                            {
                                "_id": "cb0396ba438b05b01d5d22a2",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "3f0810107d415134c1f7bd01",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "d831ef6aa82de6a3b06808ee",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "3f0810107d415134c1f7bd01",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "31e49c22f7c7589d78acf515",
                                "_tpl": "64be7110bf597ba84a0a41ea",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "770f5af19e60ebeacc12c489",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "025eb16cf0b0ef334f87899c",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "08ea39acb00e7da57cf93ef2",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "93f49f26c23ad25e77f76f78",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "eb40cb2f29615fa42499a1c4",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "77e3b613b35617e4a6a1308a",
                                "_tpl": "58d3db5386f77426186285a0",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "0212893ecab5a63dedc50cbf",
                                "_tpl": "5a0c27731526d80618476ac4",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "02f9ddae5880e3aa11622af4",
                                "_tpl": "58864a4f2459770fcc257101",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "66a91bcaaa80cb533017ab35",
                                "_tpl": "58864a4f2459770fcc257101",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "e961641ab2e3b38d5f87b3ce",
                                "_tpl": "5ab8f04f86f774585f4237d8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "3f8e09b678477388fa25df45",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "fc626a0a2e14442b10e0e0b5",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "08ea39acb00e7da57cf93ef2",
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "a013684c5c4dbc7bfba5f2d2",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "76985b6dceace9afa10e2740",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "c00d26110fc718452d8e4d1a",
                                "_tpl": "60098b1705871270cd5352a1",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "5090d04a4279d89a2fce6861",
                                "_tpl": "60098b1705871270cd5352a1",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "ecba5116650fe721e629af1d",
                                "_tpl": "57347d7224597744596b4e72",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "4496fc8228c5ebbb985df8d3",
                                "_tpl": "57347d7224597744596b4e72",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "f7201bdb53a3df7c6b44c294",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "96957e5478525b1226b849f2",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "f9b63515cca0681a39581373",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "ba9df2e07e02f4b9f552a1f6",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 4
                                    }
                                }
                            },
                            {
                                "_id": "597ccaa24ee2d83e16c47bd7",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "slotId": "pocket2",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "43fbe1011ca82c93a3b811f7",
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 2
                                    }
                                }
                            },
                            {
                                "_id": "abe295353d0e4df5443ead4a",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "857c5dbd3550191e01f641ca",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "ebcdf9511c001e177e42b9d5",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "682ce947047a149864c568c0",
                                "_tpl": "60098af40accd37ef2175f27",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "ee2768d8d8d55db1f43aa7a2",
                                "_tpl": "60098af40accd37ef2175f27",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "69427a0561d6ab758558937f",
                                "_tpl": "5447a9cd4bdc2dbd208b4567",
                                "slotId": "hideout",
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 10,
                                        "MaxDurability": 22
                                    }
                                },
                                "location": {
                                    "x": 7,
                                    "y": 3,
                                    "r": "Vertical",
                                    "isSearched": true
                                }               
                            },
                            {
                                "_id": "f0b7ab3de204ae71bf3cc8ba",
                                "_tpl": "55d355e64bdc2d962f8b4569",
                                "slotId": "mod_reciever",
                                "parentId": "69427a0561d6ab758558937f"
                            },
                            {
                                "_id": "31fa5df60076df07199eed87",
                                "_tpl": "5ae30bad5acfc400185c2dc4",
                                "slotId": "mod_sight_rear",
                                "parentId": "f0b7ab3de204ae71bf3cc8ba"
                            },
                            {
                                "_id": "2fb4a358ed396c6ef44b64fc",
                                "_tpl": "55d44fd14bdc2d962f8b456e",
                                "slotId": "mod_charge",
                                "parentId": "69427a0561d6ab758558937f"
                            },
                            {
                                "_id": "09fd00ad2d1e025c888a74eb",
                                "_tpl": "5c0e2ff6d174af02a1659d4a",
                                "slotId": "mod_pistol_grip",
                                "parentId": "69427a0561d6ab758558937f"
                            },
                            {
                                "_id": "0f71a733c63720ca5bd51171",
                                "_tpl": "5aaa5e60e5b5b000140293d6",
                                "slotId": "mod_magazine",
                                "parentId": "69427a0561d6ab758558937f"
                            },
                            {
                                "_id": "f585d9db3affb6d24286903d",
                                "_tpl": "5c0e2f94d174af029f650d56",
                                "slotId": "mod_barrel",
                                "parentId": "f0b7ab3de204ae71bf3cc8ba"
                            },
                            {
                                "_id": "e580f05167c541e28111e6e7",
                                "_tpl": "5c0fafb6d174af02a96260ba",
                                "slotId": "mod_muzzle",
                                "parentId": "f585d9db3affb6d24286903d"
                            },
                            {
                                "_id": "084d40ce04516fb81ef627b4",
                                "_tpl": "5ae30e795acfc408fb139a0b",
                                "slotId": "mod_gas_block",
                                "parentId": "f585d9db3affb6d24286903d"
                            },
                            {
                                "_id": "7437bec9ce1ee4c14914749a",
                                "_tpl": "5c0e2f5cd174af02a012cfc9",
                                "slotId": "mod_handguard",
                                "parentId": "f0b7ab3de204ae71bf3cc8ba"
                            },
                            {
                                "_id": "3fcc1e7711c955c6db4304ec",
                                "_tpl": "5c0faeddd174af02a962601f",
                                "slotId": "mod_stock",
                                "parentId": "69427a0561d6ab758558937f"
                            },
                            {
                                "_id": "7c6331575b28ad87a9e93016",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "c576b626bd05d613d2d4af51",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "0f71a733c63720ca5bd51171",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "ac2c1c3969b4bc3556ac5dcf",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "2cf6389c4fae0f6638dfaa83",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "ebafeba3069ce845c51a7799",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "770f5af19e60ebeacc12c489",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "0d4783041bf64386127273ed",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "93f49f26c23ad25e77f76f78",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "d2dc0050f698f55cd5ffc2cf",
                                "_tpl": "59e6918f86f7746c9f75e849",
                                "parentId": "025eb16cf0b0ef334f87899c",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "b8495bf2fa6b2cb675b40c24",
                                "_tpl": "5926bb2186f7744b1c6c6e60",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 75
                                    }
                                }
                            },
                            {
                                "_id": "2cf6389c4fae0f6638dfaa83",
                                "_tpl": "5d2f213448f0355009199284",
                                "slotId": "mod_magazine",
                                "parentId": "b8495bf2fa6b2cb675b40c24"
                            },
                            {
                                "_id": "48eafbc388bb7a7d38c86eb5",
                                "_tpl": "5926c0df86f77462f647f764",
                                "slotId": "mod_reciever",
                                "parentId": "b8495bf2fa6b2cb675b40c24"
                            },
                            {
                                "_id": "45a7aee625fa73e4f2d8385f",
                                "_tpl": "5926c36d86f77467a92a8629",
                                "slotId": "mod_handguard",
                                "parentId": "48eafbc388bb7a7d38c86eb5"
                            },
                            {
                                "_id": "d5460c4bfbeae374060e9c3c",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "slotId": "mod_sight_rear",
                                "parentId": "48eafbc388bb7a7d38c86eb5"
                            },
                            {
                                "_id": "3504116fba9f5855ad7cbcb3",
                                "_tpl": "5c07c9660db834001a66b588",
                                "slotId": "mod_stock",
                                "parentId": "48eafbc388bb7a7d38c86eb5"
                            },
                            {
                                "_id": "7008a16cbd721cd2d38b863f",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "slotId": "mod_muzzle",
                                "parentId": "48eafbc388bb7a7d38c86eb5"
                            },
                            {
                                "_id": "1f91e4b47102835a43fd0250",
                                "_tpl": "5926c32286f774616e42de99",
                                "slotId": "mod_charge",
                                "parentId": "b8495bf2fa6b2cb675b40c24"
                            },
                            {
                                "_id": "ec5fc5b482d18f7e9620a00a",
                                "_tpl": "5d2f213448f0355009199284",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "f2c9dab5273c997ced3a57db",
                                "_tpl": "5d2f213448f0355009199284",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "5f29eb0732d6fb4145decc24",
                                "_tpl": "5e81c3cbac2bb513793cdc75",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                }
                            },
                            {
                                "_id": "926735643ad884d612b073e6",
                                "_tpl": "5e81c519cb2b95385c177551",
                                "slotId": "mod_barrel",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "644bf99acd480317aeae0e9a",
                                "_tpl": "5e81c6bf763d9f754677beff",
                                "slotId": "mod_pistol_grip",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "f5f9bdc5c81b43728ec27bf9",
                                "_tpl": "5e81edc13397a21db957f6a1",
                                "slotId": "mod_reciever",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "734662cd96dbbfec3c2afd80",
                                "_tpl": "5e81ee4dcb2b95385c177582",
                                "slotId": "mod_sight_rear",
                                "parentId": "f5f9bdc5c81b43728ec27bf9"
                            },
                            {
                                "_id": "f7e829c4852ab33c3527bf89",
                                "_tpl": "5e81ee213397a21db957f6a6",
                                "slotId": "mod_sight_front",
                                "parentId": "f5f9bdc5c81b43728ec27bf9"
                            },
                            {
                                "_id": "92585901b8ff41f5cee8616c",
                                "_tpl": "5e81c4ca763d9f754677befa",
                                "slotId": "mod_magazine",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "f06e92f045cc754a69c2b79c",
                                "_tpl": "5e81c6a2ac2bb513793cdc7f",
                                "slotId": "mod_trigger",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "fd5483208db11a9d3a051a3b",
                                "_tpl": "5e81c550763d9f754677befd",
                                "slotId": "mod_hammer",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "526233fcc404d632e2ff6b0d",
                                "_tpl": "5e81c539cb2b95385c177553",
                                "slotId": "mod_catch",
                                "parentId": "5f29eb0732d6fb4145decc24"
                            },
                            {
                                "_id": "bb144881ac336e034a26c915",
                                "_tpl": "5e81c3cbac2bb513793cdc75",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 50,
                                        "MaxDurability": 54
                                    }
                                }
                            },
                            {
                                "_id": "f0ae3b34ba22f55bb6942089",
                                "_tpl": "5e81c519cb2b95385c177551",
                                "slotId": "mod_barrel",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "6bcb6487ed6da4226cc768c7",
                                "_tpl": "5e81c6bf763d9f754677beff",
                                "slotId": "mod_pistol_grip",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "586f18b1c3afa3aaea0f6249",
                                "_tpl": "5e81edc13397a21db957f6a1",
                                "slotId": "mod_reciever",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "90f311c085e6d30c029a66e7",
                                "_tpl": "5e81ee4dcb2b95385c177582",
                                "slotId": "mod_sight_rear",
                                "parentId": "586f18b1c3afa3aaea0f6249"
                            },
                            {
                                "_id": "a6902c1eb4add2c539d8cdf6",
                                "_tpl": "5e81ee213397a21db957f6a6",
                                "slotId": "mod_sight_front",
                                "parentId": "586f18b1c3afa3aaea0f6249"
                            },
                            {
                                "_id": "2f2f70fac8d6666e5383d7f3",
                                "_tpl": "5e81c4ca763d9f754677befa",
                                "slotId": "mod_magazine",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "1f03be2b0334ff6d537c20bf",
                                "_tpl": "5e81c6a2ac2bb513793cdc7f",
                                "slotId": "mod_trigger",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "9deb9b02a77623517f21b35f",
                                "_tpl": "5e81c550763d9f754677befd",
                                "slotId": "mod_hammer",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "fa885c5e65ca8806075eed69",
                                "_tpl": "5e81c539cb2b95385c177553",
                                "slotId": "mod_catch",
                                "parentId": "bb144881ac336e034a26c915"
                            },
                            {
                                "_id": "18ceaae9042fe5a95e60a824",
                                "_tpl": "5f3e77b26cda304dcc634057",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "4e9ca6bde17a46d2e0c0e7a7",
                                "_tpl": "5f3e77b26cda304dcc634057",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "bfff587a3107651ea54d0663",
                                "_tpl": "5f3e77b26cda304dcc634057",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "8f62869ad85a983f0014f807",
                                "_tpl": "5f3e77b26cda304dcc634057",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115"
                            },
                            {
                                "_id": "a0dd1b89f4d5ecf5cf6f4ab7",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "287a960d9d8955d54877f948",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "92585901b8ff41f5cee8616c",
                                "upd": {
                                    "StackObjectsCount": 7
                                }
                            },
                            {
                                "_id": "4f49bbc8f5dc1d7fc8788929",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "parentId": "bfff587a3107651ea54d0663",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 7
                                }
                            },
                            {
                                "_id": "479bf82cda9087e04e086767",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "parentId": "18ceaae9042fe5a95e60a824",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 7
                                }
                            },
                            {
                                "_id": "5985437fe22093339b704447",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "parentId": "8f62869ad85a983f0014f807",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 7
                                }
                            },
                            {
                                "_id": "b97dde86692a8dbc5fb5079e",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "parentId": "4e9ca6bde17a46d2e0c0e7a7",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 7
                                }
                            },
                            {
                                "_id": "2b4b093e9d240f30b2214bee",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "ec5fc5b482d18f7e9620a00a",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "04ee96475ebefea4546e0b41",
                                "_tpl": "58864a4f2459770fcc257101",
                                "parentId": "f2c9dab5273c997ced3a57db",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "f624370aa6b869e21dccdf2e",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "parentId": "2f2f70fac8d6666e5383d7f3",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 7
                                }
                            },
                            {
                                "_id": "9060a88c130cb34ad65554d0",
                                "_tpl": "5755356824597772cb798962",
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 53
                                    }
                                }
                            },
                            {
                                "_id": "b5babee5f79a82d5ff9c7f1f",
                                "_tpl": "5755356824597772cb798962",
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 78
                                    }
                                }
                            },
                            {
                                "_id": "155c9b488ca0d06a4b92b8ec",
                                "_tpl": "590c661e86f7741e566b646a",
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "MedKit": {
                                        "HpResource": 154
                                    }
                                }
                            },
                            {
                                "_id": "0490b3dbc2e5e672a84b058b",
                                "_tpl": "5efb0fc6aeb21837e749c801",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 6
                                }
                            }
                        ],
                        "questRaidItems": "5fe49cdfa19cac3fa9054116",
                        "questStashItems": "5fe49cdfa19cac3fa9054117",
                        "sortingTable": "60dca3da42ad9b706b369aca",
                        "stash": "5fe49cdfa19cac3fa9054115"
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
                                "Progress": 0
                            },
                            {
                                "Id": "Strength",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Vitality",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Health",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "StressResistance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Metabolism",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Immunity",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Perception",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Intellect",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Attention",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Charisma",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Memory",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Pistol",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Revolver",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "SMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Assault",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Shotgun",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Sniper",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "LMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "HMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Launcher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "AttachedLauncher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Throwing",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Melee",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "DMR",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "RecoilControl",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "AimDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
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
                                "Progress": 0
                            },
                            {
                                "Id": "CovertMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Search",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "MagDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "Sniping",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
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
                                "Progress": 0
                            },
                            {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            },
                            {
                                "Id": "BearAssaultoperations",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearAuthority",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearAksystems",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearHeavycaliber",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, 
                            {
                                "Id": "BearRawpower",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }
                        ],
                        "Mastering": [],
                        "Points": 0
                    },
                    "Stats": {
                        "Eft": {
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
                        }
                    },
                    "TradersInfo": {},
                    "UnlockedInfo": {
                        "unlockedProductionRecipe": []
                    },
                    "moneyTransferLimitData": {
                        "nextResetTime": 1717779074,
                        "remainingLimit": 1000000,
                        "totalLimit": 1000000,
                        "resetInterval": 86400
                    },
                    "WishList": [],
                    "_id": "__REPLACEME__",
                    "aid": "__REPLACEME__",
                    "savage": "__REPLACEME__"
                },
                "dialogues": {},
                "equipmentBuilds": {},
                "suits": [
                    "5cde9ec17d6c8b04723cf479",
                    "5cde9e957d6c8b0474535da7",
                    "5d1f648a86f7744bcd135841",
                    "5d1f623386f7744bcd135833",
                    "5f5f46086760b4138443b358",
                    "5e9dccd686f774343b592592",
                    "5e9dcb9c86f7743e20652f25",
                    "5f5f471bdf4f3100376a815e"
                ],
                "trader": {
                    "initialLoyaltyLevel": {
                        "54cb50c76803fa8b248b4571": 1,
                        "54cb57776803fa99248b456e": 1,
                        "579dc571d53a0658a154fbec": 1,
                        "58330581ace78e27b8b10cee": 1,
                        "5935c25fb3acc3127c3d8cd9": 1,
                        "5a7c2eca46aef81a7ca2145d": 1,
                        "5ac3b934156ae10c4430e83c": 1,
                        "5c0647fdd443bc2504c2d371": 1,
                        "638f541a29ffd1183d187f57": 1
                    },
                    "initialStanding": {
                        "default": -7
                    },
                    "initialSalesSum": 0,
                    "jaegerUnlocked": false,
                    "lockedByDefaultOverride": [
                        "579dc571d53a0658a154fbec"
                    ]
                },
                "weaponbuilds": {}
            }
        }

        this.logger.success("Profile 21: [WorseThan] enabled.");
    }
}