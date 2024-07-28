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

export class SOF7Unheard
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    
    public sof7uProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const profiles = this.db.templates.profiles;
        
        profiles["Special Operations Forces '7' Unheard"] =
        {
            "descriptionLocaleKey": "Same as SOF7, but with the Unheard content upgrade.",
            "bear": {
                "character": {
                    "TaskConditionCounters": {},
                    "Bonuses": [
                        {
                            "id": "64f5b9e5fa34f11b380756c0",
                            "templateId": "566abbc34bdc2d92178b4576",
                            "type": "StashSize"
                        },
                        {
                            "id": "64f5b9e5fa34f11b380756c2",
                            "templateId": "5811ce572459770cba1a34ea",
                            "type": "StashSize"
                        },
                        {
                            "id": "64f5b9e5fa34f11b380756c4",
                            "templateId": "5811ce662459770f6f490f32",
                            "type": "StashSize"
                        },
                        {
                            "id": "64f5b9e5fa34f11b380756c6",
                            "templateId": "5811ce772459770e9e5f9532",
                            "type": "StashSize"
                        },
                        {
                            "id": "57087a3a6da6831c8495275e",
                            "value": 28,
                            "type": "StashRows",
                            "passive": true,
                            "visible": true,
                            "production": false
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
                        "5f4f9eb969cdc30ff33f09db": false,
                        "61faa91878830f069b6b7967": false,
                        "627a4e6b255f7527fb05a0f6": false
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
                        "UpdateTime": 1608815684
                    },
                    "Hideout": {
                        "Areas": [
                            {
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
                                "level": 1,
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
                                "level": 1,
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
                                "level": 1,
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
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 24
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 25
                            }
                        ],
                        "Improvement": {},
                        "Production": {},
                        "Seed": 222222222
                    },
                    "Info": {
                        "AccountType": 0,
                        "BannedState": false,
                        "BannedUntil": 0,
                        "Bans": [],
                        "Experience": 0,
                        "GameVersion": "unheard_edition",
                        "IsStreamerModeAvailable": true,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 1024,
                        "isMigratedSkills": false,
                        "SelectedMemberCategory": 1024,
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
                        "lockedMoveCommands": false
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "f43db2ea74b910ff2c783995",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "f43db2ea74b910ff2c783995",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "d67ec3c776737f4a7ce217e2",
                                "_tpl": "5bffdc370db834001d23eca8",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "3c3ce981411d732e91c1c064",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "30f6747fdfa530974e711da0",
                                "_tpl": "603648ff5a45383c122086ac",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "edb578f8dc1cfa7d1370a696",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "30f6747fdfa530974e711da0",
                                "slotId": "1"
                            },
                            {
                                "_id": "f79aa25d1d37264c250dc369",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "edb578f8dc1cfa7d1370a696",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "87774301059ad2f0aca5280c",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "30f6747fdfa530974e711da0",
                                "slotId": "2"
                            },
                            {
                                "_id": "6f119eef393c0b56cd14690f",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "87774301059ad2f0aca5280c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "2dce9f7980f8fa862db21f49",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "30f6747fdfa530974e711da0",
                                "slotId": "3"
                            },
                            {
                                "_id": "5689b2c90ddafc419016dd02",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "2dce9f7980f8fa862db21f49",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "446dc2e49de47ab6399a4ae4",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "30f6747fdfa530974e711da0",
                                "slotId": "4"
                            },
                            {
                                "_id": "6251ecedd2a6fa5f8c5c97df",
                                "_tpl": "665ee77ccf2d642e98220bca",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "1a544217e8f577092dc4e6fc",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "22c4a2167994b5d28ad6d02e",
                                "_tpl": "64b7af434b75259c590fa893",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 0
                                },
                                "parentId": "1a544217e8f577092dc4e6fc",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "2c8b27869ec7f32de6ce20c1",
                                "_tpl": "59e0d99486f7744a32234762",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 1
                                },
                                "parentId": "1a544217e8f577092dc4e6fc",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5696a965936aabe4b8539c97",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "1a544217e8f577092dc4e6fc",
                                "slotId": "main"
                            },
                            {
                                "_id": "82282375dff217d5860ac3cb",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "1a544217e8f577092dc4e6fc",
                                "slotId": "main"
                            },
                            {
                                "_id": "9576e5d2ca9386897ebea1a1",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "495a83fb6a565863fd293ab3",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "9576e5d2ca9386897ebea1a1",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "bc9701bb4591846040a118e7",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "9576e5d2ca9386897ebea1a1",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "d23144227718490b846b463f",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "9576e5d2ca9386897ebea1a1",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "6c97c8f8d53803aa549cf118",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "9576e5d2ca9386897ebea1a1",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "b2a74f00d5cc727066deda53",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "9576e5d2ca9386897ebea1a1",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "6604e671de85cc8843127eb2",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "9576e5d2ca9386897ebea1a1",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "6acb3998f9b6b07cb156ecfb",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "6b4e70108aacb0bc418d7341",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "6acb3998f9b6b07cb156ecfb",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "15447de56a4a3eb03753479a",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "6acb3998f9b6b07cb156ecfb",
                                "slotId": "pocket2"
                            },
                            {
                                "_id": "342235d9c0961060b3beca08",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "6acb3998f9b6b07cb156ecfb",
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "34101cd23f9690193278bff3",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78b8",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "3fba5e859acd2c2860cea333",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8403f8f343ff6f05619929f4",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4a5954b131e53c9baffcd95e",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "8403f8f343ff6f05619929f4",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "7ea224e58150ad1290dd60a2",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "8403f8f343ff6f05619929f4",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "40d1636e293978ecfddb2d21",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "8403f8f343ff6f05619929f4",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "d8bbe85a0b0ed2038fba867a",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "8403f8f343ff6f05619929f4",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "6feb92a78822c4ec4b07b495",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "8403f8f343ff6f05619929f4",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "b3699da6024f2ad0f47f31e7",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "8403f8f343ff6f05619929f4",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "dcb47d8f7be3650a1f3a569f",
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
                                "_id": "c5c13f2aa7d9a5d7cf16f8f2",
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
                                "_id": "dd736465f7588b6ac1582546",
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
                                "_id": "f4047f757f376a9e8edd11f3",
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
                                "_id": "8f2501abd363b91e2e8d5ff4",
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
                                "_id": "1d2869697eb65aea98b8a85e",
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
                                "_id": "46450d8547769da882cedae5",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1931a97efb463465e18d1de2",
                                "_tpl": "5d40407c86f774318526545a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "13f8f2ca9d26e341cbfc11e3",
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
                                "_id": "fd24f01cc412738cb58b33f6",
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
                                "_id": "6bb3459504d7c7f77134f8b8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "fd24f01cc412738cb58b33f6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "82f727544483d934db002f7d",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 3
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "07057dc0fa66e863a1238539",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "82f727544483d934db002f7d",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "8f3c5c6ddba12be3524b73a0",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "82f727544483d934db002f7d",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "83871658626569cce1ab2cc9",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "82f727544483d934db002f7d",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "6437cdbd19114999ce4f9c91",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "82f727544483d934db002f7d",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "a64d07430f069f50420ba5f7",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "82f727544483d934db002f7d",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "b1486a263560fdd3b369dc5d",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "82f727544483d934db002f7d",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "9e54efb4b9b779d557f9afa0",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7271299aff4596ad7da0ef27",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "10a580da4baddce6b59a9ad4",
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
                                "_id": "d98d9a3f87687bfc50aa0495",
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
                                "_id": "d05d85260f0684fb73a1830e",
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
                                "_id": "f261c2813b4f311ac65fa60a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d05d85260f0684fb73a1830e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "a4b40a136fe95868dd710f7f",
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
                                "_id": "ca8291fe0408553af7d24889",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a4b40a136fe95868dd710f7f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "1d05b13aa530ed4fa60be3f2",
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
                                "_id": "588fcf734239a436ba5b658c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1d05b13aa530ed4fa60be3f2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "426b4de73f71a23863dd90c7",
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
                                "_id": "75d8a1dbbb3a093626100a8d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "426b4de73f71a23863dd90c7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "13949e37e101a7c28d3afd2c",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "1893c20f15ea5408ffd735b8",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "1a69bfee4895359643c26640",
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
                                "_id": "e4c663a726fbc08366b19bae",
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
                                "_id": "e9ccc87d4b8c2927f7cf009e",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "5f3e4c01a277f4a4d7b79a2f",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "9c19b3c4123346654b0b29f3",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "ea0ef6e58b86fb2f3b90e099",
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
                                "_id": "c7cc85d23ee16b2493420c3f",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "ea0ef6e58b86fb2f3b90e099",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "3d9fa58ae25821c696f5374c",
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
                                "_id": "bd614221a6a0a82b9bae8628",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "3d9fa58ae25821c696f5374c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "935a03ad4ae24c1898669d2e",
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
                                "_id": "ae22423cffd1f7e84129af2a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "935a03ad4ae24c1898669d2e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "04c6ce617cf57f1019faaaef",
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
                                "_id": "c1257e7d515931d528f8f0b6",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "04c6ce617cf57f1019faaaef",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "deee6fdbee33e8ad9233fec8",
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
                                "_id": "30dd32dce7bdb845f9042553",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "deee6fdbee33e8ad9233fec8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "2bce58a06e8b3316978efe6e",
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
                                "_id": "778fdfc29935b27126b1ee8f",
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
                                "_id": "60cc3f21fbf9d00f224e63e4",
                                "_tpl": "59e0d99486f7744a32234762",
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
                                "_id": "4a7ee6344212e6deae0a0ada",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 8,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6093dadec4d816b3b2a08b17",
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
                                "_id": "829a31f70941ea2d68dc61f9",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 8,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4cd3e3e7d1e184a38b9e5609",
                                "_tpl": "5751a89d24597722aa0e8db0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "756d09c0d2363105a3689d10",
                                "_tpl": "64b7af434b75259c590fa893",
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
                                "_id": "6daba7afef4bd788eef80544",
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
                                "_id": "0477b6fb6cf9a09994226f54",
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
                                "_id": "fc59ec3f7b3c57d7d98f08b4",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "e1fb54892b4073132492e57f",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "fc59ec3f7b3c57d7d98f08b4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "db16bef778e9363eeb3ec615",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "c424d1e9560691114b98649f",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "db16bef778e9363eeb3ec615",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "6a6ad11aec943cc0977a5120",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "4dae9e979a5a0835539dbd76",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "6a6ad11aec943cc0977a5120",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "64087ebc1dc36bbd300dd1ae",
                                "_tpl": "59e0d99486f7744a32234762",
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
                                "_id": "eca5778498d9040d20041a1b",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "a1e124ff7504ab245768a47d",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "eca5778498d9040d20041a1b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "834139fbb6d7797b5c113962",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a8d51c345c6793e8e64b0fd4",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "37ded339f7a735d0d6d3aebf",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c494681244749d631389ff2b",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c0768d0ebe93e63bfeeb0e04",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1e77bcab77bc8b5e8c12c813",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e730f992e9aee390306bfc52",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fe9f912c8c5cf4ac48c14a94",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "16a3c554e0ec893d69851f69",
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
                                "_id": "de864691b9b979d4f3a26706",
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
                                "_id": "a1723b2fb4e931e58034860c",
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
                                "_id": "eef396ead3c282193ba2562d",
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
                                "_id": "4be0f86263d092ef06e4c7c2",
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
                                "_id": "5470a8b507ec1f47084f365f",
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
                                "_id": "f74440b9ed968c844350d8ca",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b70b063e29f1df73297d9ce7",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "999e6e507f2633c2e2414d93",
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
                                "_id": "053cb436aa4f99c48ab0661b",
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
                                "_id": "7734e4e0cc1110f432a5216c",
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
                                "_id": "c724feab288f7eba2f691ba6",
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
                                "_id": "d0efa903babb921921416565",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "c724feab288f7eba2f691ba6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "6fd544708b01c9e6b94f64dd",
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
                                "_id": "1f7b60240f6b124bda72a7b6",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6fd544708b01c9e6b94f64dd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "a6051baf66b5f72dba5f36f3",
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
                                "_id": "cc49e3ccf4be8006293c63a2",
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
                                "_id": "45fdc8eeabdcc07a9bbb4189",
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
                                "_id": "3f21702965174ad3cbf68bef",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 28
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8e74f38f7dd9e1e62f98fbbe",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f1bf0bdfe4ed2cd90b8e4a69",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8435047375dbfa74c485939b",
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
                                "_id": "e62d38ae370c5bd705dfeca9",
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
                                "_id": "253e0c918c146264495fe9fb",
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
                                "_id": "935afd5465ac3f56fd440f1a",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "460634f58f067a97324331e4",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "02a8b4d5121eb9776b3eca62",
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
                                "_id": "7bec3ad7e475d155eb926d6c",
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
                                "_id": "d1791f2f104bac7c72814bfd",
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
                                "_id": "b81492fcf5170cf0027868ac",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "008ef9dbea74bbb91a3d862b",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "d03e9604c1df69c9b0efdf1e",
                                "_tpl": "5f5f41476bdad616ad46d631",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 19
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6adf61365df0032009db5d2f",
                                "_tpl": "65731b46cea9255e2102360a",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "50e77ccddecc7bb9afd9da7d",
                                "_tpl": "65731b4fcea9255e2102360e",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "bf4c1444841d50c3366752e6",
                                "_tpl": "65731b576e709cddd001ec3f",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "721c9c38e2b562a0706846ee",
                                "_tpl": "65731b60ff6dc44a7d068c4a",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "fd76acc383381af3150065dd",
                                "_tpl": "65731b666e709cddd001ec43",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Collar",
                                "upd": {}
                            },
                            {
                                "_id": "fba3350c47da547f059e46c6",
                                "_tpl": "65731b716e709cddd001ec47",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Groin",
                                "upd": {}
                            },
                            {
                                "_id": "28e9159bc84891df8ef55cf7",
                                "_tpl": "65731b6b6042b0f210020ef6",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Groin_back",
                                "upd": {}
                            },
                            {
                                "_id": "fdacae5994db99b24b0b406e",
                                "_tpl": "656f664200d62bcd2e024077",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "758628044b23032ae220b900",
                                "_tpl": "654a4f8bc721968a4404ef18",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Left_side_plate",
                                "upd": {}
                            },
                            {
                                "_id": "b38409bc0849ecb2c6962349",
                                "_tpl": "654a4f8bc721968a4404ef18",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Right_side_plate",
                                "upd": {}
                            },
                            {
                                "_id": "9751caa8679e5393991c3d1d",
                                "_tpl": "657b2797c3dbcb01d60c35ea",
                                "parentId": "d03e9604c1df69c9b0efdf1e",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "11fe487085f72634b4d7a4ac",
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
                                "_id": "3af6161c70ea51b39863aee3",
                                "_tpl": "5d1b36a186f7742523398433",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f8f475f12cd7e878114884c7",
                                "_tpl": "5d1b371186f774253763a656",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "86ff326a1888c177c1e1e668",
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
                                "_id": "c8bc785c08f03baaf18f3051",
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
                                "_id": "48136aece5fc63ef4ed3f786",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5a61634d7c9c504fcb72cf65",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "11a7b6b5c92e2d888eade2cf",
                                "_tpl": "5b432d215acfc4771e1c6624",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c5d873407928e5e04a96cd19",
                                "_tpl": "657bb92fa1c61ee0c303631f",
                                "parentId": "11a7b6b5c92e2d888eade2cf",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "00cac0ecf724c113a57ca7f5",
                                "_tpl": "657bb99db30eca976305117f",
                                "parentId": "11a7b6b5c92e2d888eade2cf",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "79ca0e97409aafd65bc5a76e",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a3d7f45e6161417b1dcde58f",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5988d4a65205bd0688513a02",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "e87b95895eea4026a85a24e4",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "72b2dd3efaf5d3e37245664d",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "50009f4149556d821f0162f2",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "496e50eca990cb39a016369a",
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
                                "_id": "cc605c4a6376cb630d3eef41",
                                "_tpl": "57cd379a24597778e7682ecf",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 4,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f895cd3906743e53441b4b30",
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
                                "_id": "b270149d6736125c8819aa9f",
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
                                "_id": "3f1714ceb77055433193c691",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4aa1526f988dc31929d7950c",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6bdb2bbfe5bf2d66fa302539",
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
                                "_id": "e111283cc41012b446878716",
                                "_tpl": "64afdcb83efdfea28601d041",
                                "parentId": "6bdb2bbfe5bf2d66fa302539",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "912266528f3be72c62bce372",
                                "_tpl": "64afdcb83efdfea28601d041",
                                "parentId": "6bdb2bbfe5bf2d66fa302539",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "d3754ba496183b69aa2736e7",
                                "_tpl": "5ab8dced86f774646209ec87",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6e7fd4b6e546e27d60a9b615",
                                "_tpl": "6570f6e774d84423df065f21",
                                "parentId": "d3754ba496183b69aa2736e7",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "e21dc7ee8c4b41eaeb56bf24",
                                "_tpl": "6570f71dd67d0309980a7af8",
                                "parentId": "d3754ba496183b69aa2736e7",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "fa0d1c46e2f48c7a3d934fc0",
                                "_tpl": "6570f74774d84423df065f25",
                                "parentId": "d3754ba496183b69aa2736e7",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "0029a2c6816ed93e5a3796f3",
                                "_tpl": "6570f79c4c65ab77a6015121",
                                "parentId": "d3754ba496183b69aa2736e7",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "f78bed8b2181c094a2c9f781",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "d3754ba496183b69aa2736e7",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "172458d869a350cf323dca25",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "d3754ba496183b69aa2736e7",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "2bff2c0a9dfc20a58a6df3ed",
                                "_tpl": "5a154d5cfcdbcb001a3b00da",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b64f47ab9cdd099573bfe852",
                                "_tpl": "657f8ec5f4c82973640b234c",
                                "parentId": "2bff2c0a9dfc20a58a6df3ed",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "a08455d1c5a563b6b6c5942f",
                                "_tpl": "657f8f10f4c82973640b2350",
                                "parentId": "2bff2c0a9dfc20a58a6df3ed",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "7246c2de8b2c67c66352ca57",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6bac7f80ff3c6a6691598f3d",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c0a0981ce8ddd42e441a7465",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "375dc17d0a2d4a0a6974b083",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 39
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5197d136abdd53344ede40e2",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4048415c76a25f9671a844d4",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "995bce81245c97848dfcdd12",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "4048415c76a25f9671a844d4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "88b5b3ba9fdb6bb6d667d609",
                                "_tpl": "64b7af434b75259c590fa893",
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
                                "_id": "07cba1cc6f264441472b0830",
                                "_tpl": "64b7af434b75259c590fa893",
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
                                "_id": "062e72cb15c295bfcb04ae08",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "c5df00c9ee027fea02b5dd82",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "062e72cb15c295bfcb04ae08",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "f7c363315f9eba5804229b64",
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
                                "_id": "f51ae812aa469aa839276fd3",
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
                                "_id": "9e6e48d02732856c65e523f5",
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
                                "_id": "888a2b2ec47eeacae4c24e24",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "585cf13d0ea9a95e82419002",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "888a2b2ec47eeacae4c24e24",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "753cb5ede8d06b105788b8ba",
                                "_tpl": "59d6272486f77466146386ff",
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
                                "_id": "2961f9a0b3d56be2ea080cbf",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "753cb5ede8d06b105788b8ba",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a5d48c27bb379c38052426bf",
                                "_tpl": "590c657e86f77412b013051d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d74ea0e4cc44c2834cc2f861",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b51a75d5a7e733bc4f580a7b",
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
                                "_id": "a4ffdd5b41e7d1f368666f93",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 27
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "90e11c2f8d9970e5ebe70687",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "13a0b080efaff55b01122592",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9092750e7e67e97b495f248f",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "be2f68db40379eff1f13824d",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 39
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b6068103500500135c542b15",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "86d6e57e69e33c3c2f48e1c8",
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
                                "_id": "8402493430d380f1535875c0",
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
                                "_id": "b6ac7c7d5766dbd14fc31032",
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
                                "_id": "9e1615527193f4a51d16b10d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "b6ac7c7d5766dbd14fc31032",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "9e71b38883bed0b50d606219",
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
                                "_id": "ebd7edf25f3b88339e2a491c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "9e71b38883bed0b50d606219",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "59804cd664f9c6ec0b148eb4",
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
                                "_id": "b50349dd6f78853cb132e3ad",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "59804cd664f9c6ec0b148eb4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "4486e327c298f2528c62367d",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "70a6b728995b2974f704958a",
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
                                "_id": "25a547008981186b0dde74a0",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "625e36dafdc5d2ed1b77e428",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "41af10a43ebafe991d9b29f8",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "ebd0f32274727314d47c891b",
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
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "bb8dbbcfc36fd76a6819f05c",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8390ae2cdc45849cd1fb39e9",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "05509d9aad379832dea0c60d",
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
                                "_id": "1ab16fa1e6c78498a7ac81ff",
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
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "4b887f686a8d3956762b785d",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "1ab16fa1e6c78498a7ac81ff",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "52f5622ab82a03431728a197",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "1ab16fa1e6c78498a7ac81ff",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2226bbe95a67d04879b26f17",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "1ab16fa1e6c78498a7ac81ff",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f4d66b6cc55a23b92626fde0",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "52f5622ab82a03431728a197",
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
                                "_id": "0fdd1ac82bcd4cc3df7bdeb1",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "52f5622ab82a03431728a197",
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
                                "_id": "09a23525477d9e5bf2bfa9e3",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2226bbe95a67d04879b26f17",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "4f6225fce5e43cfa8116e5bd",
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
                                    }
                                }
                            },
                            {
                                "_id": "bb782f4acb4e7bdf7309ae4d",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "e177708d41f1249c864a2165",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "08e1141740d41fb1d1136b26",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "e177708d41f1249c864a2165",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "3905ae90edc41d485ed7a35a",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "c556f4c2c101650b5cba01ff",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "3905ae90edc41d485ed7a35a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "c0c0f3dddc4e7783b8a472a5",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "2dc6c1975c21ee6bc8b04055",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "a2aa2d0d665a1c96b9f04073",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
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
                                "_id": "30b8b178fb1c03ccb5e8364a",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "4f6225fce5e43cfa8116e5bd",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "5c6f4305255949dfebab1531",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "30b8b178fb1c03ccb5e8364a",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "f227873a4a0dcf69cf8706ca",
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
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "3af2950081595f1165672e1f",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "f227873a4a0dcf69cf8706ca",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "c5126ebc8864aa59f45feb68",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "f227873a4a0dcf69cf8706ca",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b2123f6015182db14192442a",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "f227873a4a0dcf69cf8706ca",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "03ff768825648d82d2c535c6",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "c5126ebc8864aa59f45feb68",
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
                                "_id": "f6de852b9117972c9da1cb03",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "c5126ebc8864aa59f45feb68",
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
                                "_id": "1053b6a671eeac7adfd0407a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "b2123f6015182db14192442a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "8a8c47cf3503e619ee796f18",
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
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "2187fe964ca5af8d0094126b",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "8a8c47cf3503e619ee796f18",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2fed58793c0258c3c679a7e4",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "8a8c47cf3503e619ee796f18",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "774cb8af2953fd2776d30cfa",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "8a8c47cf3503e619ee796f18",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a3c1240395f15a57eb32cfb6",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "2fed58793c0258c3c679a7e4",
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
                                "_id": "c3b7d32328bbbcd82d6c443d",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "2fed58793c0258c3c679a7e4",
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
                                "_id": "1619000639299e73f512ad8e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "774cb8af2953fd2776d30cfa",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "6adaa196094c0d10413373b2",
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
                                    }
                                }
                            },
                            {
                                "_id": "78dcc4496065a57c63c8fc84",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "6adaa196094c0d10413373b2",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "f8197936f0ff415b84b0668b",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "6adaa196094c0d10413373b2",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "4d8373ed601e264bee3fb224",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "f8197936f0ff415b84b0668b",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "ce72589a16bca9d016f7b7d4",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "6adaa196094c0d10413373b2",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "3ca6f601159136a721a22fa0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "ce72589a16bca9d016f7b7d4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "958a161dbb9e4b1420dd5b0d",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "6adaa196094c0d10413373b2",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "5fdd6a71180360b5079a6635",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "6adaa196094c0d10413373b2",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "cbb012ab1c873108f8784296",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "6adaa196094c0d10413373b2",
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
                                "_id": "3ccc207dede6878c8c9a64b6",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "6adaa196094c0d10413373b2",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "2313275da526e3f3bd3c1d00",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "3ccc207dede6878c8c9a64b6",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "44d8927476c2a310d21d2945",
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
                                    }
                                }
                            },
                            {
                                "_id": "e77a21b03453ab87be2b3d2c",
                                "_tpl": "5e87071478f43e51ca2de5e1",
                                "parentId": "44d8927476c2a310d21d2945",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "d213670eb3d70b7a2a9e9393",
                                "_tpl": "5e8708d4ae379e67d22e0102",
                                "parentId": "e77a21b03453ab87be2b3d2c",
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
                                "_id": "5f07b493fe3e28f283f0d880",
                                "_tpl": "5eea21647547d6330471b3c9",
                                "parentId": "44d8927476c2a310d21d2945",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "a5a3d3da52860879678b755b",
                                "_tpl": "5e87080c81c4ed43e83cefda",
                                "parentId": "44d8927476c2a310d21d2945",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "c79cb793059aab23d4a4aa7a",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "a5a3d3da52860879678b755b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "1b4396a350d7164aaf87506c",
                                "_tpl": "5e87116b81c4ed43e83cefdd",
                                "parentId": "44d8927476c2a310d21d2945",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "552d37bf36bfeeac39558128",
                                "_tpl": "5eeb2ff5ea4f8b73c827350b",
                                "parentId": "44d8927476c2a310d21d2945",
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
                                "_id": "2e0e4db0f1a01d59d16d657e",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "44d8927476c2a310d21d2945",
                                "slotId": "patron_in_weapon"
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
                                "_id": "4e866e6608e34630e1fb21b8",
                                "_tpl": "619bdd8886e01e16f839a99c",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "03812558a1deecfe74e65ea1",
                                "_tpl": "5b2389515acfc4771e1be0c0",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 39,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "5a3ed33f22399cbe81c1fd41",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "03812558a1deecfe74e65ea1",
                                "slotId": "mod_scope_000",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "77cbb72273dfa2df45744bbf",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "022501353474103683832341",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2e3c767091bfd135fc6b9ea1",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "02250135331606013147ee0f",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a3a67346c4fee0dd742addc7",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "0225013539432944023c184a",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "5484bbf56de94fd0762955a7",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "a3a67346c4fee0dd742addc7",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "81fc55bff6d3c6b6aadff1ef",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "2e3c767091bfd135fc6b9ea1",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "183745d328cf5090eac5e189",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "77cbb72273dfa2df45744bbf",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5c8e1c77635e9109f96beae6",
                                "_tpl": "588892092459774ac91d4b11",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "071f5c543013b3dd96290805",
                                "_tpl": "5888988e24597752fe43a6fa",
                                "parentId": "5c8e1c77635e9109f96beae6",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "eddf1320881f1895a09680dc",
                                "_tpl": "5888956924597752983e182d",
                                "parentId": "5c8e1c77635e9109f96beae6",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "c3cdeddaf48a9106074206e8",
                                "_tpl": "57c55f172459772d27602381",
                                "parentId": "5c8e1c77635e9109f96beae6",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "de53a4cb10c1df0678fec811",
                                "_tpl": "58889d0c2459775bc215d981",
                                "parentId": "5c8e1c77635e9109f96beae6",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "18dca7875027838569d305e4",
                                "_tpl": "5888996c24597754281f9419",
                                "parentId": "eddf1320881f1895a09680dc",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a146ef107ac3d7dcf501d41f",
                                "_tpl": "5888976c24597754281f93f5",
                                "parentId": "eddf1320881f1895a09680dc",
                                "slotId": "mod_handguard",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "305daef2a1e9abaa8d2b686f",
                                "_tpl": "5888988e24597752fe43a6fa",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "41c88ec82ad34b89c195cae9",
                                "_tpl": "5888988e24597752fe43a6fa",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 18,
                                    "r": 0
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "46408d1731ae1ce8e9cb1f30",
                                "_tpl": "5888988e24597752fe43a6fa",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 18,
                                    "r": 0
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "a769494fd34b46160f318e73",
                                "_tpl": "5888988e24597752fe43a6fa",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 19,
                                    "r": 0
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b3c1004ef936d3861f2d34f3",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "071f5c543013b3dd96290805",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "1f2caf18361fc19fd9ba531c",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 22,
                                    "r": 0
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "516ca251ebd733c51e707077",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "46408d1731ae1ce8e9cb1f30",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "97faa0cd9e75f8476bae8621",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "41c88ec82ad34b89c195cae9",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "219f7a2488343a08ae73f33e",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "a769494fd34b46160f318e73",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "8c7fb8a681e120a227a56abd",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "305daef2a1e9abaa8d2b686f",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "6855349e84937dfe1ee92b55",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500
                                }
                            },
                            {
                                "_id": "5867bb8b241a95a3476d9ac0",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "48a25b805b801175c9d84b91",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b42314e5b4de60795f70aa26",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0d42b154d3fd5efc4a616174",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1aacd040fdce1f38133718dd",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2b768013985f97c9f8762e9a",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "58bc577b3fc8ce6a00ebe469",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "252ae7ef42e0eb57362940a1",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2697b66a36b5e7deb513c3df",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "eb32926d10b1e060b066d099",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f1e4aeaae3cbb0b4cf787687",
                                "_tpl": "5b6d9ce188a4501afc1b2b25",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1616f50bfd06097dba866799",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "faaec91f5c74e856429e6c4f",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "157adbbe045ee19b3a555bb7",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3f0a04251f09ca3eec0b6d0f",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4e9d5ea364c34c2afe14a544",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "ce72dbc80ac1684a934b80c1",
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
                                "_id": "ce72dbc80ac1684a934b80c1",
                                "_tpl": "5a33b2c9c4a282000c5a9511",
                                "parentId": "b94d57850672674d90025e1a",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "b94d57850672674d90025e1a",
                                "_tpl": "5a33a8ebc4a282000c5a950d",
                                "parentId": "c744572afb950fa6cc9e364f",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "c744572afb950fa6cc9e364f",
                                "_tpl": "587de4282459771bca0ec90b",
                                "parentId": "f7df964deadb79c895b797d2",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "a024a000d6b0630a2f52ad58",
                                "_tpl": "56d5a2bbd2720bb8418b456a",
                                "parentId": "f7df964deadb79c895b797d2",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "6b93d153343cf489a4585db0",
                                "_tpl": "56d5a77ed2720b90418b4568",
                                "parentId": "236f625efae881c65b428922",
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
                                "_id": "157474afb700bbd6a67351f9",
                                "_tpl": "56d5a661d2720bd8418b456b",
                                "parentId": "236f625efae881c65b428922",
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
                                "_id": "236f625efae881c65b428922",
                                "_tpl": "56d5a407d2720bb3418b456b",
                                "parentId": "f7df964deadb79c895b797d2",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "5580b37c1308f4af4aaf561f",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 15
                                },
                                "parentId": "ed4a843f7a26eef5e9573e4f",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "ed4a843f7a26eef5e9573e4f",
                                "_tpl": "56d59948d2720bb7418b4582",
                                "parentId": "f7df964deadb79c895b797d2",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "f7df964deadb79c895b797d2",
                                "_tpl": "56d59856d2720bd8418b456a",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "20a39fe05ada823d9633f7f4",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "b20472b920928533b4f789df",
                                "_tpl": "59ecc3dd86f7746dc827481c",
                                "parentId": "adb2e5f550b3fc37ea7c7c8f",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "adb2e5f550b3fc37ea7c7c8f",
                                "_tpl": "59ecc28286f7746d7a68aa8c",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "aadb48db6c4b84c8c9ea1d31",
                                "_tpl": "5648ac824bdc2ded0b8b457d",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "cbcd3d91b7b83af691b0cb1a",
                                "_tpl": "61962b617c6c7b169525f168",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "a64dc22fa02292f5eb9fc23e",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "a64dc22fa02292f5eb9fc23e",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "457d5505886bf639f968ce7e",
                                "_tpl": "5649ab884bdc2ded0b8b457f",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "713040a621370a79b4bff27d",
                                "_tpl": "584924ec24597768f12ae244",
                                "parentId": "9aa2e37364b3d351da554025",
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
                                "_id": "9aa2e37364b3d351da554025",
                                "_tpl": "57ffb0062459777a045af529",
                                "parentId": "ad7f419e6dc647da76e68b5f",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "ad7f419e6dc647da76e68b5f",
                                "_tpl": "57dc334d245977597164366f",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "c6b4ab66baad5ee122b4db3a",
                                "_tpl": "59fc48e086f77463b1118392",
                                "parentId": "01ab587c3f15165543bc95da",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "253b2a0a517b8b8767deb558",
                                "_tpl": "57fd23e32459772d0805bcf1",
                                "parentId": "01ab587c3f15165543bc95da",
                                "slotId": "mod_tactical_002",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "01ab587c3f15165543bc95da",
                                "_tpl": "5a957c3fa2750c00137fa5f7",
                                "parentId": "1a80839126e7a11cafcf6d2a",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "1a80839126e7a11cafcf6d2a",
                                "_tpl": "59d36a0086f7747e673f3946",
                                "parentId": "2908be1552b83e35aa0f8d08",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "2908be1552b83e35aa0f8d08",
                                "_tpl": "57dc2fa62459775949412633",
                                "upd": {
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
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
                                "_id": "ac66f43e1315fc8f68ab7e24",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "bbd7d967c4d92f2c54d73804",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "ac66f43e1315fc8f68ab7e24",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "a365f4414ad3dc5df01839d9",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "ac66f43e1315fc8f68ab7e24",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "926e7b34370afd91f7952527",
                                "_tpl": "5c0558060db834001b735271",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "BuyRestrictionMax": 1,
                                    "BuyRestrictionCurrent": 0,
                                    "Togglable": {
                                        "On": true
                                    }
                                },
                                "parentId": "ac66f43e1315fc8f68ab7e24",
                                "slotId": "mod_nvg"
                            },
                            {
                                "_id": "1fbc07130caba544666a39ca",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2ffea10e81531de7d08e586a",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "15d117dde30077154b7b07d7",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "76b7b4a62615327106931526",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3d817a2ecaa703e2ff0a53b6",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2328e09a42d701053819c304",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e66014f2711093a724db943f",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b660d2b1e740ce351f308b91",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9db59f221152470a7955339f",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "39cdd824bafb8255c099bb81",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7a4e16ad8c56a61544053455",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7a50e4ebf869b27738dec9b5",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "e615f503bb18fbb133255ced",
                                "slotId": "mod_scope_000",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "6c20c7d4c2dfa78f318a7260",
                                "_tpl": "5c1bc4812e22164bef5cfde7",
                                "parentId": "5c6f4305255949dfebab1531",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "e8b10110adf33c2883b11d76",
                                "_tpl": "5c1bc4812e22164bef5cfde7",
                                "parentId": "2313275da526e3f3bd3c1d00",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b469992214ca73a62fa1cc9c",
                                "_tpl": "6165ac306ef05c2ce828ef74",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "37e8f40023c2cc2f11b0613d",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "slotId": "mod_pistol_grip",
                                "parentId": "b469992214ca73a62fa1cc9c"
                            },
                            {
                                "_id": "a5ebafb9c127b3468ec6cf0f",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "slotId": "mod_magazine",
                                "parentId": "b469992214ca73a62fa1cc9c"
                            },
                            {
                                "_id": "9b7c0c2a82b9e4965daa35f2",
                                "_tpl": "6165adcdd3a39d50044c120f",
                                "slotId": "mod_reciever",
                                "parentId": "b469992214ca73a62fa1cc9c"
                            },
                            {
                                "_id": "28332e0b40323d1cd17c54bb",
                                "_tpl": "544a3a774bdc2d3a388b4567",
                                "slotId": "mod_scope",
                                "parentId": "9b7c0c2a82b9e4965daa35f2"
                            },
                            {
                                "_id": "7a36d81b501d2739f6fa8969",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "slotId": "mod_scope",
                                "parentId": "28332e0b40323d1cd17c54bb"
                            },
                            {
                                "_id": "662bc5d99fe6fc24c1c33fa0",
                                "_tpl": "6183b0711cb55961fa0fdcad",
                                "slotId": "mod_barrel",
                                "parentId": "9b7c0c2a82b9e4965daa35f2"
                            },
                            {
                                "_id": "b995a0750c68401fc39d2c43",
                                "_tpl": "6065c6e7132d4d12c81fd8e1",
                                "slotId": "mod_muzzle",
                                "parentId": "662bc5d99fe6fc24c1c33fa0"
                            },
                            {
                                "_id": "d03d610b11a0d7434ee8e487",
                                "_tpl": "61816fcad92c473c770215cc",
                                "slotId": "mod_sight_front",
                                "parentId": "662bc5d99fe6fc24c1c33fa0"
                            },
                            {
                                "_id": "01651936e39eb9ded86b1ec2",
                                "_tpl": "61817865d3a39d50044c13a4",
                                "slotId": "mod_sight_rear",
                                "parentId": "9b7c0c2a82b9e4965daa35f2"
                            },
                            {
                                "_id": "2e8609510cffe590d8fd2229",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "9b7c0c2a82b9e4965daa35f2"
                            },
                            {
                                "_id": "301fe2344452f01da892917e",
                                "_tpl": "5c1bc5612e221602b5429350",
                                "slotId": "mod_foregrip",
                                "parentId": "2e8609510cffe590d8fd2229"
                            },
                            {
                                "_id": "a28d64780a2891047b1014ef",
                                "_tpl": "61965d9058ef8c428c287e0d",
                                "slotId": "mod_mount",
                                "parentId": "2e8609510cffe590d8fd2229"
                            },
                            {
                                "_id": "9dbd81f38485973ab61a4d2c",
                                "_tpl": "61825d06d92c473c770215de",
                                "slotId": "mod_stock",
                                "parentId": "b469992214ca73a62fa1cc9c"
                            },
                            {
                                "_id": "46bf140863b6d43929e85636",
                                "_tpl": "61825d136ef05c2ce828f1cc",
                                "slotId": "mod_stock_001",
                                "parentId": "9dbd81f38485973ab61a4d2c"
                            },
                            {
                                "_id": "db97bb8360b97b5d7f598823",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "46bf140863b6d43929e85636"
                            },
                            {
                                "_id": "a7e2e996b30786ae498d56b7",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "slotId": "mod_stock_002",
                                "parentId": "9dbd81f38485973ab61a4d2c"
                            },
                            {
                                "_id": "fb8731417a965582a429dbc9",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "b469992214ca73a62fa1cc9c"
                            },
                            {
                                "_id": "1e998d8e3dfe548f765e00af",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "ed29a50caf93c104a555bec8",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "37f7dc1dda9914780c2caa34",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "116accec857a89ed331a34de",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "9a1219757e72a1bb91e72dd6",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 47,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "02250135331606013147ee0f",
                                "_tpl": "5a0ec13bfcdbcb00165aa685",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0225013533533001126b7552",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "slotId": "mod_gas_block",
                                "parentId": "02250135331606013147ee0f"
                            },
                            {
                                "_id": "02250135336961261170b59c",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "slotId": "mod_handguard",
                                "parentId": "0225013533533001126b7552"
                            },
                            {
                                "_id": "0225013533981898211c3577",
                                "_tpl": "5c1bc5af2e221602b412949b",
                                "slotId": "mod_foregrip",
                                "parentId": "02250135336961261170b59c"
                            },
                            {
                                "_id": "022501353398577300536889",
                                "_tpl": "5f633f68f5750b524b45f112",
                                "slotId": "mod_muzzle",
                                "parentId": "02250135331606013147ee0f"
                            },
                            {
                                "_id": "0225013533148891736e461f",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "slotId": "mod_pistol_grip",
                                "parentId": "02250135331606013147ee0f"
                            },
                            {
                                "_id": "0225013533210655304607db",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "slotId": "mod_reciever",
                                "parentId": "02250135331606013147ee0f"
                            },
                            {
                                "_id": "0225013533282887995588f7",
                                "_tpl": "5cf518cfd7f00c065b422214",
                                "slotId": "mod_stock",
                                "parentId": "02250135331606013147ee0f"
                            },
                            {
                                "_id": "0225013533391077743c8244",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "slotId": "mod_stock",
                                "parentId": "0225013533282887995588f7"
                            },
                            {
                                "_id": "02250135335965741727c81e",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "slotId": "mod_charge",
                                "parentId": "02250135331606013147ee0f"
                            },
                            {
                                "_id": "022501353474103683832341",
                                "_tpl": "5a0ec13bfcdbcb00165aa685",
                                "slotId": "FirstPrimaryWeapon",
                                "parentId": "f43db2ea74b910ff2c783995",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0225013534674453897db90d",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "slotId": "mod_gas_block",
                                "parentId": "022501353474103683832341"
                            },
                            {
                                "_id": "02250135343430310317a3c9",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "slotId": "mod_handguard",
                                "parentId": "0225013534674453897db90d"
                            },
                            {
                                "_id": "02250135342411443524d9c6",
                                "_tpl": "5c1bc5af2e221602b412949b",
                                "slotId": "mod_foregrip",
                                "parentId": "02250135343430310317a3c9"
                            },
                            {
                                "_id": "022501353427301742994769",
                                "_tpl": "5f633f68f5750b524b45f112",
                                "slotId": "mod_muzzle",
                                "parentId": "022501353474103683832341"
                            },
                            {
                                "_id": "022501353441695110016543",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "slotId": "mod_pistol_grip",
                                "parentId": "022501353474103683832341"
                            },
                            {
                                "_id": "02250135346802174407ebb5",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "slotId": "mod_reciever",
                                "parentId": "022501353474103683832341"
                            },
                            {
                                "_id": "022501353474445831177deb",
                                "_tpl": "5cf518cfd7f00c065b422214",
                                "slotId": "mod_stock",
                                "parentId": "022501353474103683832341"
                            },
                            {
                                "_id": "02250135344004871410a1d5",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "slotId": "mod_stock",
                                "parentId": "022501353474445831177deb"
                            },
                            {
                                "_id": "022501353424342567255169",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "slotId": "mod_charge",
                                "parentId": "022501353474103683832341"
                            },
                            {
                                "_id": "0225013539432944023c184a",
                                "_tpl": "5ac66d2e5acfc43b321d4b53",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 25,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "022501353930824332773730",
                                "_tpl": "59d64ec286f774171d1e0a42",
                                "slotId": "mod_gas_block",
                                "parentId": "0225013539432944023c184a"
                            },
                            {
                                "_id": "02250135391818204332b594",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "slotId": "mod_handguard",
                                "parentId": "022501353930824332773730"
                            },
                            {
                                "_id": "02250135397576866820cb6b",
                                "_tpl": "5c1bc5af2e221602b412949b",
                                "slotId": "mod_foregrip",
                                "parentId": "02250135391818204332b594"
                            },
                            {
                                "_id": "022501353941598054147b84",
                                "_tpl": "5cc9ad73d7f00c000e2579d4",
                                "slotId": "mod_muzzle",
                                "parentId": "0225013539432944023c184a"
                            },
                            {
                                "_id": "022501353988126562860ac0",
                                "_tpl": "6087e663132d4d12c81fd96b",
                                "slotId": "mod_pistol_grip",
                                "parentId": "0225013539432944023c184a"
                            },
                            {
                                "_id": "022501353952611556523c99",
                                "_tpl": "5d2c772c48f0355d95672c25",
                                "slotId": "mod_reciever",
                                "parentId": "0225013539432944023c184a"
                            },
                            {
                                "_id": "0225013539114748051d4c78",
                                "_tpl": "5beec8b20db834001961942a",
                                "slotId": "mod_stock",
                                "parentId": "0225013539432944023c184a"
                            },
                            {
                                "_id": "02250135391815594985a4fc",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "slotId": "mod_stock",
                                "parentId": "0225013539114748051d4c78"
                            },
                            {
                                "_id": "0225013539940033459952d4",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "slotId": "mod_charge",
                                "parentId": "0225013539432944023c184a"
                            },
                            {
                                "_id": "0a341f174af6d027490d95ee",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "x": 1,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500000,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9c93f649e43963b3af65dc5a",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "x": 0,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500000,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9775041fe2907932c2224384",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "location": {
                                    "x": 2,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1000,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "044a2fbfd9ecea0176128ecd",
                                "_tpl": "569668774bdc2da2298b4568",
                                "location": {
                                    "x": 3,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "23261774833c67971fe79657",
                                "_tpl": "65ca457b4aafb5d7fc0dcb5d",
                                "location": {
                                    "x": 4,
                                    "y": 54,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "88acb80d4e57c4e583299e29",
                                "_tpl": "59fb023c86f7746d0d4b423c",
                                "location": {
                                    "x": 5,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d8a3bc5cb4ed0b6fb4a7d7d0",
                                "_tpl": "5b7c710788a4506dec015957",
                                "location": {
                                    "x": 0,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bcf039f6df7b528833b16fd9",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "location": {
                                    "x": 4,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8ae14fe1bffb20add612a93d",
                                "_tpl": "660312cc4d6cdfa6f500c703",
                                "location": {
                                    "x": 6,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "37120548212584e85d45b8aa",
                                "_tpl": "65ddcc9cfa85b9f17d0dfb07",
                                "location": {
                                    "x": 6,
                                    "y": 57,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bf7885ead44af86d8faabc66",
                                "_tpl": "62e153bcdb1a5c41971c1b5b",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "c3342aefe58522f046978ead",
                                "_tpl": "62e153bcdb1a5c41971c1b5b",
                                "location": {
                                    "x": 1,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "dfa597699086a895a24878e9",
                                "_tpl": "62e153bcdb1a5c41971c1b5b",
                                "location": {
                                    "x": 2,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "d3b8730098ac2abbd4dc8cbe",
                                "_tpl": "5bed61680db834001d2c45ab",
                                "location": {
                                    "x": 4,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "a7dc31008fd65b8a3b128d35",
                                "_tpl": "5bed61680db834001d2c45ab",
                                "location": {
                                    "x": 2,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "8d1ff923cbb03b6d4c07cd0f",
                                "_tpl": "5bed61680db834001d2c45ab",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "27c33f7506f99fc66f7334a8",
                                "_tpl": "5c88f24b2e22160bc12c69a6",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "32a6839e7838eac2f29e8759",
                                "_tpl": "5c88f24b2e22160bc12c69a6",
                                "location": {
                                    "x": 4,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "501569708548bd46eb95f630",
                                "_tpl": "5c88f24b2e22160bc12c69a6",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "slotId": "main"
                            },
                            {
                                "_id": "d187ba8037221e6efc125b6d",
                                "_tpl": "628d0618d1ba6e4fa07ce5a4",
                                "location": {
                                    "x": 0,
                                    "y": 59,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a059a399fa2f2a0158a58d05",
                                "_tpl": "656f664200d62bcd2e024077",
                                "parentId": "d187ba8037221e6efc125b6d",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "ab084fbc06e32cf6e3733233",
                                "_tpl": "657b2797c3dbcb01d60c35ea",
                                "parentId": "d187ba8037221e6efc125b6d",
                                "slotId": "Back_plate"
                            },
                            {
                                "_id": "293473ca68ceeee708fe5827",
                                "_tpl": "657322988c1cc6dcd9098b2d",
                                "parentId": "d187ba8037221e6efc125b6d",
                                "slotId": "Soft_armor_front",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 48,
                                        "MaxDurability": 48
                                    }
                                }
                            },
                            {
                                "_id": "14df1d5983d3798187ad1503",
                                "_tpl": "657322a4cea9255e21023651",
                                "parentId": "d187ba8037221e6efc125b6d",
                                "slotId": "Soft_armor_back",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 48,
                                        "MaxDurability": 48
                                    }
                                }
                            },
                            {
                                "_id": "ec858646ac25b2f970e2d905",
                                "_tpl": "657322acd9d89ff7ac0d961b",
                                "parentId": "d187ba8037221e6efc125b6d",
                                "slotId": "Soft_armor_left",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 18,
                                        "MaxDurability": 18
                                    }
                                }
                            },
                            {
                                "_id": "d972702edc7e759bc2df967a",
                                "_tpl": "657322b7d9d89ff7ac0d961f",
                                "parentId": "d187ba8037221e6efc125b6d",
                                "slotId": "soft_armor_right",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 18,
                                        "MaxDurability": 18
                                    }
                                }
                            },
                            {
                                "_id": "04f5b4c383f79a3674d8e60d",
                                "_tpl": "64a536392d2c4e6e970f4121",
                                "location": {
                                    "x": 4,
                                    "y": 59,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "46ab3e51cf8f070e38f7c52c",
                                "_tpl": "656fac30c6baea13cd07e10c",
                                "parentId": "04f5b4c383f79a3674d8e60d",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "aba945a1aed6df67f34d05e3",
                                "_tpl": "656fac30c6baea13cd07e10c",
                                "parentId": "04f5b4c383f79a3674d8e60d",
                                "slotId": "Back_plate"
                            },
                            {
                                "_id": "042501d7e3e13dd8080dc37d",
                                "_tpl": "6570653e89fd4926380b733e",
                                "parentId": "04f5b4c383f79a3674d8e60d",
                                "slotId": "Soft_armor_front",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 26,
                                        "MaxDurability": 26
                                    }
                                }
                            },
                            {
                                "_id": "592a20c588c8df76d4804417",
                                "_tpl": "6570658a89fd4926380b7346",
                                "parentId": "04f5b4c383f79a3674d8e60d",
                                "slotId": "Soft_armor_back",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 26,
                                        "MaxDurability": 26
                                    }
                                }
                            },
                            {
                                "_id": "7826a45cd3feae4687a6b635",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "bcf039f6df7b528833b16fd9",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6ea8d3caf1bd8f661a25d650",
                                "_tpl": "56dff061d2720bb5668b4567",
                                "parentId": "bcf039f6df7b528833b16fd9",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "bd5b746107182fd518954cf0",
                                "_tpl": "59e77a2386f7742ee578960a",
                                "parentId": "bcf039f6df7b528833b16fd9",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 40,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "627d2c0aa1b8d1125c28e1b7",
                                "_tpl": "5a26ac0ec4a28200741e1e18",
                                "parentId": "bcf039f6df7b528833b16fd9",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 50,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "534a4fbb78f1ce02173fc8a2",
                                "_tpl": "5a26ac0ec4a28200741e1e18",
                                "parentId": "bcf039f6df7b528833b16fd9",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 40,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5ba8cd90c0bf264f0da2bf1a",
                                "_tpl": "59e77a2386f7742ee578960a",
                                "parentId": "bcf039f6df7b528833b16fd9",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 20,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ddfceb7317492136bd5f7c94",
                                "_tpl": "5ac66d9b5acfc4001633997a",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "9e4abbb8e2829e40a7216cfc",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "slotId": "mod_gas_block",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "addb968091439041b93bb7b9",
                                "_tpl": "5efaf417aeb21837e749c7f2",
                                "slotId": "mod_handguard",
                                "parentId": "9e4abbb8e2829e40a7216cfc"
                            },
                            {
                                "_id": "e6d9ddacb47ee7d00942d938",
                                "_tpl": "5cf4fb76d7f00c065703d3ac",
                                "slotId": "mod_foregrip",
                                "parentId": "addb968091439041b93bb7b9"
                            },
                            {
                                "_id": "b6edf3be0f48b1a230764cc9",
                                "_tpl": "5649a2464bdc2d91118b45a8",
                                "slotId": "mod_scope",
                                "parentId": "addb968091439041b93bb7b9"
                            },
                            {
                                "_id": "81f331f6f4b999fd75f6a527",
                                "_tpl": "58d2664f86f7747fec5834f6",
                                "slotId": "mod_scope",
                                "parentId": "b6edf3be0f48b1a230764cc9"
                            },
                            {
                                "_id": "e1f3b718dfa5502fd676b762",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "slotId": "mod_scope",
                                "parentId": "81f331f6f4b999fd75f6a527"
                            },
                            {
                                "_id": "8ac263e9ad918af9d6e96a7e",
                                "_tpl": "5c5952732e2216398b5abda2",
                                "slotId": "mod_tactical_001",
                                "parentId": "addb968091439041b93bb7b9"
                            },
                            {
                                "_id": "c298869da27a1696ab577370",
                                "_tpl": "560d657b4bdc2da74d8b4572",
                                "slotId": "mod_tactical_002",
                                "parentId": "addb968091439041b93bb7b9"
                            },
                            {
                                "_id": "785ba62b454f32b68d8b28b9",
                                "_tpl": "593d493f86f7745e6b2ceb22",
                                "slotId": "mod_muzzle",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "bc3911ec19ccad9cc9d6a5d8",
                                "_tpl": "651580dc71a4f10aec4b6056",
                                "slotId": "mod_pistol_grip",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "3a0780bb202314960703c49b",
                                "_tpl": "5d2c76ed48f03532f2136169",
                                "slotId": "mod_reciever",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "256ffb057096f92bcca46c31",
                                "_tpl": "5c0517910db83400232ffee5",
                                "slotId": "mod_scope",
                                "parentId": "3a0780bb202314960703c49b"
                            },
                            {
                                "_id": "b1b3a6e0fb137b134436d8f0",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "slotId": "mod_stock",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "3be02d50697881387d116e01",
                                "_tpl": "5a9eb32da2750c00171b3f9c",
                                "slotId": "mod_stock",
                                "parentId": "b1b3a6e0fb137b134436d8f0"
                            },
                            {
                                "_id": "3660ee87e851848c18e91ae9",
                                "_tpl": "5bed61680db834001d2c45ab",
                                "slotId": "mod_magazine",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "a9d923a794588e111dcbc6aa",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "slotId": "mod_charge",
                                "parentId": "ddfceb7317492136bd5f7c94"
                            },
                            {
                                "_id": "ca044ad35db596805b4ed4eb",
                                "_tpl": "62e14904c2699c0ec93adc47",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 2,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "ba9dddedf1bcdea39918a57e",
                                "_tpl": "62e153bcdb1a5c41971c1b5b",
                                "slotId": "mod_magazine",
                                "parentId": "ca044ad35db596805b4ed4eb"
                            },
                            {
                                "_id": "3b51198e7a96883264127d52",
                                "_tpl": "62e2a7138e1ac9380579c122",
                                "slotId": "mod_muzzle",
                                "parentId": "ca044ad35db596805b4ed4eb"
                            },
                            {
                                "_id": "667c9cd9d972f4f12b68b6b8",
                                "_tpl": "62e292e7b6c0ee2f230cee00",
                                "slotId": "mod_stock",
                                "parentId": "ca044ad35db596805b4ed4eb"
                            },
                            {
                                "_id": "0ec98c229d045b292277bbd0",
                                "_tpl": "62e27a7865f0b1592a49e17b",
                                "slotId": "mod_reciever",
                                "parentId": "ca044ad35db596805b4ed4eb"
                            },
                            {
                                "_id": "6cf5727ac8e5ffa561fa62ed",
                                "_tpl": "62e281349ecd3f493f6df954",
                                "slotId": "mod_mount",
                                "parentId": "0ec98c229d045b292277bbd0"
                            },
                            {
                                "_id": "3a9903a51a08d83d28b428b2",
                                "_tpl": "57ae0171245977343c27bfcf",
                                "slotId": "mod_scope",
                                "parentId": "6cf5727ac8e5ffa561fa62ed"
                            },
                            {
                                "_id": "fb4345d07d64b931bd715bc5",
                                "_tpl": "637ba19df7ca6372bf2613d7",
                                "slotId": "mod_handguard",
                                "parentId": "ca044ad35db596805b4ed4eb"
                            },
                            {
                                "_id": "0fe45a2fe51b1c79d41517d5",
                                "_tpl": "637ba29bf7ca6372bf2613db",
                                "slotId": "mod_pistolgrip",
                                "parentId": "ca044ad35db596805b4ed4eb"
                            },
                            {
                                "_id": "6aefac005c19a64e7786d751",
                                "_tpl": "5c46fbd72e2216398b5a8c9c",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "88acb80d4e57c4e583299e29",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "f3d19b6f6508683db35d822d",
                                "_tpl": "6516b129609aaf354b34b3a8",
                                "slotId": "mod_pistol_grip",
                                "parentId": "6aefac005c19a64e7786d751"
                            },
                            {
                                "_id": "3620172ea6437725a4ce4497",
                                "_tpl": "6087e663132d4d12c81fd96b",
                                "slotId": "mod_pistolgrip",
                                "parentId": "f3d19b6f6508683db35d822d"
                            },
                            {
                                "_id": "53d779c0a4bb765a1ffb0415",
                                "_tpl": "5c88f24b2e22160bc12c69a6",
                                "slotId": "mod_magazine",
                                "parentId": "6aefac005c19a64e7786d751"
                            },
                            {
                                "_id": "3f6ee5a8ea19813ccb83bd1d",
                                "_tpl": "5c471b5d2e221602b21d4e14",
                                "slotId": "mod_stock",
                                "parentId": "6aefac005c19a64e7786d751"
                            },
                            {
                                "_id": "316eb47cd3ff3e202ee64ff6",
                                "_tpl": "5c471cb32e221602b177afaa",
                                "slotId": "mod_barrel",
                                "parentId": "6aefac005c19a64e7786d751"
                            },
                            {
                                "_id": "8682a20ac32d0c2d9b44390e",
                                "_tpl": "5c471bfc2e221602b21d4e17",
                                "slotId": "mod_muzzle",
                                "parentId": "316eb47cd3ff3e202ee64ff6"
                            },
                            {
                                "_id": "822e1037c11a4acdfc0cc456",
                                "_tpl": "5c471ba12e221602b3137d76",
                                "slotId": "mod_sight_front",
                                "parentId": "8682a20ac32d0c2d9b44390e"
                            },
                            {
                                "_id": "20b37dda077f38dfa203ca1a",
                                "_tpl": "5e01e9e273d8eb11426f5bc3",
                                "slotId": "mod_muzzle",
                                "parentId": "8682a20ac32d0c2d9b44390e"
                            },
                            {
                                "_id": "c0fafbf386f2a3eee304aa2e",
                                "_tpl": "5e01ea19e9dc277128008c0b",
                                "slotId": "mod_muzzle",
                                "parentId": "20b37dda077f38dfa203ca1a"
                            },
                            {
                                "_id": "d7eb74a0dceef2b3034755fb",
                                "_tpl": "5c471c842e221615214259b5",
                                "slotId": "mod_gas_block",
                                "parentId": "316eb47cd3ff3e202ee64ff6"
                            },
                            {
                                "_id": "3fc64347ff52a76caec0fdd6",
                                "_tpl": "5d0a29ead7ad1a0026013f27",
                                "slotId": "mod_mount_000",
                                "parentId": "6aefac005c19a64e7786d751"
                            },
                            {
                                "_id": "da1a23a7105d181545e68bf3",
                                "_tpl": "5d0a3e8cd7ad1a6f6a3d35bd",
                                "slotId": "mod_scope",
                                "parentId": "3fc64347ff52a76caec0fdd6"
                            },
                            {
                                "_id": "df2476cebe339d032cc4310d",
                                "_tpl": "5c471c2d2e22164bef5d077f",
                                "slotId": "mod_mount_001",
                                "parentId": "6aefac005c19a64e7786d751"
                            },
                            {
                                "_id": "bab4824940a0a97f705b052b",
                                "_tpl": "5c471c6c2e221602b66cd9ae",
                                "slotId": "mod_handguard",
                                "parentId": "df2476cebe339d032cc4310d"
                            },
                            {
                                "_id": "f5024d427787e168bf0282ba",
                                "_tpl": "5c471b7e2e2216152006e46c",
                                "slotId": "mod_sight_rear",
                                "parentId": "df2476cebe339d032cc4310d"
                            },
                            {
                                "_id": "653ef3ac3d6251cea17e5ba6",
                                "_tpl": "5c471bd12e221602b4129c3a",
                                "slotId": "mod_reciever",
                                "parentId": "6aefac005c19a64e7786d751"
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
                                "Progress": 2800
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
                                "Progress": 2800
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
                                "Progress": 2800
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
                                "Progress": 300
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
                                "Progress": 300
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
                        "Mastering": [
                            {
                                "Id": "AK74",
                                "Progress": 2000
                            },
                            {
                                "Id": "M4",
                                "Progress": 1000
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
                    "666841a02537107dc508b704",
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
                        "579dc571d53a0658a154fbec": 6,
                        "58330581ace78e27b8b10cee": 1,
                        "5935c25fb3acc3127c3d8cd9": 1,
                        "5a7c2eca46aef81a7ca2145d": 1,
                        "5ac3b934156ae10c4430e83c": 1,
                        "5c0647fdd443bc2504c2d371": 1,
                        "638f541a29ffd1183d187f57": 1
                    },
                    "initialStanding": {
                        "default": 0.2,
                        "579dc571d53a0658a154fbec": 0.5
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
                        },
                        {
                            "id": "64f5b9e5fa34f11b380756c2",
                            "templateId": "5811ce572459770cba1a34ea",
                            "type": "StashSize"
                        },
                        {
                            "id": "64f5b9e5fa34f11b380756c4",
                            "templateId": "5811ce662459770f6f490f32",
                            "type": "StashSize"
                        },
                        {
                            "id": "64f5b9e5fa34f11b380756c6",
                            "templateId": "5811ce772459770e9e5f9532",
                            "type": "StashSize"
                        },
                        {
                            "id": "57087a3a6da6831c8495275e",
                            "value": 28,
                            "type": "StashRows",
                            "passive": true,
                            "visible": true,
                            "production": false
                        }       
                    ],
                    "Customization": {
                        "Body": "5cde95d97d6c8b647a3769b0",
                        "Feet": "5cde95ef7d6c8b04713c4f2d",
                        "Hands": "5cde95fa7d6c8b04737c2d13",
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
                        "5f4f9eb969cdc30ff33f09db": false,
                        "61faa91878830f069b6b7967": false,
                        "627a4e6b255f7527fb05a0f6": false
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
                        "UpdateTime": 1608815684
                    },
                    "Hideout": {
                        "Areas": [
                            {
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
                                "level": 1,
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
                                "level": 1,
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
                                "level": 1,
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
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 24
                            },
                            {
                                "active": true,
                                "completeTime": 0,
                                "constructing": false,
                                "lastRecipe": "",
                                "level": 0,
                                "passiveBonusesEnabled": true,
                                "slots": [],
                                "type": 25
                            }
                        ],
                        "Improvement": {},
                        "Production": {},
                        "Seed": 222222222
                    },
                    "Info": {
                        "AccountType": 0,
                        "BannedState": false,
                        "BannedUntil": 0,
                        "Bans": [],
                        "Experience": 0,
                        "GameVersion": "unheard_edition",
                        "IsStreamerModeAvailable": true,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 1024,
                        "isMigratedSkills": false,
                        "SelectedMemberCategory": 1024,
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
                        "lockedMoveCommands": false
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "267d82b07b4279fd0e6cd99e",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "267d82b07b4279fd0e6cd99e",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "475fb398fd1e769f92b0d1bb",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "parentId": "0225014805222519441a6017",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "4582c52c2f398b2c99e6027f",
                                "_tpl": "54491bb74bdc2d09088b4567",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "466028438ada0e703a03cbf2",
                                "_tpl": "572b7fa524597762b747ce82",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "FaceCover"
                            },
                            {
                                "_id": "6f8ba0d95886aa95983c9248",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "72fd49ebee8e997b7a2be6fd",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "9b245e97bbadbe5f0b274ff7",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "72fd49ebee8e997b7a2be6fd",
                                "slotId": "1"
                            },
                            {
                                "_id": "69f0ece8ea9ff6d1132fe2dc",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "9b245e97bbadbe5f0b274ff7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "ccd8b038926c5a93b6845a7b",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "72fd49ebee8e997b7a2be6fd",
                                "slotId": "2"
                            },
                            {
                                "_id": "2c5212a9c18470df1f607ffd",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "ccd8b038926c5a93b6845a7b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "20f4159c8f2c231feb5797f5",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "72fd49ebee8e997b7a2be6fd",
                                "slotId": "3"
                            },
                            {
                                "_id": "264a2b738c6dc3600bf08da2",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "20f4159c8f2c231feb5797f5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "26baa4ec2f613604eb5adea1",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "72fd49ebee8e997b7a2be6fd",
                                "slotId": "4"
                            },
                            {
                                "_id": "facf649b5efd750e6de368e1",
                                "_tpl": "665ee77ccf2d642e98220bca",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "70c13a1894e127953f273404",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "01bfb2493732423b36ef235b",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "70c13a1894e127953f273404",
                                "slotId": "main"
                            },
                            {
                                "_id": "baff3ae67fedd79670f481a5",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "70c13a1894e127953f273404",
                                "slotId": "main"
                            },
                            {
                                "_id": "319a8f2f5cd4b03cd6f88c4a",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "190ccb84fcb9369024ff3eeb",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "319a8f2f5cd4b03cd6f88c4a",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "5344507f8e6c8a091448428d",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "319a8f2f5cd4b03cd6f88c4a",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "407da622f4f8c35add5b90ac",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "319a8f2f5cd4b03cd6f88c4a",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "a5fca2854cf6069df0373c8a",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "319a8f2f5cd4b03cd6f88c4a",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "52d7bad00309160b6963643a",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "57b7ae70b38e1c76f5f0672b",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "52d7bad00309160b6963643a",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "822730c2843bdd58f431b4e7",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "52d7bad00309160b6963643a",
                                "slotId": "pocket2"
                            },
                            {
                                "_id": "668c142fc5e0863c3e4aac9f",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "52d7bad00309160b6963643a",
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "bbaf679ec0bbc9126a3b36fe",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78b8",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "8591c7a35eae07fee3cc3810",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b787e120812e977c37ca8e7f",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 9
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5c800335195a1403cf8cdcc8",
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
                                "_id": "09d7231a7d6966ce46666c17",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "7889040188099966af807f85",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "09d7231a7d6966ce46666c17",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "db06b074b66c85b24d838196",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 14
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "53643b6e324fa2f16776df94",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "db06b074b66c85b24d838196",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "928e644d7b3765e23cbe13d8",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "x": 8,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "721e4e7938d0dfb98a96f9e4",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 9,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8f6259b160f261ee93ddfd7d",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "741b25facc746d2492ec1be3",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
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
                                "_id": "1823b1945497d2fec2e86047",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 15
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3364fdafeebc9b060d4df89c",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "1823b1945497d2fec2e86047",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "b96535a0bf46ac62ad7b3d25",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "4cac4302998d10eec0c25c9f",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a74c6cfb3a43f43d9b923e85",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 14
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bcd9ca4755e41fa8fd004bf7",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "a74c6cfb3a43f43d9b923e85",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "648706f53cfe52ed1f426cbf",
                                "_tpl": "58d3db5386f77426186285a0",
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
                                "_id": "61e53bd873a7a340fd0b4c7f",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "x": 9,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "fc6822c3966655f587cd2ec4",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0cc381b77b6a3f1e15b49ddd",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e80df50a1dba018c0a034a52",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 14
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5b5be2194d0e5cd06bdf9e99",
                                "_tpl": "58d3db5386f77426186285a0",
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
                                "_id": "6168d6234cfe969c88609efc",
                                "_tpl": "5e4d34ca86f774264f758330",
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
                                "_id": "099b8ab03c001fdfc8586df0",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2f0503ce70ad109c92af88a4",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 6,
                                    "y": 3
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "546c80b356b518f704f06604",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a230127c9dc325fd261be9e8",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7a4e1cec15e7935acd611dbd",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 3
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "db5f27b429e8f2e51663b6fc",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "7a4e1cec15e7935acd611dbd",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "c178b1512e17726d460f785a",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "7a4e1cec15e7935acd611dbd",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "6bc1800dc4f7e7523f9c1e3e",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "7a4e1cec15e7935acd611dbd",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "0d901eb523d838b1c7eb8415",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "7a4e1cec15e7935acd611dbd",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "3ed3605afaa3798ca06de281",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a82d47ce72d2a52d1cea393c",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d9bedac86d627998222f8ce5",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "337b7fc7ee19b00b89b38b4b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d9bedac86d627998222f8ce5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "c3005e8f042fa38ee6d62283",
                                "_tpl": "5e4d34ca86f774264f758330",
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
                                "_id": "8f8d4a0a93f97af3f9b1e7f7",
                                "_tpl": "5d403f9186f7743cac3f229b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "53c29f9a966b9be82f09e739",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 6,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f75df0c8842afc69dd1c633f",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "411b2f79eb7a7bc5f0dc0d3c",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "f75df0c8842afc69dd1c633f",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "27f7097bbbe25aa200c3ec94",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "f75df0c8842afc69dd1c633f",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "71f412a3c4a2a030ed1f7a4f",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "f75df0c8842afc69dd1c633f",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "7adee4169a273fca1bcf90e1",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "f75df0c8842afc69dd1c633f",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "562e835987f7783039de94ba",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9d5c8e33214614c67d789a8e",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "94edcc3d11ff0a8ef874c077",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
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
                                "_id": "b5820d8b9430869562734cdc",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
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
                                "_id": "0803d02faf04a0a59d96329b",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cb86e1caf5b84d67ace7a6ca",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f070954684415d7898cb99eb",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "62d771b301133fb67f7eeff0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f070954684415d7898cb99eb",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "cfa0e3ddf5f84d0e216ca293",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "d21bc2fc3fc9a69e3adf8f04",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 9
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ffbd80c2c4df422b2e8a28f1",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "28699dc922bc3e4e24a2ad24",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "64de6afcb21fe2670f2ebdc6",
                                "_tpl": "5c0e530286f7747fa1419862",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 36
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9899eaae1c0489b8c4a82edb",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "91fd56f5362012abc8ff8f57",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "03d8803ddd0b9e5d68997f3c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "91fd56f5362012abc8ff8f57",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "393a7b5e82ac4e8a0941f52f",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "3c5d1675eb1aa3bb473beeb8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "393a7b5e82ac4e8a0941f52f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "5c1c5268e3695f1593961dcc",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ddd6edf46dbae5c0c3fc6eba",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5c1c5268e3695f1593961dcc",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "e9bcb894b147e3bf9c73d080",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "45f8936171f6d0f944695fcb",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "e9bcb894b147e3bf9c73d080",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "cb37e5d872ff3c8988d234dd",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "104ee0b1b4d5f31819f1c0ec",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "cb37e5d872ff3c8988d234dd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "7508e6e5b1802dc60c89cfbc",
                                "_tpl": "5751a89d24597722aa0e8db0",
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
                                "_id": "c69df5bd76fb6fa4b0a1bd1a",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 3,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e2017b11959241aee7da7baa",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "c69df5bd76fb6fa4b0a1bd1a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "2ac9e531ca0f1d27bfc8b14c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "b42dcac4be4e18dce2b06cda",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "6613ad96044135cb0beab5ab",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "03e04a7c84de0c4d3f8e5156",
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
                                "_id": "f652d84673ecb48259112c9f",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "89e808f63ab0d7523d7f4301",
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
                                "_id": "1e4bc12215a20627728818f4",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "dea1b2c80167c0eb0bd82b04",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1e4bc12215a20627728818f4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "8d982966e2209d6c1083f8f3",
                                "_tpl": "5d2f213448f0355009199284",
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
                                "_id": "7a1edb190d5b237c052f1ec5",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "8d982966e2209d6c1083f8f3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "85a85c81126d71b59f38340b",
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
                                "_id": "f7cfe46caa42fa1d8e81b716",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 8
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "4f909ff777053736558befba",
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
                                "_id": "8b0060f8c26fa68042938471",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "12d427eaf84aa73fd8b80431",
                                "_tpl": "60098af40accd37ef2175f27",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "45fc0847c7dec468e4db5bc6",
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
                                "_id": "92344b45a5b2301aa6c47136",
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
                                "_id": "12cd7615c0d3ba95967a641a",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 14
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0cef0e3cf6d6462510ebe7eb",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "12cd7615c0d3ba95967a641a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "bb9e5a2044106997dbab35ec",
                                "_tpl": "5e8488fa988a8701445df1e4",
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
                                "_id": "01b799b1f51985aa0782c048",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "f271b92b7c9793955ec55f99",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "e285b870efd496fed6faeae0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f271b92b7c9793955ec55f99",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "4970055cafb3d676259fa36c",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6276737013e761c6f79bce79",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "4970055cafb3d676259fa36c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "b1b6151d5ec36805062cad19",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9f38005347307048b4a25396",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "b1b6151d5ec36805062cad19",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "4989fd3ceeb096cf7fd9a413",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fabd76d7725fc005e83840a4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "4989fd3ceeb096cf7fd9a413",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "23d3ba3401c316b32bcada43",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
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
                                "_id": "1347c9882b7652474d6a8d0d",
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
                                "_id": "fe90852c92740ce697b2e470",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 26
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "072b51505fc63a8c9f7b7fed",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 28
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "54e8ac8263d955259cb91f9a",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 26
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2127ab2992af3f70c37a0f20",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 27
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d970432b326ac9b27e89aaf7",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 17
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "b9a79df116d416a9c0e6131e",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 17
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "0391ab8e98b889373c203458",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 17
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "a829c19064dca89d32272dac",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1cc7c4c137a82764bfc92b8a",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 31
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2f1e67cdcc697960a6cc86cd",
                                "_tpl": "544fb45d4bdc2dee738b4568",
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
                                "_id": "6fc4f0074d7179ef1d6f099d",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3438c2f3de1345efbb81a2fe",
                                "_tpl": "63737f448b28897f2802b874",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 17
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "28cbe9c55d39c7fc1cff8543",
                                "_tpl": "656fae5f7c2d57afe200c0d7",
                                "parentId": "3438c2f3de1345efbb81a2fe",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "d356b13a723766bedd33c541",
                                "_tpl": "656fae5f7c2d57afe200c0d7",
                                "parentId": "3438c2f3de1345efbb81a2fe",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "bd4edd942020fc87c4d96da8",
                                "_tpl": "5645bcc04bdc2d363b8b4572",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 21
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "45dbeb630b29657aaafa7c2f",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e4235bf5e18ba23151d1589f",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d4b536061795ed56e0050ea9",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 33
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "81e7ab1721976fb0e7284aab",
                                "_tpl": "544fb45d4bdc2dee738b4568",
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
                                "_id": "b20ee422a15fbb62500259e6",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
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
                                "_id": "e3b919794a3679b4d6c7bb53",
                                "_tpl": "603409c80ca681766b6a0fb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3375c6f96520bb7580821869",
                                "_tpl": "618b9643526131765025ab35",
                                "parentId": "665f081325d6a1717afd836e",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "98e871e90f64b4e4719186c9",
                                "_tpl": "618b9671d14d6d5ab879c5ea",
                                "parentId": "3375c6f96520bb7580821869",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "eb8f8cefd4a83ad689f74911",
                                "_tpl": "5a37cb10c4a282329a73b4e7",
                                "parentId": "3375c6f96520bb7580821869",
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
                                "_id": "52263f82455c6d69ff5c831c",
                                "_tpl": "61bca7cda0eae612383adf57",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 20
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4feb794240e3cb8143cfb296",
                                "_tpl": "657bbcc9a1c61ee0c3036327",
                                "parentId": "52263f82455c6d69ff5c831c",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "874c2612eba1397f0fb7aedb",
                                "_tpl": "657bbcffbbd440df880b2dd5",
                                "parentId": "52263f82455c6d69ff5c831c",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "1eac064fb63135506bd7f077",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 20
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "759aae781873d99ee3d3d3de",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "1eac064fb63135506bd7f077",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "ac4fe80d7c73170798d81657",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "1eac064fb63135506bd7f077",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "43186e89f75055f891c7132e",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5812307313fed1dbf7bd4e53",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b8ebeaa589ee5bb4fd4c77b2",
                                "_tpl": "58d3db5386f77426186285a0",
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
                                "_id": "4a5c56128f00b8e8dbf26f83",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 19
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b40957084ffae794798d04db",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 20
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c813e4a663e95d242cbd2ff7",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 24
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ed138ac02e6ea3a8d8ba598b",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "c813e4a663e95d242cbd2ff7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "f4ce4c0fe7cb98e0060511a3",
                                "_tpl": "5d1b371186f774253763a656",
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
                                "_id": "9aa2d73a8f58dfebb8940325",
                                "_tpl": "5d1b36a186f7742523398433",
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
                                "_id": "06e6b5d6bf6c740f0d175094",
                                "_tpl": "544fb45d4bdc2dee738b4568",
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
                                "_id": "ec0f9bf2106722f010dad3db",
                                "_tpl": "603409c80ca681766b6a0fb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8a2795362228e22754d6c677",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a8bfce591eaecb6dece7a2a6",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 32
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "811f6a825c515983102b89ea",
                                "_tpl": "5d5d940f86f7742797262046",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 27
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f07ad8c81e4b8cc2ac73cb42",
                                "_tpl": "57cd379a24597778e7682ecf",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 0,
                                    "y": 26
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f9b9dca407991a80b67770ae",
                                "_tpl": "544a5caa4bdc2d1a388b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 22
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "89a910526046d70b89e26f15",
                                "_tpl": "6570e83223c1f638ef0b0ede",
                                "parentId": "f9b9dca407991a80b67770ae",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "4035ef20ecf8a5ab8603060c",
                                "_tpl": "6570e87c23c1f638ef0b0ee2",
                                "parentId": "f9b9dca407991a80b67770ae",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "73ab00939b5d10f37343703f",
                                "_tpl": "6570e90b3a5689d85f08db97",
                                "parentId": "f9b9dca407991a80b67770ae",
                                "slotId": "Groin",
                                "upd": {}
                            },
                            {
                                "_id": "ac02781bfa1f843d6e478635",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "f9b9dca407991a80b67770ae",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "725227f76ce8262bd8457edd",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "f9b9dca407991a80b67770ae",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "ed35d25738b7562b7a80676d",
                                "_tpl": "61bc85697113f767765c7fe7",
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
                                "_id": "dfe9f420a6541cb4cb55a964",
                                "_tpl": "6572fc809a866b80ab07eb59",
                                "parentId": "ed35d25738b7562b7a80676d",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "fedf5841ffc470ed66058f0c",
                                "_tpl": "6572fc8c9a866b80ab07eb5d",
                                "parentId": "ed35d25738b7562b7a80676d",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "302f3b3d7b2faf3ddd76c0dd",
                                "_tpl": "6572fc989a866b80ab07eb61",
                                "parentId": "ed35d25738b7562b7a80676d",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "f64760db604f399d586fe26b",
                                "_tpl": "6572fca39a866b80ab07eb65",
                                "parentId": "ed35d25738b7562b7a80676d",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "a81e7295aa56b5bc5419eeea",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "ed35d25738b7562b7a80676d",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "d5ab5fcde1dbddbfaabf2c88",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "ed35d25738b7562b7a80676d",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "db8c92bfd1d7cefd99b85d9a",
                                "_tpl": "5e2af47786f7746d404f3aaa",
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
                                "_id": "3c381c9b446d0bcf1ee12949",
                                "_tpl": "584924ec24597768f12ae244",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 26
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
                                "_id": "eea7222314def6a17ca0db7b",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 20
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0c5403c2bdc70b2833dc528d",
                                "_tpl": "618a431df1eb8e24b8741deb",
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
                                "_id": "13c6b9e90b48885be06306de",
                                "_tpl": "590c657e86f77412b013051d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 37
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "137eb13e8adcc894d198c77e",
                                "_tpl": "5b40e2bc5acfc40016388216",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 17
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "48792ac1435cdcd4def11653",
                                "_tpl": "657112234269e9a568089eac",
                                "parentId": "137eb13e8adcc894d198c77e",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "e6200e688933d19e13d1817c",
                                "_tpl": "657112a4818110db4600aa66",
                                "parentId": "137eb13e8adcc894d198c77e",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "e05207112e28dc8c64ffe3b2",
                                "_tpl": "657112ce22996eaf110881fb",
                                "parentId": "137eb13e8adcc894d198c77e",
                                "slotId": "Helmet_ears",
                                "upd": {}
                            },
                            {
                                "_id": "a2c1deedfb44d7d8541706ab",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 3,
                                    "y": 26
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c013c2058d494fa3c10b9577",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "a2c1deedfb44d7d8541706ab",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "b58e144e75748f605ffee03a",
                                "_tpl": "60098ad7c2240c0fe85c570a",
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
                                "_id": "ee98684e57c80df86963ac99",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c7c4c46c9739ad8d9403d713",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 35
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "76bc6f55800cad2284b47769",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 24
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1bdf0fe238734e8a98c00b20",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "76bc6f55800cad2284b47769",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a3422ed484402842edcb6009",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d05e8bad4ce1341b637e6258",
                                "_tpl": "5e8488fa988a8701445df1e4",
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
                                "_id": "34c14b399b1949db3c31f336",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 26
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "0801942a907f401c631d596b",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 26
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "dc64d3a173148b771a53915d",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "914e756155414d4425eefc8d",
                                "_tpl": "5c0e534186f7747fa1419867",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a61c070dc41abf2152f2f1ae",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 25
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "2f0fc8e5e9ffa5a25fa20794",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "d07804e57843f67687f4ff10",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a35f3eaa158444928201d050",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 34
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ff66eb5f5b8dbf4ab5a13a7b",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 7
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3f3431d20e28dff9c859ccfb",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "ff66eb5f5b8dbf4ab5a13a7b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5ddbabe7a8b287b7c4773d23",
                                "_tpl": "5d2f213448f0355009199284",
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
                                "_id": "436cace9a3c31edeec3758f7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5ddbabe7a8b287b7c4773d23",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "afa87e00aea3f60ca722b0ce",
                                "_tpl": "5a718b548dc32e000d46d262",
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
                                "_id": "3a7d60ecefe57258c5437d70",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "afa87e00aea3f60ca722b0ce",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "cecca8aa49a207bf13b97dce",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "77f4bd59e23d24eacd10ce6a",
                                "_tpl": "544fb3f34bdc2d03748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 30
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "91d619e93ca951642b9f7f27",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 38
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "618061b7d6730ccad6136cfc",
                                "_tpl": "5e2af47786f7746d404f3aaa",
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
                                "_id": "521d39091955cce975e12493",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 39
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c87f6d0a62e90f60a52a2142",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "location": {
                                    "x": 1,
                                    "y": 39,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "7491f26e839978510fe58392",
                                "_tpl": "618a431df1eb8e24b8741deb",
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
                                "_id": "0cfb32d7702e768f16bbeedb",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 23
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a67f2958a0115f81a0bb9b85",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6ee587a4907e009b3231e61f",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 29
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e78c8aa84246afc32ad161e2",
                                "_tpl": "544fb25a4bdc2dfb738b4567",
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
                                "_id": "afa5e6de7955cd104d27a5b9",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {}
                            },
                            {
                                "_id": "afcea3f171fe9e3b2b1f8b6f",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "afa5e6de7955cd104d27a5b9",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "ab0f11bb586d04e71b66c8de",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "afa5e6de7955cd104d27a5b9",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "596343abc9b5d70f45668c6d",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "afa5e6de7955cd104d27a5b9",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "6c81e0ec1f8647db1f3093ea",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "596343abc9b5d70f45668c6d",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "4e1ef42e09e39602a9410437",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "ab0f11bb586d04e71b66c8de",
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
                                "_id": "b986f03dae16d648596f5348",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "3438be8033e0fd9fa1c294c0",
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
                                "_id": "473a262e3920055f7fc3eec9",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {}
                            },
                            {
                                "_id": "1f4a4c979419b55f2f48f45d",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "473a262e3920055f7fc3eec9",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "3438be8033e0fd9fa1c294c0",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "473a262e3920055f7fc3eec9",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "83e1b15fcdb58b66e7674db2",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "473a262e3920055f7fc3eec9",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "d861585e9213d041732c25ee",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "83e1b15fcdb58b66e7674db2",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "2d233a90b01b99bf8c09b06f",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "d88043f59a56bb8e83307d9f",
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
                                "_id": "8948aaaff4a0958018c76506",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "ab0f11bb586d04e71b66c8de",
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
                                "_id": "7473c9621e6c2f67ac1901b6",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {}
                            },
                            {
                                "_id": "dacd048c2a6fc0244de7d5dd",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "7473c9621e6c2f67ac1901b6",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "d88043f59a56bb8e83307d9f",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "7473c9621e6c2f67ac1901b6",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "bc50f28ca0071df8d87694fd",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "7473c9621e6c2f67ac1901b6",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "521a311be097c0a17ceedc05",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "bc50f28ca0071df8d87694fd",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "0bcae730aa6ea6afe5a642e3",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "3438be8033e0fd9fa1c294c0",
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
                                "_id": "3834eb700eb928354c41461c",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "d88043f59a56bb8e83307d9f",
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
                                "_id": "8dc3f3effbcd96e0bcc2345a",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "parentId": "022501480340272027836da2",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "86141d17cd3a3c0da2c7e7e7",
                                "_tpl": "5926bb2186f7744b1c6c6e60",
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
                                    }
                                }
                            },
                            {
                                "_id": "c192c75841aa59a123b19a50",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "86141d17cd3a3c0da2c7e7e7",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "4c81a4740335285ff2b2300c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "c192c75841aa59a123b19a50",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "2b985fa2d3e85b2b6cf2e595",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "86141d17cd3a3c0da2c7e7e7",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "8b9949624a5cd4d342f50292",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "2b985fa2d3e85b2b6cf2e595",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "54e9df3eddd215e70dd03538",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "9e71d75f21694b41ea505c45",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "3ea587de7f580684a07dbeac",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "2b985fa2d3e85b2b6cf2e595",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "36c338c0e8f5a1c60d522369",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "2b985fa2d3e85b2b6cf2e595",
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
                                "_id": "02bc6e8a79a405fc744c773d",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "2b985fa2d3e85b2b6cf2e595",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "9e71d75f21694b41ea505c45",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "2b985fa2d3e85b2b6cf2e595",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "07e9327bd2f24eca08708e59",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "86141d17cd3a3c0da2c7e7e7",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "b43587057b2582e1d02c6cef",
                                "_tpl": "5926bb2186f7744b1c6c6e60",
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
                                    }
                                }
                            },
                            {
                                "_id": "effb9ab432db9d9089bd76f1",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "b43587057b2582e1d02c6cef",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "c8bae66b4368f9da3588ad31",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "effb9ab432db9d9089bd76f1",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "4d26e0f8b6a4169a09f3b72c",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "b43587057b2582e1d02c6cef",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "e98c0ac460b70a9f984537f9",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "4d26e0f8b6a4169a09f3b72c",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "254e5392f81885b0ebfd65e9",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "2bf9b393f76cf23adaa80225",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "ac683f382b41ed013f828e5b",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "4d26e0f8b6a4169a09f3b72c",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "c90a5f5106a524e1a3652646",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "4d26e0f8b6a4169a09f3b72c",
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
                                "_id": "03779699a20b287c51f42d00",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "4d26e0f8b6a4169a09f3b72c",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "2bf9b393f76cf23adaa80225",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "4d26e0f8b6a4169a09f3b72c",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "6887cbae1804f1635842fec0",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "b43587057b2582e1d02c6cef",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "56dfb10f2682cbea274c3bb7",
                                "_tpl": "5e870397991fd70db46995c8",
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
                                    }
                                }
                            },
                            {
                                "_id": "f29ef660882bc1136c91f16f",
                                "_tpl": "5e87071478f43e51ca2de5e1",
                                "parentId": "56dfb10f2682cbea274c3bb7",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "18a390717244c9d6e69346e0",
                                "_tpl": "5e8708d4ae379e67d22e0102",
                                "parentId": "f29ef660882bc1136c91f16f",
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
                                "_id": "98a3e4a0047a14b34b9181bd",
                                "_tpl": "5eea21647547d6330471b3c9",
                                "parentId": "56dfb10f2682cbea274c3bb7",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "388bcc5ff17074a3e5a8d90a",
                                "_tpl": "5e87080c81c4ed43e83cefda",
                                "parentId": "56dfb10f2682cbea274c3bb7",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "23b19b45b8aa2f6d619e758e",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "388bcc5ff17074a3e5a8d90a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "80f8c1edc7a7c082248ad03f",
                                "_tpl": "5e87116b81c4ed43e83cefdd",
                                "parentId": "56dfb10f2682cbea274c3bb7",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "5c6ad1f51dc45592e961e9f1",
                                "_tpl": "5eeb2ff5ea4f8b73c827350b",
                                "parentId": "56dfb10f2682cbea274c3bb7",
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
                                "_id": "90121691a7b9a13fdc22c2f8",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "56dfb10f2682cbea274c3bb7",
                                "slotId": "patron_in_weapon"
                            },
                            {
                                "_id": "17dc87b0858eebe6cc7578f1",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "e90b1ee2d34b27c5c6ec059e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 5
                                },
                                "location": 0
                            },
                            {
                                "_id": "2f262ea5c7d09680ba0f039d",
                                "_tpl": "5dcbd56fdbd3d91b3e5468d5",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "location": {
                                    "x": 5,
                                    "y": 27,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a1dd9bc3b4b620a20add81ff",
                                "_tpl": "5c48a2c22e221602b313fb6c",
                                "parentId": "2f262ea5c7d09680ba0f039d",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "7263042113eb205a2cafd6fb",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "parentId": "2f262ea5c7d09680ba0f039d",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "c5260cc6bf0e02ddd2885c36",
                                "_tpl": "5c48a14f2e2216152006edd7",
                                "parentId": "2f262ea5c7d09680ba0f039d",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "970dbb4c65cc13813af6c1a7",
                                "_tpl": "5dcbe9431e1f4616d354987e",
                                "parentId": "2f262ea5c7d09680ba0f039d",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "a88853e9ab363a9b2a443ca4",
                                "_tpl": "5c18b9192e2216398b5a8104",
                                "parentId": "2f262ea5c7d09680ba0f039d",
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
                                "_id": "4a2b32a2cae70c5af84a6017",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "c5260cc6bf0e02ddd2885c36",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "e7876109d18912a989315987",
                                "_tpl": "5c18b90d2e2216152142466b",
                                "parentId": "c5260cc6bf0e02ddd2885c36",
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
                                "_id": "ad52227d92ee1f7e84753e2e",
                                "_tpl": "5bbdb8bdd4351e4502011460",
                                "parentId": "970dbb4c65cc13813af6c1a7",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "b01b8133b90d4e787c302b0f",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "dfaa624c8105fad04188ce22",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "6ee7095098ca9a783a4da2f6",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "parentId": "dfaa624c8105fad04188ce22",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "b324fa1b9fb8e165b06ffe0b",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "parentId": "dfaa624c8105fad04188ce22",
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
                                "_id": "99b3986be17f8bad2175b9e6",
                                "_tpl": "619bdfd4c9546643a67df6fa",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "slotId": "ArmBand"
                            },
                            {
                                "_id": "baf55e3dd7e7f35feb14470e",
                                "_tpl": "5b2389515acfc4771e1be0c0",
                                "parentId": "60c86df7ed1a4e3ce394a0f6",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 40,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "142cb2f21c452a59d226e966",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "baf55e3dd7e7f35feb14470e",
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
                                "_id": "ed515a7d4fa0bf03d5ec8708",
                                "_tpl": "5df24cf80dee1b22f862e9bc",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "81a217d447c800054aab7ede",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "ed515a7d4fa0bf03d5ec8708",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "0b96c8f2b3bd78bc49c2683d",
                                "_tpl": "5df256570dee1b22f862e9c4",
                                "parentId": "ed515a7d4fa0bf03d5ec8708",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "4954016d2e97a8618e30387e",
                                "_tpl": "5df35e59c41b2312ea3334d5",
                                "parentId": "ed515a7d4fa0bf03d5ec8708",
                                "slotId": "mod_stock",
                                "upd": {
                                    "Foldable": {
                                        "Folded": true
                                    }
                                }
                            },
                            {
                                "_id": "665f081325d6a1717afd836e",
                                "_tpl": "5df35e970b92095fd441e4d2",
                                "parentId": "ed515a7d4fa0bf03d5ec8708",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "e35cd030a9a26ddbc299d8f7",
                                "_tpl": "5df35e7f2a78646d96665dd4",
                                "parentId": "0b96c8f2b3bd78bc49c2683d",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "a2fe35b9f197119f9c7a3116",
                                "_tpl": "5df25d3bfd6b4e6e2276dc9a",
                                "parentId": "4954016d2e97a8618e30387e",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "e93ef178de7d10e4d2bd5185",
                                "_tpl": "5df38a5fb74cd90030650cb6",
                                "parentId": "4954016d2e97a8618e30387e",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "b320ee373f121b16a784854d",
                                "_tpl": "5df35ddddfc58d14537c2036",
                                "parentId": "4954016d2e97a8618e30387e",
                                "slotId": "mod_stock_axis"
                            },
                            {
                                "_id": "3c57a3bc9f05fce5cb2028c4",
                                "_tpl": "5df35eb2b11454561e3923e2",
                                "parentId": "a2fe35b9f197119f9c7a3116",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "aa8543d3801ce0272d48ec8c",
                                "_tpl": "5df35eb2b11454561e3923e2",
                                "parentId": "a2fe35b9f197119f9c7a3116",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "32cf390b3cfb950cdea86b40",
                                "_tpl": "5df35ea9c41b2312ea3334d8",
                                "parentId": "a2fe35b9f197119f9c7a3116",
                                "slotId": "mod_mount_002"
                            },
                            {
                                "_id": "6c2bd828eea526c6b7021e9c",
                                "_tpl": "5df35eb2b11454561e3923e2",
                                "parentId": "a2fe35b9f197119f9c7a3116",
                                "slotId": "mod_mount_003"
                            },
                            {
                                "_id": "06ca856a8b884a962a11530b",
                                "_tpl": "5df36948bb49d91fb446d5ad",
                                "parentId": "a2fe35b9f197119f9c7a3116",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "d60eea0e8ec8a293e8c1675b",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 17,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "7f3fab52ac6f4ba0f53dfa1a",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 17,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "190b0e24d55351728cac2593",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e90b1ee2d34b27c5c6ec059e",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "7de638d8ab148fb1baccd482",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "81a217d447c800054aab7ede",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "148001a37a6b1fa5e0255760",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "190b0e24d55351728cac2593",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "0a0972b48c125dda6135d855",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "7f3fab52ac6f4ba0f53dfa1a",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "e2a4c4492b9a29aeb6bcfab6",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "d60eea0e8ec8a293e8c1675b",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "311a337e5545cf3a80759eae",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 20,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "d3a52d1fb445621aae8c861e",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 20,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "4eb7c1c4f92634bd4cd92702",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 21,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "bef411b022564e714b6f5030",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 21,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "c49a4ef88d8abf7800691565",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "d3a52d1fb445621aae8c861e",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "78c8d04657759e837b495ca1",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "4eb7c1c4f92634bd4cd92702",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "3639dca57b97cb122b5429b1",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "bef411b022564e714b6f5030",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "a4fa6531fd91d2446d36285a",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "311a337e5545cf3a80759eae",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "9189a045862b703fa2597bcf",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 37,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e04935a8d101293c9a557b65",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "7263042113eb205a2cafd6fb",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "9af24d3cf2b4477eaa1bd1be",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "475fb398fd1e769f92b0d1bb",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "0a732c3126a65ad2614539be",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "8dc3f3effbcd96e0bcc2345a",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "f4e20af3b1f95c7b6947dcf7",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "a2c1deedfb44d7d8541706ab",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "73ffda0a2a3d551650ea8cc9",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "76bc6f55800cad2284b47769",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "ee6a0c1661755a3f4445ba07",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "7263042113eb205a2cafd6fb",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "5b892d3e4bf3bc313a34d0ab",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "475fb398fd1e769f92b0d1bb",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "bb43a0aa49554434c4910cb1",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "c813e4a663e95d242cbd2ff7",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "2ee7bd3d49c916e61353e306",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "8dc3f3effbcd96e0bcc2345a",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "d3e3c7c9b68df1cfa2c88844",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 39,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "42bf5ef3802bdce8576ed200",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "cd142ed7f0e314b3eaca7fa6",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "8dc3f3effbcd96e0bcc2345a",
                                "slotId": "cartridges",
                                "location": 2,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "665fa93a97dd25c5d08f43b9",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 38,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "cc84b3ea7a600330f5d88d61",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 37,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "30913c24570113a54427250a",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "9189a045862b703fa2597bcf",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "a6a9a8d9c873d3aae675d9c6",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b175ccf0a189453a49f83199",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "86518db0f926872989553a18",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a91f0744916c78e1daf76c65",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "725b84de3a0cb8cae4e4a85a",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "656e706b825503403fef7dbb",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "upd": {
                                    "StackObjectsCount": 40
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5279def28423c963eb35861e",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "843eea7907f85302f3c19bcb",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "20c7908e3157bf4c018bed03",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d9bdbcca797501b688a573d9",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "95fc53d4a105191d2243dcbb",
                                "_tpl": "5b6d9ce188a4501afc1b2b25",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c687c71d1d45d91cd20356d7",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6e9236f9d3ccb5fb36b82257",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "51f3205e242394364056d9de",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "11a3c7d1dea6515325eebc90",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a881e0f04018998fda006566",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "924ca1d2e14702a70cdd11b0",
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
                                "_id": "924ca1d2e14702a70cdd11b0",
                                "_tpl": "5a33b2c9c4a282000c5a9511",
                                "parentId": "c3ccff7849aaf1e83d35ca25",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "c3ccff7849aaf1e83d35ca25",
                                "_tpl": "5a33a8ebc4a282000c5a950d",
                                "parentId": "1f31174d621427a4bd822465",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "b7e376fc2881b09d8ded00ca",
                                "_tpl": "56d59856d2720bd8418b456a",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "1f31174d621427a4bd822465",
                                "_tpl": "587de4282459771bca0ec90b",
                                "parentId": "b7e376fc2881b09d8ded00ca",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "a6ef0d5c3ca836ba3e4e997c",
                                "_tpl": "56d5a2bbd2720bb8418b456a",
                                "parentId": "b7e376fc2881b09d8ded00ca",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "ab8c70ca565ab9f5c7aefe3b",
                                "_tpl": "56d5a77ed2720b90418b4568",
                                "parentId": "908fc6acede2d230f54b2f60",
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
                                "_id": "d236b1fb747ce57881fd3af2",
                                "_tpl": "56d5a661d2720bd8418b456b",
                                "parentId": "908fc6acede2d230f54b2f60",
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
                                "_id": "908fc6acede2d230f54b2f60",
                                "_tpl": "56d5a407d2720bb3418b456b",
                                "parentId": "b7e376fc2881b09d8ded00ca",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "b711c69542b4726c4fa1c292",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 15
                                },
                                "parentId": "5c1f62a3f3a8ced68f0808da",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "5c1f62a3f3a8ced68f0808da",
                                "_tpl": "56d59948d2720bb7418b4582",
                                "parentId": "b7e376fc2881b09d8ded00ca",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "b2bccb42d6bca1032985e565",
                                "_tpl": "57dc2fa62459775949412633",
                                "upd": {
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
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
                                "_id": "167f3e40daf73683e7c1d812",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "0d97d14736f012a938b6d2e0",
                                "_tpl": "59ecc3dd86f7746dc827481c",
                                "parentId": "cedb2eb68f248bf503c00442",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "cedb2eb68f248bf503c00442",
                                "_tpl": "59ecc28286f7746d7a68aa8c",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "53b93a2f16c09017529df5b6",
                                "_tpl": "5648ac824bdc2ded0b8b457d",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "9e13f0a26c3287059b75381c",
                                "_tpl": "61962b617c6c7b169525f168",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "2b0add4ce56d3a4b64059c60",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "2b0add4ce56d3a4b64059c60",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "847c7560b6b5070447ac5f71",
                                "_tpl": "5649ab884bdc2ded0b8b457f",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "b1d1c0ccb4a2dfdcf3b13cce",
                                "_tpl": "584924ec24597768f12ae244",
                                "parentId": "257b53dab0a8c888e98867da",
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
                                "_id": "257b53dab0a8c888e98867da",
                                "_tpl": "57ffb0062459777a045af529",
                                "parentId": "2d9c30e723a56d5cfe4b1eec",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "2d9c30e723a56d5cfe4b1eec",
                                "_tpl": "57dc334d245977597164366f",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "40c6143fe3f949e410436ccb",
                                "_tpl": "59fc48e086f77463b1118392",
                                "parentId": "dcd714d6ed34c2fd5802b796",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "389895938dc5950445ec4333",
                                "_tpl": "57fd23e32459772d0805bcf1",
                                "parentId": "dcd714d6ed34c2fd5802b796",
                                "slotId": "mod_tactical_002",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "dcd714d6ed34c2fd5802b796",
                                "_tpl": "5a957c3fa2750c00137fa5f7",
                                "parentId": "fc31342de1cacd157fea31c7",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "fc31342de1cacd157fea31c7",
                                "_tpl": "59d36a0086f7747e673f3946",
                                "parentId": "b2bccb42d6bca1032985e565",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "d7635e2b23100433147bbf1c",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5a29ab03345d62da44766ff0",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "d7635e2b23100433147bbf1c",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "8964dfa8f94e893bac203922",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "d7635e2b23100433147bbf1c",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "c3437b7461fb6d7bca009b12",
                                "_tpl": "5c0558060db834001b735271",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "BuyRestrictionMax": 1,
                                    "BuyRestrictionCurrent": 0,
                                    "Togglable": {
                                        "On": true
                                    }
                                },
                                "parentId": "d7635e2b23100433147bbf1c",
                                "slotId": "mod_nvg"
                            },
                            {
                                "_id": "0467505082d99db82a53e716",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f8ea99b62f18348ab30cc266",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0be9e5024397ad3dbf96b772",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "bc1dcb019e4cb8a3bc19f76e",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "82bae9b06a0657591d18ecce",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0289f4562b7d4ee597464388",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "92b5f921daa08f10e88b62b7",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "75fa2223fa502c7eef1b8654",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f24a5e9826ad8d581b70f13e",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "98d4217ab64dabdc11e9f140",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "9f2d22684da8a39d8a2e0831",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a76a964dcbda50d25445521d",
                                "_tpl": "5b057b4f5acfc4771e1bd3e9",
                                "parentId": "3ea587de7f580684a07dbeac",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "bf71dce9adeb527e49c0c3b7",
                                "_tpl": "5b057b4f5acfc4771e1bd3e9",
                                "parentId": "ac683f382b41ed013f828e5b",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "18f3087b2ad438d4f71948cc",
                                "_tpl": "5c1cd46f2e22164bef5cfedb",
                                "parentId": "4a2b32a2cae70c5af84a6017",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "ffc9e5b8b4e5c832675beef5",
                                "_tpl": "6165ac306ef05c2ce828ef74",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "c7733859729298968de367f1",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "slotId": "mod_pistol_grip",
                                "parentId": "ffc9e5b8b4e5c832675beef5"
                            },
                            {
                                "_id": "094833d06ddd1d14d2cb3648",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "slotId": "mod_magazine",
                                "parentId": "ffc9e5b8b4e5c832675beef5"
                            },
                            {
                                "_id": "70a3d769880cbbd638a58350",
                                "_tpl": "6165adcdd3a39d50044c120f",
                                "slotId": "mod_reciever",
                                "parentId": "ffc9e5b8b4e5c832675beef5"
                            },
                            {
                                "_id": "3c640328118e50c59f3ddfec",
                                "_tpl": "544a3a774bdc2d3a388b4567",
                                "slotId": "mod_scope",
                                "parentId": "70a3d769880cbbd638a58350"
                            },
                            {
                                "_id": "c487df020b723bc2dce5d42f",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "slotId": "mod_scope",
                                "parentId": "3c640328118e50c59f3ddfec"
                            },
                            {
                                "_id": "7ce8732254220f61e1b65ee7",
                                "_tpl": "6183b0711cb55961fa0fdcad",
                                "slotId": "mod_barrel",
                                "parentId": "70a3d769880cbbd638a58350"
                            },
                            {
                                "_id": "c292561bdacaed858703972d",
                                "_tpl": "6065c6e7132d4d12c81fd8e1",
                                "slotId": "mod_muzzle",
                                "parentId": "7ce8732254220f61e1b65ee7"
                            },
                            {
                                "_id": "118e77e1c733f705e1d8cfa0",
                                "_tpl": "61816fcad92c473c770215cc",
                                "slotId": "mod_sight_front",
                                "parentId": "7ce8732254220f61e1b65ee7"
                            },
                            {
                                "_id": "96ab7970f5ebd8606f2dd697",
                                "_tpl": "61817865d3a39d50044c13a4",
                                "slotId": "mod_sight_rear",
                                "parentId": "70a3d769880cbbd638a58350"
                            },
                            {
                                "_id": "54c02cd356b65ad3e67e49e3",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "70a3d769880cbbd638a58350"
                            },
                            {
                                "_id": "0afd575cae24f4a34939af2f",
                                "_tpl": "5c1bc5612e221602b5429350",
                                "slotId": "mod_foregrip",
                                "parentId": "54c02cd356b65ad3e67e49e3"
                            },
                            {
                                "_id": "f7a398b590ab90210a8f221c",
                                "_tpl": "61965d9058ef8c428c287e0d",
                                "slotId": "mod_mount",
                                "parentId": "54c02cd356b65ad3e67e49e3"
                            },
                            {
                                "_id": "aaf77b9d1910cfb709d20307",
                                "_tpl": "61825d06d92c473c770215de",
                                "slotId": "mod_stock",
                                "parentId": "ffc9e5b8b4e5c832675beef5"
                            },
                            {
                                "_id": "34b712791ca6fb138e329816",
                                "_tpl": "61825d136ef05c2ce828f1cc",
                                "slotId": "mod_stock_001",
                                "parentId": "aaf77b9d1910cfb709d20307"
                            },
                            {
                                "_id": "37d60654a8fde818d93f9cdb",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "34b712791ca6fb138e329816"
                            },
                            {
                                "_id": "ef35aaef7eac26372c7b4ebc",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "slotId": "mod_stock_002",
                                "parentId": "aaf77b9d1910cfb709d20307"
                            },
                            {
                                "_id": "62a21406d76ad186d6ebdcee",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "ffc9e5b8b4e5c832675beef5"
                            },
                            {
                                "_id": "3798d49e55d0664ca0358b3e",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "78e01658a3f9c83f68b0323f",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 47,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "423ed6a732bed96bbff4e2c0",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "451983c7543a4df1e95315ed",
                                "_tpl": "618168dc8004cc50514c34fc",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "21efe3cbe1c3fd180af6032e",
                                "_tpl": "5efb0c1bd79ff02a1f5e68d9",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "022501480340272027836da2",
                                "_tpl": "6183afd850224f204c1da514",
                                "slotId": "hideout",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "location": {
                                    "x": 0,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "02250148033399044602b99c",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "slotId": "mod_pistol_grip",
                                "parentId": "022501480340272027836da2"
                            },
                            {
                                "_id": "022501480348406191184f55",
                                "_tpl": "6165aeedfaa1272e431521e3",
                                "slotId": "mod_reciever",
                                "parentId": "022501480340272027836da2"
                            },
                            {
                                "_id": "0225014803588437956df731",
                                "_tpl": "618168b350224f204c1da4d8",
                                "slotId": "mod_barrel",
                                "parentId": "022501480348406191184f55"
                            },
                            {
                                "_id": "0225014803196061391e57c4",
                                "_tpl": "5c878e9d2e2216000f201903",
                                "slotId": "mod_muzzle",
                                "parentId": "0225014803588437956df731"
                            },
                            {
                                "_id": "0225014803395572416eb597",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "022501480348406191184f55"
                            },
                            {
                                "_id": "02250148037683538451b7b1",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "022501480348406191184f55"
                            },
                            {
                                "_id": "0225014803703021006a2c45",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "022501480348406191184f55"
                            },
                            {
                                "_id": "022501480316720408448154",
                                "_tpl": "5a7dbfc1159bd40016548fde",
                                "slotId": "mod_foregrip",
                                "parentId": "0225014803703021006a2c45"
                            },
                            {
                                "_id": "0225014803340782939ed879",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "022501480348406191184f55"
                            },
                            {
                                "_id": "0225014803661023010ce10e",
                                "_tpl": "61816734d8e3106d9806c1f3",
                                "slotId": "mod_stock",
                                "parentId": "022501480340272027836da2"
                            },
                            {
                                "_id": "0225014803759788117877ad",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "0225014803661023010ce10e"
                            },
                            {
                                "_id": "0225014803617969086d1302",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "0225014803759788117877ad"
                            },
                            {
                                "_id": "0225014803575651443cf810",
                                "_tpl": "61825d24d3a39d50044c13af",
                                "slotId": "mod_stock_002",
                                "parentId": "0225014803661023010ce10e"
                            },
                            {
                                "_id": "02250148035768391744e613",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "022501480340272027836da2"
                            },
                            {
                                "_id": "0225014805222519441a6017",
                                "_tpl": "6183afd850224f204c1da514",
                                "slotId": "FirstPrimaryWeapon",
                                "parentId": "267d82b07b4279fd0e6cd99e",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0225014805306668624c50e5",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "slotId": "mod_pistol_grip",
                                "parentId": "0225014805222519441a6017"
                            },
                            {
                                "_id": "0225014805817080079934d7",
                                "_tpl": "6165aeedfaa1272e431521e3",
                                "slotId": "mod_reciever",
                                "parentId": "0225014805222519441a6017"
                            },
                            {
                                "_id": "02250148052940528736c2e2",
                                "_tpl": "618168b350224f204c1da4d8",
                                "slotId": "mod_barrel",
                                "parentId": "0225014805817080079934d7"
                            },
                            {
                                "_id": "0225014805855869394d9610",
                                "_tpl": "5c878e9d2e2216000f201903",
                                "slotId": "mod_muzzle",
                                "parentId": "02250148052940528736c2e2"
                            },
                            {
                                "_id": "0225014805453322911bb5d6",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "0225014805817080079934d7"
                            },
                            {
                                "_id": "0225014805522591789a5ab3",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "0225014805817080079934d7"
                            },
                            {
                                "_id": "0225014805791767483f8928",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "0225014805817080079934d7"
                            },
                            {
                                "_id": "022501480525549043706599",
                                "_tpl": "5a7dbfc1159bd40016548fde",
                                "slotId": "mod_foregrip",
                                "parentId": "0225014805791767483f8928"
                            },
                            {
                                "_id": "0225014805866355599c9523",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "0225014805817080079934d7"
                            },
                            {
                                "_id": "0225014805195120103dfaec",
                                "_tpl": "61816734d8e3106d9806c1f3",
                                "slotId": "mod_stock",
                                "parentId": "0225014805222519441a6017"
                            },
                            {
                                "_id": "022501480596588496861913",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "0225014805195120103dfaec"
                            },
                            {
                                "_id": "0225014805861153515c93f8",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "022501480596588496861913"
                            },
                            {
                                "_id": "0225014805806780058210e1",
                                "_tpl": "61825d24d3a39d50044c13af",
                                "slotId": "mod_stock_002",
                                "parentId": "0225014805195120103dfaec"
                            },
                            {
                                "_id": "0225014805951919569b3d81",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "0225014805222519441a6017"
                            },
                            {
                                "_id": "331b56b3481e127248561da1",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "x": 1,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500000,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6b708e01d7845f5f05e0a544",
                                "_tpl": "5449016a4bdc2d6f028b456f",
                                "location": {
                                    "x": 0,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500000,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ccc222e583f3138d41649970",
                                "_tpl": "5696686a4bdc2da3298b456a",
                                "location": {
                                    "x": 2,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1000,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6ff8db44975b60df5376d485",
                                "_tpl": "569668774bdc2da2298b4568",
                                "location": {
                                    "x": 3,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 500,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ceb649e6aec409bb931322c6",
                                "_tpl": "65ca457b4aafb5d7fc0dcb5d",
                                "location": {
                                    "x": 4,
                                    "y": 54,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 70,
                                        "MaxDurability": 70
                                    }
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fe733288f55af130ca3f43a7",
                                "_tpl": "59fb023c86f7746d0d4b423c",
                                "location": {
                                    "x": 5,
                                    "y": 54,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "96c3c3b5d20ad7d1976bda3e",
                                "_tpl": "5b7c710788a4506dec015957",
                                "location": {
                                    "x": 0,
                                    "y": 55,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fc4a58cc11068b0e8de06c3d",
                                "_tpl": "5aafbde786f774389d0cbc0f",
                                "location": {
                                    "x": 4,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "24527f167275a9c0a95bda30",
                                "_tpl": "660312cc4d6cdfa6f500c703",
                                "location": {
                                    "x": 6,
                                    "y": 56,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "aeae17f91920a24c1ed929ba",
                                "_tpl": "65ddcc9cfa85b9f17d0dfb07",
                                "location": {
                                    "x": 6,
                                    "y": 57,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a210b06fe44e0c6a3f355185",
                                "_tpl": "5ba2657ed4351e0035628ff2",
                                "location": {
                                    "x": 2,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "efa4ae9403c6995e8ac4e191",
                                "_tpl": "5ba2657ed4351e0035628ff2",
                                "location": {
                                    "x": 4,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "main"
                            },
                            {
                                "_id": "38d6f221bad8a6ebf38b47ea",
                                "_tpl": "5ba2657ed4351e0035628ff2",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "803fab82feecde98ec5b09a5",
                                "_tpl": "5c6d46132e221601da357d56",
                                "location": {
                                    "x": 2,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "d543e0968ae96d127a41003f",
                                "_tpl": "5c6d46132e221601da357d56",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "f62a2f5d4bbdbb3e4ea397a5",
                                "_tpl": "5c6d46132e221601da357d56",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "8ec2b9132dfe6a5c71102d46",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "location": {
                                    "x": 2,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "842a337930f7ebce6077d401",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "08757188ce54371989746fbc",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "location": {
                                    "x": 4,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "slotId": "main"
                            },
                            {
                                "_id": "79e18311e811007bbf57ebbc",
                                "_tpl": "628dc750b910320f4c27a732",
                                "location": {
                                    "x": 0,
                                    "y": 59,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1c8209bbcbb009f581bf083b",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "ceb8b2968d066b92fb15e405",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "Back_plate"
                            },
                            {
                                "_id": "3fd63b541288c047edeb1322",
                                "_tpl": "6572f1ca4c8d903cc60c874e",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "Soft_armor_front",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 36,
                                        "MaxDurability": 36
                                    }
                                }
                            },
                            {
                                "_id": "69246224f3362d2a9db41fea",
                                "_tpl": "6572f1d60103b4a3270332db",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "Soft_armor_back",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 36,
                                        "MaxDurability": 36
                                    }
                                }
                            },
                            {
                                "_id": "a25e0c91635bb61697c50ed0",
                                "_tpl": "6572f1e10103b4a3270332df",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "Soft_armor_left",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 9,
                                        "MaxDurability": 9
                                    }
                                }
                            },
                            {
                                "_id": "daedc4452a17b89b249622b7",
                                "_tpl": "6572f1edea457732140ce875",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "soft_armor_right",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 9,
                                        "MaxDurability": 9
                                    }
                                }
                            },
                            {
                                "_id": "f30a76236b8d08450652a2d3",
                                "_tpl": "6572f1f7ea457732140ce879",
                                "parentId": "79e18311e811007bbf57ebbc",
                                "slotId": "Groin",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false,
                                    "Repairable": {
                                        "Durability": 18,
                                        "MaxDurability": 18
                                    }
                                }
                            },
                            {
                                "_id": "2bb451b0414fea0375d32ecf",
                                "_tpl": "64a5366719bab53bd203bf33",
                                "location": {
                                    "x": 3,
                                    "y": 59,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2baca6a8833f7bcec69e1fbc",
                                "_tpl": "656fac30c6baea13cd07e10c",
                                "parentId": "2bb451b0414fea0375d32ecf",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "9ee564136a86709f2986d5e7",
                                "_tpl": "656fac30c6baea13cd07e10c",
                                "parentId": "2bb451b0414fea0375d32ecf",
                                "slotId": "Back_plate"
                            },
                            {
                                "_id": "ce5926cf83d17ab6bc5dbe36",
                                "_tpl": "58dd3ad986f77403051cba8f",
                                "parentId": "fc4a58cc11068b0e8de06c3d",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 40,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "6a10d469618f6a0a7ab2f48b",
                                "_tpl": "58dd3ad986f77403051cba8f",
                                "parentId": "fc4a58cc11068b0e8de06c3d",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 20,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 1,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d8edc6836aa02aaebef4062e",
                                "_tpl": "59e6906286f7746c9f75e847",
                                "parentId": "fc4a58cc11068b0e8de06c3d",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 30,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 3,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "39dba2b843902a125f45dd0b",
                                "_tpl": "64b6979341772715af0f9c39",
                                "parentId": "fc4a58cc11068b0e8de06c3d",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 70,
                                    "SpawnedInSession": true
                                },
                                "location": {
                                    "x": 4,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "669be1e5010011a40329cec2",
                                "_tpl": "59e6906286f7746c9f75e847",
                                "parentId": "fc4a58cc11068b0e8de06c3d",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 60,
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "669be1ee010011a403145b0c",
                                "_tpl": "64b6979341772715af0f9c39",
                                "parentId": "fc4a58cc11068b0e8de06c3d",
                                "slotId": "main",
                                "location": {
                                    "x": 5,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 20,
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "072012135822096337848ff9",
                                "_tpl": "5ba26383d4351e00334c93d9",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "07201213581171828939b9b3",
                                "_tpl": "5ba2657ed4351e0035628ff2",
                                "slotId": "mod_magazine",
                                "parentId": "072012135822096337848ff9"
                            },
                            {
                                "_id": "0720121358584039310fab38",
                                "_tpl": "5ba26acdd4351e003562908e",
                                "slotId": "mod_muzzle",
                                "parentId": "072012135822096337848ff9"
                            },
                            {
                                "_id": "0720121358454377122bfaf8",
                                "_tpl": "5ba26ae8d4351e00367f9bdb",
                                "slotId": "mod_muzzle",
                                "parentId": "0720121358584039310fab38"
                            },
                            {
                                "_id": "072012135828573869953ba1",
                                "_tpl": "5ba26b01d4351e0085325a51",
                                "slotId": "mod_sight_front",
                                "parentId": "072012135822096337848ff9"
                            },
                            {
                                "_id": "072012135821246649177f30",
                                "_tpl": "5ba26b17d4351e00367f9bdd",
                                "slotId": "mod_sight_rear",
                                "parentId": "072012135822096337848ff9"
                            },
                            {
                                "_id": "07201213585905940270d4f1",
                                "_tpl": "58d2664f86f7747fec5834f6",
                                "slotId": "mod_scope",
                                "parentId": "072012135822096337848ff9"
                            },
                            {
                                "_id": "0720121358344439629549cb",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "slotId": "mod_scope",
                                "parentId": "07201213585905940270d4f1"
                            },
                            {
                                "_id": "07201213587957593612f1c9",
                                "_tpl": "5bcf0213d4351e0085327c17",
                                "slotId": "mod_stock",
                                "parentId": "072012135822096337848ff9"
                            },
                            {
                                "_id": "072012135933692348885c7c",
                                "_tpl": "618428466ef05c2ce828f218",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0720121359772229213294e1",
                                "_tpl": "5cc9bcaed7f00c011c04e179",
                                "slotId": "mod_pistol_grip",
                                "parentId": "072012135933692348885c7c"
                            },
                            {
                                "_id": "07201213593664297671e21a",
                                "_tpl": "5c6d46132e221601da357d56",
                                "slotId": "mod_magazine",
                                "parentId": "072012135933692348885c7c"
                            },
                            {
                                "_id": "07201213592769281315ec6d",
                                "_tpl": "618405198004cc50514c3594",
                                "slotId": "mod_reciever",
                                "parentId": "072012135933692348885c7c"
                            },
                            {
                                "_id": "072012135975135221824462",
                                "_tpl": "618b9643526131765025ab35",
                                "slotId": "mod_scope",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "0720121359279354612494fe",
                                "_tpl": "6567e7681265c8a131069b0f",
                                "slotId": "mod_scope",
                                "parentId": "072012135975135221824462"
                            },
                            {
                                "_id": "072012135950494021412762",
                                "_tpl": "618b9682a3884f56c957ca78",
                                "slotId": "mod_mount",
                                "parentId": "072012135975135221824462"
                            },
                            {
                                "_id": "07201213593471345351800c",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "slotId": "mod_scope",
                                "parentId": "072012135950494021412762"
                            },
                            {
                                "_id": "0720121359615697229811cc",
                                "_tpl": "6183fc15d3a39d50044c13e9",
                                "slotId": "mod_barrel",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "0720121359551374768d91a4",
                                "_tpl": "5c7e5f112e221600106f4ede",
                                "slotId": "mod_muzzle",
                                "parentId": "0720121359615697229811cc"
                            },
                            {
                                "_id": "072012135916053662705d1f",
                                "_tpl": "5a34fe59c4a282000b1521a2",
                                "slotId": "mod_muzzle",
                                "parentId": "0720121359551374768d91a4"
                            },
                            {
                                "_id": "072012135961284529339f41",
                                "_tpl": "5c18b9192e2216398b5a8104",
                                "slotId": "mod_sight_rear",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "07201213599146340395b7be",
                                "_tpl": "5c18b90d2e2216152142466b",
                                "slotId": "mod_sight_front",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "072012135931726818443323",
                                "_tpl": "644a3df63b0b6f03e101e065",
                                "slotId": "mod_tactical_000",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "072012135965790762270aaa",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "072012135963619573793ba2",
                                "_tpl": "655dccfdbdcc6b5df71382b6",
                                "slotId": "mod_foregrip",
                                "parentId": "072012135965790762270aaa"
                            },
                            {
                                "_id": "0720121359943137460f9e07",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "07201213592769281315ec6d"
                            },
                            {
                                "_id": "0720121359611299955286fd",
                                "_tpl": "626becf9582c3e319310b837",
                                "slotId": "mod_tactical_001",
                                "parentId": "0720121359943137460f9e07"
                            },
                            {
                                "_id": "0720121359679756356b2709",
                                "_tpl": "61825d06d92c473c770215de",
                                "slotId": "mod_stock",
                                "parentId": "072012135933692348885c7c"
                            },
                            {
                                "_id": "072012135955591356419411",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "0720121359679756356b2709"
                            },
                            {
                                "_id": "0720121359429388261e9407",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "072012135955591356419411"
                            },
                            {
                                "_id": "0720121359776287999a40f1",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "slotId": "mod_stock_002",
                                "parentId": "0720121359679756356b2709"
                            },
                            {
                                "_id": "0720121359152159701b8be6",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "072012135933692348885c7c"
                            },
                            {
                                "_id": "07201214005577708769ba91",
                                "_tpl": "5df8ce05b11454561e39243b",
                                "slotId": "main",
                                "location": {
                                    "x": 0,
                                    "y": 4,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "fe733288f55af130ca3f43a7",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "072012140090568584815ead",
                                "_tpl": "55d4b9964bdc2d1d4e8b456e",
                                "slotId": "mod_pistol_grip",
                                "parentId": "07201214005577708769ba91"
                            },
                            {
                                "_id": "0720121400155636726ddd2a",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "slotId": "mod_magazine",
                                "parentId": "07201214005577708769ba91"
                            },
                            {
                                "_id": "0720121400490223640a0aa2",
                                "_tpl": "5c793fb92e221644f31bfb64",
                                "slotId": "mod_stock",
                                "parentId": "07201214005577708769ba91"
                            },
                            {
                                "_id": "07201214007082651744b354",
                                "_tpl": "5ae30c9a5acfc408fb139a03",
                                "slotId": "mod_stock_000",
                                "parentId": "0720121400490223640a0aa2"
                            },
                            {
                                "_id": "0720121400104391939e5f5d",
                                "_tpl": "5df8e4080b92095fd441e594",
                                "slotId": "mod_reciever",
                                "parentId": "07201214005577708769ba91"
                            },
                            {
                                "_id": "0720121400833785783b274b",
                                "_tpl": "5c86592b2e2216000e69e77c",
                                "slotId": "mod_scope",
                                "parentId": "0720121400104391939e5f5d"
                            },
                            {
                                "_id": "0720121400538242602df8a7",
                                "_tpl": "56ea70acd2720b844b8b4594",
                                "slotId": "mod_scope",
                                "parentId": "0720121400833785783b274b"
                            },
                            {
                                "_id": "0720121400906907142a4d3e",
                                "_tpl": "5df917564a9f347bc92edca3",
                                "slotId": "mod_barrel",
                                "parentId": "0720121400104391939e5f5d"
                            },
                            {
                                "_id": "072012140054186370174e25",
                                "_tpl": "5dfa3cd1b33c0951220c079b",
                                "slotId": "mod_muzzle",
                                "parentId": "0720121400906907142a4d3e"
                            },
                            {
                                "_id": "07201214008831502185f74f",
                                "_tpl": "5dfa3d2b0dee1b22f862eade",
                                "slotId": "mod_muzzle",
                                "parentId": "072012140054186370174e25"
                            },
                            {
                                "_id": "072012140077284411018d71",
                                "_tpl": "6065dc8a132d4d12c81fd8e3",
                                "slotId": "mod_gas_block",
                                "parentId": "0720121400906907142a4d3e"
                            },
                            {
                                "_id": "0720121400385395734007fd",
                                "_tpl": "5df916dfbb49d91fb446d6b9",
                                "slotId": "mod_handguard",
                                "parentId": "0720121400104391939e5f5d"
                            },
                            {
                                "_id": "0720121400357755482ed824",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "slotId": "mod_mount_000",
                                "parentId": "0720121400385395734007fd"
                            },
                            {
                                "_id": "07201214002163946238eb69",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "slotId": "mod_mount_002",
                                "parentId": "0720121400385395734007fd"
                            },
                            {
                                "_id": "0720121400691623783b735a",
                                "_tpl": "5c17804b2e2216152006c02f",
                                "slotId": "mod_sight_front",
                                "parentId": "0720121400385395734007fd"
                            },
                            {
                                "_id": "0720121400382625562b51f4",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "slotId": "mod_foregrip",
                                "parentId": "0720121400385395734007fd"
                            },
                            {
                                "_id": "07201214002881081970e2d3",
                                "_tpl": "5dfa3d7ac41b2312ea33362a",
                                "slotId": "mod_sight_rear",
                                "parentId": "0720121400104391939e5f5d"
                            },
                            {
                                "_id": "072012140089512778884889",
                                "_tpl": "5df8e053bb49d91fb446d6a6",
                                "slotId": "mod_charge",
                                "parentId": "07201214005577708769ba91"
                            }
                        ],
                        "questRaidItems": "5fe49a0e2694b0755a504877",
                        "questStashItems": "5fe49a0e2694b0755a504878",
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
                                "Progress": 2800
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
                                "Progress": 2800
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
                                "Progress": 2800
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
                                "Progress": 300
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
                                "Progress": 300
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
                        "Mastering": [
                            {
                                "Id": "AK74",
                                "Progress": 1000
                            },
                            {
                                "Id": "M4",
                                "Progress": 2000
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
                    "5cde9ec17d6c8b04723cf479",
                    "5cde9e957d6c8b0474535da7",
                    "666841a02537107dc508b704",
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
                        "579dc571d53a0658a154fbec": 6,
                        "58330581ace78e27b8b10cee": 1,
                        "5935c25fb3acc3127c3d8cd9": 1,
                        "5a7c2eca46aef81a7ca2145d": 1,
                        "5ac3b934156ae10c4430e83c": 1,
                        "5c0647fdd443bc2504c2d371": 1,
                        "638f541a29ffd1183d187f57": 1
                    },
                    "initialStanding": {
                        "default": 0.2,
                        "579dc571d53a0658a154fbec": 0.5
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

        this.logger.success("Profile 12: [Special Operations Forces '7' Unheard] enabled.");
    }
}