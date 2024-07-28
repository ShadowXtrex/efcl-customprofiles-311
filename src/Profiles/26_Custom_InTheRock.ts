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
export class InTheRock 
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    
    public customRockySTD(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const profiles = this.db.templates.profiles;
        
        profiles["Rocky's Standard"] =
        {
            "descriptionLocaleKey": "Rocky's Standard Fika Experience",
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
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 0
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 1
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 2
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 4
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 5
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 6
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 7
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 8
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 9
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 10
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 11
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 12
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 13
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 14
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 15
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 16
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": false,
                                "slots": [],
                                "type": 17
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 18
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 19
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 20
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 21
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 22
                            }, {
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
                            "BotDifficulty": "easy",
                            "Experience": -1,
                            "Role": "assault"
                        },
                        "Side": "Bear",
                        "SquadInviteRestriction": false,
                        "HasCoopExtension": false,
                        "Voice": "__REPLACEME__",
                        "lockedMoveCommands": true
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "791cb592dce4950db7f01270",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "791cb592dce4950db7f01270",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "5ce33eb9f0b3d6abbe82119c",
                                "_tpl": "6401c7b213d9b818bf0e7dd7"
                            },
                            {
                                "_id": "e2771926b2614e5328c83cec",
                                "_tpl": "5bffdc370db834001d23eca8",
                                "parentId": "791cb592dce4950db7f01270",
                                "slotId": "Scabbard",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 80,
                                        "MaxDurability": 80
                                    }
                                }
                            },
                            {
                                "_id": "33ea24d56270f2418d3a7c40",
                                "_tpl": "5732ee6a24597719ae0c0281",
                                "parentId": "791cb592dce4950db7f01270",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "e3258b51da3813158924ed75",
                                "_tpl": "CustomPocket",
                                "parentId": "791cb592dce4950db7f01270",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "5fe4977574f15b4ad31b66b6",
                                "_tpl": "566abbc34bdc2d92178b4576"
                            },
                            {
                                "_id": "5999b1ff9c49c5b75bdfe42f",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 250000
                                }
                            },
                            {
                                "_id": "19bf6a27fd0f2033c0351e49",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 7,
                                    "y": 0,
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
                                "_id": "16559298267dfd4a45b955e1",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 8,
                                    "y": 0,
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
                                "_id": "31d599ced44343439045cbdd",
                                "_tpl": "5448fee04bdc2dbc018b4567",
                                "location": {
                                    "x": 7,
                                    "y": 2,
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
                                "_id": "4ec6c9466cb6045d0c1022f0",
                                "_tpl": "5448fee04bdc2dbc018b4567",
                                "location": {
                                    "x": 8,
                                    "y": 2,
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
                                "_id": "4c3f64d37ab2aac86fc35808",
                                "_tpl": "5448fee04bdc2dbc018b4567",
                                "location": {
                                    "x": 9,
                                    "y": 2,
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
                                "_id": "4311f6375d4354a5775ca017",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 9,
                                    "y": 0,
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
                                "_id": "062017502330829511646e6d",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175028851785463e5a19",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175028923465541bca08",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201750412901829172d820",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201750411633477735ff09",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201750465962377557cb5a",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062017504628309001525a97",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175059994193688e7287",
                                "_tpl": "5755356824597772cb798962",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175059540550729d68e0",
                                "_tpl": "5755356824597772cb798962",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175114592498523a98f9",
                                "_tpl": "60098af40accd37ef2175f27",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175114967918986c0080",
                                "_tpl": "60098af40accd37ef2175f27",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062017514034077918322b32",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 2500,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175653316819922b2291",
                                "_tpl": "64a536392d2c4e6e970f4121",
                                "slotId": "TacticalVest",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201756535076548210ccc3",
                                "_tpl": "6570653e89fd4926380b733e",
                                "slotId": "Soft_armor_front",
                                "parentId": "0620175653316819922b2291"
                            },
                            {
                                "_id": "06201756531440245064cf2a",
                                "_tpl": "6570658a89fd4926380b7346",
                                "slotId": "Soft_armor_back",
                                "parentId": "0620175653316819922b2291"
                            },
                            {
                                "_id": "0620175727234601904ef320",
                                "_tpl": "5d5fca1ea4b93635fd598c07",
                                "slotId": "Eyewear",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062017573237068044415d14",
                                "_tpl": "5b432f3d5acfc4704b4a1dfb",
                                "slotId": "FaceCover",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175741624266912728fd",
                                "_tpl": "5a7c4850e899ef00150be885",
                                "slotId": "Headwear",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062017574153706074965d35",
                                "_tpl": "657baaf0b7e9ca9a02045c02",
                                "slotId": "Helmet_top",
                                "parentId": "0620175741624266912728fd"
                            },
                            {
                                "_id": "062017574127849566163c32",
                                "_tpl": "657bab6ec6f689d3a205b85f",
                                "slotId": "Helmet_back",
                                "parentId": "0620175741624266912728fd"
                            },
                            {
                                "_id": "062017574181329207173b5f",
                                "_tpl": "657babc6f58ba5a6250107a2",
                                "slotId": "Helmet_ears",
                                "parentId": "0620175741624266912728fd"
                            },
                            {
                                "_id": "06201758158170770013d669",
                                "_tpl": "5645bcc04bdc2d363b8b4572",
                                "slotId": "Earpiece",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062017585385862863812a15",
                                "_tpl": "5b3f3b0186f774021a2afef7",
                                "slotId": "ArmBand",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620175954834895457bbd83",
                                "_tpl": "618bb76513f5097c8d5aa2d5",
                                "slotId": "Backpack",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018024828633071162c4d",
                                "_tpl": "57371aab2459775a77142f22",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201802488921950254df2e",
                                "_tpl": "57371aab2459775a77142f22",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201802483419320559af95",
                                "_tpl": "57371aab2459775a77142f22",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620180248495411001b7379",
                                "_tpl": "57371aab2459775a77142f22",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620180345666446055e6a10",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018034582350450237c80",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "0620181227714579075c7233",
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620180345157792627df3e0",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "06201812274239366795b925",
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620180345401019542d4f3d",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018034522111519816199",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018034590275591662c1c",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe4977574f15b4ad31b66b6",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201806596130341246aae1",
                                "_tpl": "5448bd6b4bdc2dfc2f8b4569",
                                "slotId": "Holster",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620180659994840176e7cdf",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "slotId": "mod_magazine",
                                "parentId": "06201806596130341246aae1"
                            },
                            {
                                "_id": "0620180659291910133d647c",
                                "_tpl": "6374a822e629013b9c0645c8",
                                "slotId": "mod_reciever",
                                "parentId": "06201806596130341246aae1"
                            },
                            {
                                "_id": "06201806598688100772d214",
                                "_tpl": "63c6adcfb4ba094317063742",
                                "slotId": "mod_sight_rear",
                                "parentId": "0620180659291910133d647c"
                            },
                            {
                                "_id": "0620180659479975872937bc",
                                "_tpl": "6374a7e7417239a7bf00f042",
                                "slotId": "mod_pistolgrip",
                                "parentId": "06201806596130341246aae1"
                            },
                            {
                                "_id": "062018071363740632072914",
                                "_tpl": "5644bd2b4bdc2d3b4c8b4572",
                                "slotId": "FirstPrimaryWeapon",
                                "parentId": "791cb592dce4950db7f01270",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018071348162466652a76",
                                "_tpl": "5649b0fc4bdc2d17108b4588",
                                "slotId": "mod_stock",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "06201807137435102801661d",
                                "_tpl": "5a0c59791526d8dba737bba7",
                                "slotId": "mod_stock",
                                "parentId": "062018071348162466652a76"
                            },
                            {
                                "_id": "0620180713676964909e1e2e",
                                "_tpl": "5b30ac585acfc433000eb79c",
                                "slotId": "mod_pistol_grip",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "06201807131729516053f5ff",
                                "_tpl": "5c82342f2e221644f31c060e",
                                "slotId": "mod_mount_000",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "0620180713386371411145d2",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "slotId": "mod_gas_block",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "0620180713666718976cd142",
                                "_tpl": "5c617a5f2e2216000f1e81b3",
                                "slotId": "mod_handguard",
                                "parentId": "0620180713386371411145d2"
                            },
                            {
                                "_id": "062018071364778335520f9b",
                                "_tpl": "5c7fc87d2e221644f31c0298",
                                "slotId": "mod_foregrip",
                                "parentId": "0620180713666718976cd142"
                            },
                            {
                                "_id": "06201807137256972391588d",
                                "_tpl": "560d657b4bdc2da74d8b4572",
                                "slotId": "mod_tactical",
                                "parentId": "0620180713666718976cd142"
                            },
                            {
                                "_id": "062018071324497358658819",
                                "_tpl": "5649aa744bdc2ded0b8b457e",
                                "slotId": "mod_muzzle",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "0620180713870894104c89ff",
                                "_tpl": "5649af094bdc2df8348b4586",
                                "slotId": "mod_reciever",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "06201807131599231450e37d",
                                "_tpl": "5649b0544bdc2d1b2b8b458a",
                                "slotId": "mod_sight_rear",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "062018071360325675463c23",
                                "_tpl": "564ca99c4bdc2d16268b4589",
                                "slotId": "mod_magazine",
                                "parentId": "062018071363740632072914"
                            },
                            {
                                "_id": "062018073330565181892025",
                                "_tpl": "656f9d5900d62bcd2e02407c",
                                "slotId": "Back_plate",
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018073330715359548663",
                                "_tpl": "656f9d5900d62bcd2e02407c",
                                "slotId": "Front_plate",
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674b69c01000f6c8b62f100",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "parentId": "062018071360325675463c23",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674b6a501000f6c8be3597d",
                                "_tpl": "57371aab2459775a77142f22",
                                "parentId": "0620180659994840176e7cdf",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 8,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201812185674956954ee3b",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "slotId": "4",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018121858011270840bff",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "slotId": "3",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620181218804276034655ba",
                                "_tpl": "5448c12b4bdc2d02308b456f",
                                "slotId": "5",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201812274239366795b925",
                                "_tpl": "564ca99c4bdc2d16268b4589",
                                "slotId": "4",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620181227714579075c7233",
                                "_tpl": "564ca99c4bdc2d16268b4589",
                                "slotId": "5",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062018122791056053063013",
                                "_tpl": "564ca99c4bdc2d16268b4589",
                                "slotId": "3",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620175653316819922b2291",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674b80401000f6c8b230ad7",
                                "_tpl": "56dff2ced2720bb4668b4567",
                                "parentId": "062018122791056053063013",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674b80501000f6c8b8d7810",
                                "_tpl": "57371aab2459775a77142f22",
                                "parentId": "062018121858011270840bff",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 8,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674b80e01000f6c8bb45eb8",
                                "_tpl": "57371aab2459775a77142f22",
                                "parentId": "06201812185674956954ee3b",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 8,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674b80e01000f6c8b94eeab",
                                "_tpl": "57371aab2459775a77142f22",
                                "parentId": "0620181218804276034655ba",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 8,
                                    "SpawnedInSession": false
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
                            }, {
                                "Id": "BotSound",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Endurance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Strength",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Vitality",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Health",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "StressResistance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Metabolism",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Immunity",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Perception",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Intellect",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Attention",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Charisma",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Memory",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Pistol",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Revolver",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "SMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Assault",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Shotgun",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Sniper",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "LMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "HMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Launcher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "AttachedLauncher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Throwing",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Melee",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "DMR",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "RecoilControl",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "AimDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "TroubleShooting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Surgery",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "CovertMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Search",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "MagDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Sniping",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "ProneMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "FieldMedicine",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "FirstAid",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "LightVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "HeavyVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "WeaponModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "AdvancedModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "NightOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "SilentOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Lockpicking",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "WeaponTreatment",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Freetrading",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Auctions",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Cleanoperations",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Barter",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Shadowconnections",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Taskperformance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Crafting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "BearAssaultoperations",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
                                "Id": "BearAuthority",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
                                "Id": "BearAksystems",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
                                "Id": "BearHeavycaliber",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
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
                    "5cd945d71388ce000a659dfb"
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
                        "default": 0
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
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 0
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 1
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 2
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 4
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 5
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 6
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 7
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 8
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 9
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 10
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 11
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 12
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 13
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 14
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 15
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 16
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": false,
                                "slots": [],
                                "type": 17
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 18
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 19
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 20
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 21
                            }, {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 22
                            }, {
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
                            "BotDifficulty": "easy",
                            "Experience": -1,
                            "Role": "assault"
                        },
                        "Side": "Usec",
                        "SquadInviteRestriction": false,
                        "HasCoopExtension": false,
                        "Voice": "__REPLACEME__",
                        "lockedMoveCommands": true
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "9c8c357d1906812742d22664",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "9c8c357d1906812742d22664",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "da2430b23b7b006c7c0da9e7",
                                "_tpl": "6401c7b213d9b818bf0e7dd7"
                            },
                            {
                                "_id": "9da6b2ce081acb25642a55bd",
                                "_tpl": "54491bb74bdc2d09088b4567",
                                "parentId": "9c8c357d1906812742d22664",
                                "slotId": "Scabbard",
                                "upd": {
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                }
                            },
                            {
                                "_id": "7aee1451e388a0c6db27641d",
                                "_tpl": "5732ee6a24597719ae0c0281",
                                "parentId": "9c8c357d1906812742d22664",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "2f6f1a30bae9bbb90078e647",
                                "_tpl": "CustomPocket",
                                "parentId": "9c8c357d1906812742d22664",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "5fe49cdfa19cac3fa9054115",
                                "_tpl": "566abbc34bdc2d92178b4576"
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
                                "_id": "06201644047880572366b5f7",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 250000,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164410601676429985f8",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 2500,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164448555546948e6dc8",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201644482265298142c7d4",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201644521675004117015a",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164452131717169750e7",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016445754215137777b05",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201645005944306673b6ef",
                                "_tpl": "60098af40accd37ef2175f27",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201645003976833210e9a7",
                                "_tpl": "60098af40accd37ef2175f27",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016450520398435747002",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164505490337114c854e",
                                "_tpl": "544fb37f4bdc2dee738b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201645203170630516c60d",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201645201824742058ab2f",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016452081015718000d8c",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164527332203612847df",
                                "_tpl": "5448fee04bdc2dbc018b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164527133762347779e6",
                                "_tpl": "5448fee04bdc2dbc018b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201645272307712082aac4",
                                "_tpl": "5448fee04bdc2dbc018b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164625218619057fd4a3",
                                "_tpl": "5c07c60e0db834002330051f",
                                "slotId": "FirstPrimaryWeapon",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620164625334322090d04b0",
                                "_tpl": "5649be884bdc2d79388b4577",
                                "slotId": "mod_stock",
                                "parentId": "0620164625218619057fd4a3"
                            },
                            {
                                "_id": "0620164625581992672d3cc7",
                                "_tpl": "56eabf3bd2720b75698b4569",
                                "slotId": "mod_stock_000",
                                "parentId": "0620164625334322090d04b0"
                            },
                            {
                                "_id": "06201646258587116257cf12",
                                "_tpl": "55d44fd14bdc2d962f8b456e",
                                "slotId": "mod_charge",
                                "parentId": "0620164625218619057fd4a3"
                            },
                            {
                                "_id": "0620164625305505322ec6dc",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "slotId": "mod_pistol_grip",
                                "parentId": "0620164625218619057fd4a3"
                            },
                            {
                                "_id": "06201646252480804015ec8b",
                                "_tpl": "5c0e2f26d174af02a9625114",
                                "slotId": "mod_reciever",
                                "parentId": "0620164625218619057fd4a3"
                            },
                            {
                                "_id": "06201646258335332641f8b2",
                                "_tpl": "6034e3e20ddce744014cb878",
                                "slotId": "mod_handguard",
                                "parentId": "06201646252480804015ec8b"
                            },
                            {
                                "_id": "06201646251829996758f707",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "slotId": "mod_foregrip",
                                "parentId": "06201646258335332641f8b2"
                            },
                            {
                                "_id": "06201646256035843201e744",
                                "_tpl": "5c7fc87d2e221644f31c0298",
                                "slotId": "mod_foregrip",
                                "parentId": "06201646251829996758f707"
                            },
                            {
                                "_id": "06201646257679110915822f",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "slotId": "mod_mount_002",
                                "parentId": "06201646258335332641f8b2"
                            },
                            {
                                "_id": "06201646252610091900d23b",
                                "_tpl": "56def37dd2720bec348b456a",
                                "slotId": "mod_tactical",
                                "parentId": "06201646257679110915822f"
                            },
                            {
                                "_id": "0620164625302847982e8d19",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "06201646258335332641f8b2"
                            },
                            {
                                "_id": "06201646259446366760ca24",
                                "_tpl": "63d3d44a2a49307baf09386d",
                                "slotId": "mod_barrel",
                                "parentId": "06201646252480804015ec8b"
                            },
                            {
                                "_id": "06201646259224469388f339",
                                "_tpl": "544a38634bdc2d58388b4568",
                                "slotId": "mod_muzzle",
                                "parentId": "06201646259446366760ca24"
                            },
                            {
                                "_id": "0620164625664811796238e7",
                                "_tpl": "56eabcd4d2720b66698b4574",
                                "slotId": "mod_gas_block",
                                "parentId": "06201646259446366760ca24"
                            },
                            {
                                "_id": "0620164625611002458c95b6",
                                "_tpl": "59db7eed86f77461f8380365",
                                "slotId": "mod_scope",
                                "parentId": "06201646252480804015ec8b"
                            },
                            {
                                "_id": "0620164625633365086a348c",
                                "_tpl": "59db7e1086f77448be30ddf3",
                                "slotId": "mod_scope",
                                "parentId": "0620164625611002458c95b6"
                            },
                            {
                                "_id": "0620164625225375265fa859",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "06201646252480804015ec8b"
                            },
                            {
                                "_id": "062016462549242975273673",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "slotId": "mod_magazine",
                                "parentId": "0620164625218619057fd4a3"
                            },
                            {
                                "_id": "06201646261933930456c347",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "Holster",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016462645339028914ffe",
                                "_tpl": "6272370ee4013c5d7e31f418",
                                "slotId": "mod_tactical",
                                "parentId": "06201646261933930456c347"
                            },
                            {
                                "_id": "062016462646731554261a58",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "slotId": "mod_barrel",
                                "parentId": "06201646261933930456c347"
                            },
                            {
                                "_id": "06201646263215197202e48f",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "slotId": "mod_reciever",
                                "parentId": "06201646261933930456c347"
                            },
                            {
                                "_id": "062016462691583046091ce7",
                                "_tpl": "5a7d9104159bd400134c8c21",
                                "slotId": "mod_sight_front",
                                "parentId": "06201646263215197202e48f"
                            },
                            {
                                "_id": "06201646263221678502f9f1",
                                "_tpl": "5a7d912f159bd400165484f3",
                                "slotId": "mod_sight_rear",
                                "parentId": "06201646263215197202e48f"
                            },
                            {
                                "_id": "062016462611450207309fab",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "slotId": "8",
                                "parentId": "0620170833335233177ba6ed",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "06201650403157985871f4e1",
                                "_tpl": "5755356824597772cb798962",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201650402402259306d0bf",
                                "_tpl": "5755356824597772cb798962",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016511126205579222270",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "06201651346106241383d0a8",
                                "upd": {
                                    "StackObjectsCount": 17,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201651117515501677a83a",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165111615038060e927c",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016511144347731471802",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016511148469783316c6f",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165111648553157b573b",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "062016462611450207309fab",
                                "upd": {
                                    "StackObjectsCount": 17,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016512598719135403b9c",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "0620165224680622823b13ae",
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165125918459806b0bc7",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 1,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201651257927748035e898",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165125794603744d4713",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165125581808335ec61a",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49cdfa19cac3fa9054115",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201651251289004543f117",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "slotId": "cartridges",
                                "location": 0,
                                "parentId": "0620165224466383082e3095",
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201651346106241383d0a8",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "slotId": "7",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620170833335233177ba6ed",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201651349518270260ef0d",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "slotId": "mod_magazine",
                                "parentId": "06201646261933930456c347",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165224466383082e3095",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "slotId": "2",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620170833335233177ba6ed",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016522443873241163988",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "slotId": "1",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620170833335233177ba6ed",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165224680622823b13ae",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "slotId": "3",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "0620170833335233177ba6ed",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674a4f0010016f7e411b343",
                                "_tpl": "64b7bbb74b75259c590fa897",
                                "parentId": "06201651349518270260ef0d",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674a4f7010016f7e45d2f49",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "parentId": "062016522443873241163988",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "6674a4fb010016f7e4f438ee",
                                "_tpl": "54527a984bdc2d4e668b4567",
                                "parentId": "062016462549242975273673",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165720739499389e668c",
                                "_tpl": "5ab8f85d86f7745cd93a1cf5",
                                "slotId": "FaceCover",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201657532668447781fcb0",
                                "_tpl": "5645bcc04bdc2d363b8b4572",
                                "slotId": "Earpiece",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016575689295332921c8c",
                                "_tpl": "5c1a1cc52e221602b3136e3d",
                                "slotId": "Eyewear",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "062016580954134861808dd4",
                                "_tpl": "5b3f3af486f774679e752c1f",
                                "slotId": "ArmBand",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620165840693164030b278d",
                                "_tpl": "618cfae774bb2d036a049e7c",
                                "slotId": "Backpack",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620170833335233177ba6ed",
                                "_tpl": "61bc85697113f767765c7fe7",
                                "slotId": "TacticalVest",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201708334707522108ea8e",
                                "_tpl": "6572fc809a866b80ab07eb59",
                                "slotId": "Soft_armor_front",
                                "parentId": "0620170833335233177ba6ed"
                            },
                            {
                                "_id": "062017083395548561998f18",
                                "_tpl": "6572fc8c9a866b80ab07eb5d",
                                "slotId": "Soft_armor_back",
                                "parentId": "0620170833335233177ba6ed"
                            },
                            {
                                "_id": "06201708331902266881cb9e",
                                "_tpl": "6572fc989a866b80ab07eb61",
                                "slotId": "Soft_armor_left",
                                "parentId": "0620170833335233177ba6ed"
                            },
                            {
                                "_id": "062017083395256481437f27",
                                "_tpl": "6572fca39a866b80ab07eb65",
                                "slotId": "soft_armor_right",
                                "parentId": "0620170833335233177ba6ed"
                            },
                            {
                                "_id": "062017085047767028802a23",
                                "_tpl": "5b432d215acfc4771e1c6624",
                                "slotId": "Headwear",
                                "parentId": "9c8c357d1906812742d22664",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "06201708508726088507de7f",
                                "_tpl": "657bb92fa1c61ee0c303631f",
                                "slotId": "Helmet_top",
                                "parentId": "062017085047767028802a23"
                            },
                            {
                                "_id": "0620170850609224332bbd45",
                                "_tpl": "657bb99db30eca976305117f",
                                "slotId": "Helmet_back",
                                "parentId": "062017085047767028802a23"
                            },
                            {
                                "_id": "0620171123969654760386b1",
                                "_tpl": "656f9d5900d62bcd2e02407c",
                                "slotId": "Back_plate",
                                "parentId": "0620170833335233177ba6ed",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0620171123800920777d6fed",
                                "_tpl": "656f9d5900d62bcd2e02407c",
                                "slotId": "Front_plate",
                                "parentId": "0620170833335233177ba6ed",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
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
                            }, {
                                "Id": "BotSound",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Endurance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Strength",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Vitality",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Health",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "StressResistance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Metabolism",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Immunity",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Perception",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Intellect",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Attention",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Charisma",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Memory",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Pistol",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Revolver",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "SMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Assault",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Shotgun",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Sniper",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "LMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "HMG",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Launcher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "AttachedLauncher",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Throwing",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Melee",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "DMR",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "RecoilControl",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "AimDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "TroubleShooting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Surgery",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "CovertMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Search",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "MagDrills",
                                "LastAccess": -2147483648,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Sniping",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "ProneMovement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "FieldMedicine",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "FirstAid",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "LightVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "HeavyVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "WeaponModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "AdvancedModding",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "NightOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "SilentOps",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Lockpicking",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "WeaponTreatment",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Freetrading",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Auctions",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Cleanoperations",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Barter",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Shadowconnections",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Taskperformance",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "Crafting",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 0
                            }, {
                                "Id": "BearAssaultoperations",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
                                "Id": "BearAuthority",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
                                "Id": "BearAksystems",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
                                "Id": "BearHeavycaliber",
                                "Progress": 0,
                                "PointsEarnedDuringSession": 0,
                                "LastAccess": 0
                            }, {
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
                    "5cde9e957d6c8b0474535da7"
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
                        "default": 0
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

        this.logger.success("Profile 26: [Rocky's Standard] enabled.");
    }
}