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

export class Tabi 
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    
    public customSof7t(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const profiles = this.db.templates.profiles;
        
        profiles["Special Operations Forces '7' Tabi"] =
        {
            "descriptionLocaleKey": "Same as Standard Edition in 'soul' but in caliber 7.xx variation. Custom profile requeriment.",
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
                                "level": 0,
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
                        "GameVersion": "standard",
                        "IsStreamerModeAvailable": true,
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
                        "lockedMoveCommands": false
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "30ed4ba73a46770b2b8c4d60",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "30ed4ba73a46770b2b8c4d60",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "dab80b4ea5340d9fe4c9f549",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "b4361c5540e29b5f6237373d",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "88dbd16516029537aaf6bb5b",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "dab80b4ea5340d9fe4c9f549",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "24476874fcfcb8ad45b20c42",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "b4361c5540e29b5f6237373d",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "e8e1f0d428df316e6820faed",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "parentId": "b4361c5540e29b5f6237373d",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "1ceb9b7354c3a58b37f59334",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "parentId": "917edf996d12f7e2ae668ba7",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "fbbc8593537930ac7e0096e1",
                                "_tpl": "5bffdc370db834001d23eca8",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "47dd966b8d88f1baf0c667f6",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "c87d6ee02639498e85cca3d1",
                                "_tpl": "603648ff5a45383c122086ac",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "87858e239e17e3716047e4f4",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c87d6ee02639498e85cca3d1",
                                "slotId": "1"
                            },
                            {
                                "_id": "59267a3fe8c0bc531ba34d52",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "87858e239e17e3716047e4f4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "33d0ab8b49c486fc5b7dca62",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c87d6ee02639498e85cca3d1",
                                "slotId": "2"
                            },
                            {
                                "_id": "7935aced71a6fab4518a0f6a",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "33d0ab8b49c486fc5b7dca62",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "756b129cccc5c9788066fcd6",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c87d6ee02639498e85cca3d1",
                                "slotId": "3"
                            },
                            {
                                "_id": "ea7bd92febbec6ddcfb049dc",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "756b129cccc5c9788066fcd6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a278b5c920c1f61f9610c9d1",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c87d6ee02639498e85cca3d1",
                                "slotId": "4"
                            },
                            {
                                "_id": "cd79c9cec3ee3c44c2cccd69",
                                "_tpl": "5857a8bc2459772bad15db29",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "8552c08488fb1c5c436a7729",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "b96bbb1d78013ab3b9aeabf2",
                                "_tpl": "64b7af434b75259c590fa893",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 0
                                },
                                "parentId": "8552c08488fb1c5c436a7729",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "1f728244bea6975c952764e3",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "8552c08488fb1c5c436a7729",
                                "slotId": "main"
                            },
                            {
                                "_id": "0182c2517a5bef8bfbe4255b",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "8552c08488fb1c5c436a7729",
                                "slotId": "main"
                            },
                            {
                                "_id": "f37dfc70aae2dc91bc32aa83",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "17f7f1b2ff058b899ba1af3c",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "f37dfc70aae2dc91bc32aa83",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "4d426545bbe96f09cff77f50",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "f37dfc70aae2dc91bc32aa83",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "3460cfadb46cf10b71a34679",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "f37dfc70aae2dc91bc32aa83",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "7138ecd185fe14e9b09648db",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "f37dfc70aae2dc91bc32aa83",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "7a6a7634995b76fcb9c0682d",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "f37dfc70aae2dc91bc32aa83",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "844c4f3880fec3989c9b757b",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "f37dfc70aae2dc91bc32aa83",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "8c83b9a20f0f09f1686d1972",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "6fd2ecb3f281ffd7b61a10f8",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "8c83b9a20f0f09f1686d1972",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "119bc0c02e89037fb8079fec",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "8c83b9a20f0f09f1686d1972",
                                "slotId": "pocket2"
                            },
                            {
                                "_id": "29ff8867c2dd42e5538d89d6",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "8c83b9a20f0f09f1686d1972",
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "4e622e9a6c24dcb8dd81fbad",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78b8",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "59630cd9305bc37e97048467",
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
                                "_id": "55159fbdfd9e7eeb0540929c",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "59630cd9305bc37e97048467",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "93d8df4e04c15ccc57989fe8",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "59630cd9305bc37e97048467",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "1adac005b0965dbb8a778020",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "59630cd9305bc37e97048467",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "1ad3a920f18e904fd8f89583",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "59630cd9305bc37e97048467",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "f76a3aee8fb90ec10bb1803c",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "59630cd9305bc37e97048467",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "c71983b46a2dd8a4cca738f1",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "59630cd9305bc37e97048467",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "28c0a70991c859a5eedb1b85",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "x": 5,
                                    "y": 12,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4bc356647631cc7a01698a10",
                                "_tpl": "628e4e576d783146b124c64d",
                                "location": {
                                    "x": 4,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "56e60436f674b370806cebbb",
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
                                "_id": "b5a6d545ee15269287690c15",
                                "_tpl": "5e32f56fcb6d5863cc5e5ee4",
                                "location": {
                                    "x": 4,
                                    "y": 12,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "567a8685233a3aa8b366cacf",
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
                                "_id": "dceb9b398eec315a9ad00f0e",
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
                                "_id": "5ad18d4b192c6243dd0556dd",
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
                                "_id": "0ac565060cb4d45f03e4e967",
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
                                "_id": "90a5176f3c72e13afa66bb25",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "0ac565060cb4d45f03e4e967",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "21c451be262b398e7091b14f",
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
                                "_id": "e329e85f0a475c80f9f118a8",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "21c451be262b398e7091b14f",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "a98c351e2eafea1ffae27325",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "21c451be262b398e7091b14f",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "92cfd7e0ec47c8e72c2f26b8",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "21c451be262b398e7091b14f",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "b659ca41dcac17376eade170",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "21c451be262b398e7091b14f",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "c6a40663d19d3f56f6c81e2b",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "21c451be262b398e7091b14f",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "cfdd99876106370eec31afbb",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "21c451be262b398e7091b14f",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "397d2ffbc04ea107b2991887",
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
                                "_id": "dbaad50b1805a04b1251e267",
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
                                "_id": "40d8be6204479d539e40a711",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 5,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "b087c0238077694476104ef7",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 5,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8eed339c94d3fe5241402043",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "b087c0238077694476104ef7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "f982a523615cf712443f1941",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 5,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "76a16b4f2a5823cbc75ad4dc",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f982a523615cf712443f1941",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "1372c4beef9f768ec65515e8",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 5,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "acae0d54aa2e8b590dde230e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1372c4beef9f768ec65515e8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "aa5921d9a5e25f04d2265c2e",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 5,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d7563c8b9c8ab6b44ed6da45",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "aa5921d9a5e25f04d2265c2e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "afb82fd558e29646bae2033d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 6,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "090d222d2f37b2a3abe1fe68",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "c52d1ca6d51c24e769fccc26",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "b5f24e0707d8342d32eab880",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 3,
                                    "y": 9,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "4d4d6c443b7ed7690de38751",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 5,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "2ca67426d7c9405a3ff3b6ab",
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
                                "_id": "958af45d4504a2f5538c8621",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2ca67426d7c9405a3ff3b6ab",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "df60ecd39795788159373ae3",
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
                                "_id": "9880c6736bd91cde4b20572c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "df60ecd39795788159373ae3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "d558d10b14a08b21fb88dd56",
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
                                "_id": "7deafa39efc1cf3e5913108a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d558d10b14a08b21fb88dd56",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "d97e393a76a2e7310f688b09",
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
                                "_id": "00973853938908d8a75b9b9f",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d97e393a76a2e7310f688b09",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "2ce7985bb03c3d571767ddca",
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
                                "_id": "4fd39f429061b4272dfbc866",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2ce7985bb03c3d571767ddca",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "d200c326ac068494e6572f2e",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "location": {
                                    "x": 6,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1c58cb7899f0d47b612ff8b3",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "location": {
                                    "x": 0,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cb58fbc2df261037f227f2e9",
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
                                "_id": "27023cedf6f34fdcaf3c357f",
                                "_tpl": "5751a89d24597722aa0e8db0",
                                "location": {
                                    "x": 0,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3342cc9ccb380c7699aebf43",
                                "_tpl": "64b7af434b75259c590fa893",
                                "location": {
                                    "x": 5,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "df9c51aa98d6f90ed7780374",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "x": 5,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6eea02351246a0e48035aee1",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "df9c51aa98d6f90ed7780374",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "58fac29e8dd512987a06be8e",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "x": 6,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "637a4656c9a00143b0da7af6",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "58fac29e8dd512987a06be8e",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "7d442ded57be1ac92093a07c",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "x": 7,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "14e3b4201ccf0686867be328",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "7d442ded57be1ac92093a07c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a5785fe8d3091c0cde2a7f0f",
                                "_tpl": "59e0d99486f7744a32234762",
                                "location": {
                                    "x": 4,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "204ce9fb5ba2f443a08642f9",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "x": 8,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8cb5c0bf545a9ef746a58c3c",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "204ce9fb5ba2f443a08642f9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "1a77752ebd9954c8703e1ab0",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 1,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ffa9739ee89c38de94660b7e",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 2,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "433eaf76545210ad5bb59fae",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "x": 0,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "09e4bda59eab641fbebec81f",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "x": 3,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "71c0dff4913217a6376d97b6",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "x": 5,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c36adf8b675691d7c775c550",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "x": 4,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5e50c57622f6e9a908354ca7",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "x": 7,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b2dea14f35ab233bbfb4f8de",
                                "_tpl": "5e831507ea0a7c419c2f9bd9",
                                "location": {
                                    "x": 7,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bdf159aff86429ef23817f93",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "x": 7,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a35d26878be5e0d7a663b75c",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 4,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6f1dbef4c4fa5441bef3e88a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a35d26878be5e0d7a663b75c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "0334af1be2dcaea854b020c2",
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
                                "_id": "e68adc53c9479ae1010908ff",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "0334af1be2dcaea854b020c2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "0b51f1c30963c348467b816e",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "x": 5,
                                    "y": 13,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2f5c491954162624246bbf3e",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "x": 4,
                                    "y": 13,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1be99d3c42290d63e4a6410c",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "x": 6,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "49373f139844ba40bc1ed928",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "x": 5,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "758485877459e234b20c703b",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "x": 6,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7d644b7cb6de1a7e16a191b9",
                                "_tpl": "5d1b371186f774253763a656",
                                "location": {
                                    "x": 8,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "8dc191ba658855735d049f9a",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "x": 2,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f2f72f7d12a2c3cc6d4b0105",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "x": 9,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4c8c2f84f4ef8e7d64a1be2b",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "x": 8,
                                    "y": 17,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a933480f1974c298b7c6a479",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "x": 8,
                                    "y": 18,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fdc3167e2e459fd138839126",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "x": 4,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "152fc97451701226fae65c7b",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "FaceCover"
                            },
                            {
                                "_id": "4000d8e22e20fcd281ab88f9",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "x": 3,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bceb502b1171aebe946f4e77",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "x": 0,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "47ad1ee748c65925eb830d49",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "x": 1,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "12d85742cec704394fa476fb",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "x": 6,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "198941502348d882243f0005",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "x": 3,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7a9eb26fa2d36553bd066934",
                                "_tpl": "628e4e576d783146b124c64d",
                                "location": {
                                    "x": 4,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "46b9d96d6971a620bdb5a87b",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "x": 6,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3f47a38f92431adacfc71cd2",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "x": 9,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b67beab7638c4de944619d22",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "x": 1,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3fd1c25824bacac694446f5c",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4acde3b8bbaf1c8593abf3bf",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "3fd1c25824bacac694446f5c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "d324a23cf08acc8413646377",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 4,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5fca30b17971890b1aeef10a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d324a23cf08acc8413646377",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "50d86836bcb217a2fef583af",
                                "_tpl": "602286df23506e50807090c6",
                                "location": {
                                    "x": 3,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "22b4def0154e264ae49b94df",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "50d86836bcb217a2fef583af",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "71c8e3280df5b8b729b08386",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 6,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "5d73a3e4f529ff664a6e2c8a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "579fe39486461a9f90117cd8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 4,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "7395b961b0637462c65f7513",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 3,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 50
                                }
                            },
                            {
                                "_id": "c8c30bf8a0e8310e9f196872",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "b358cd4a7fc4b6a0bb0b29bd",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "c8c30bf8a0e8310e9f196872",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "ef90bebae253b79bc4db5833",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "c8c30bf8a0e8310e9f196872",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "889c76ff9c0567b0cf3343fd",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "c8c30bf8a0e8310e9f196872",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "38c3a95e968eb11e70a6622a",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "ef90bebae253b79bc4db5833",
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
                                "_id": "3a21b44ab93d0ac879e98a06",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "ef90bebae253b79bc4db5833",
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
                                "_id": "d6483fbec02b6d358012f6f4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "889c76ff9c0567b0cf3343fd",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "e5daf18ade3ca4cf12913a23",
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
                                "_id": "ae9b1a48f6b9a9dcaff1cba3",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "e5daf18ade3ca4cf12913a23",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "a5591b1395af4542ae6af39f",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "e5daf18ade3ca4cf12913a23",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "3a3bf6530912b85d0e96004f",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "a5591b1395af4542ae6af39f",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "21fd09107e52764513b7ee08",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "e5daf18ade3ca4cf12913a23",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "fc0053435f9bb06face5ddaa",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "21fd09107e52764513b7ee08",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "766cb5539b6c985ee530b6d1",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "e5daf18ade3ca4cf12913a23",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "f4f6c7cd91415bd68876d710",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "e5daf18ade3ca4cf12913a23",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "728d54dda3853d235f897490",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "e5daf18ade3ca4cf12913a23",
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
                                "_id": "c770fbd8ce6a711ea350a14d",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "e5daf18ade3ca4cf12913a23",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "2f269b494887ae6feb43e43a",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "c770fbd8ce6a711ea350a14d",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "a1a2b1d7d715b35775c49828",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                }
                            },
                            {
                                "_id": "b5df7af6c5435b736132bfe4",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "a1a2b1d7d715b35775c49828",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "797ce78544803cbc3bbde2e8",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "a1a2b1d7d715b35775c49828",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "e5835c571b5f1ac4d8f28ec0",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "a1a2b1d7d715b35775c49828",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "44f5e1fc8207f134a522dc18",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "797ce78544803cbc3bbde2e8",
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
                                "_id": "a74dcd01068635291ab10278",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "797ce78544803cbc3bbde2e8",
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
                                "_id": "c5c38f159c7526b5efb0523d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "e5835c571b5f1ac4d8f28ec0",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "8910c22123eb704aa4260151",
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
                                "_id": "205dafe4da0ef8f8a7e1e47a",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "8910c22123eb704aa4260151",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "d422d89d706d4a59dee2ad3e",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "8910c22123eb704aa4260151",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "50bacb5a73a080c328aa5f9a",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "d422d89d706d4a59dee2ad3e",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "f3130cf80974013e8a8a2ff9",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "8910c22123eb704aa4260151",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "873621397bcdd96ac66d23dd",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f3130cf80974013e8a8a2ff9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "f7108ddb0e252531882ed654",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "8910c22123eb704aa4260151",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "e1b9ab4a17eaef768932f41d",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "8910c22123eb704aa4260151",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "94c0090eb94eae9e585564c7",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "8910c22123eb704aa4260151",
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
                                "_id": "4c9761e1d4b0ded68d50fb35",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "8910c22123eb704aa4260151",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "cc7c6ed9394a3e8a6ce87702",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "4c9761e1d4b0ded68d50fb35",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "0373f987aa0433c7ef3a0d30",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "b92d0d74ab20bfc34ec45608",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "7de12d1b54010d2c07c2505b",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "0373f987aa0433c7ef3a0d30",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "6ded941ea608aff7b375b713",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "b92d0d74ab20bfc34ec45608",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "2efc154968dbbb1624d8d4bb",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "parentId": "b92d0d74ab20bfc34ec45608",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "263e907ebc55d3710805437c",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "parentId": "b8741591f917445fbf80f1ad",
                                "slotId": "mod_stock"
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
                                "_id": "7c820201ece7d52705a6f1c1",
                                "_tpl": "619bdd8886e01e16f839a99c",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b92d0d74ab20bfc34ec45608",
                                "_tpl": "5a0ec13bfcdbcb00165aa685",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b4361c5540e29b5f6237373d",
                                "_tpl": "5a0ec13bfcdbcb00165aa685",
                                "parentId": "30ed4ba73a46770b2b8c4d60",
                                "slotId": "FirstPrimaryWeapon",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b8741591f917445fbf80f1ad",
                                "_tpl": "5cf518cfd7f00c065b422214",
                                "parentId": "b92d0d74ab20bfc34ec45608",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "917edf996d12f7e2ae668ba7",
                                "_tpl": "5cf518cfd7f00c065b422214",
                                "parentId": "b4361c5540e29b5f6237373d",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "eaa2ff6a8b4d5992b917e62f",
                                "_tpl": "5f633f68f5750b524b45f112",
                                "parentId": "b4361c5540e29b5f6237373d",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "71a670d94df4842fb2cac20f",
                                "_tpl": "5f633f68f5750b524b45f112",
                                "parentId": "b92d0d74ab20bfc34ec45608",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "153666110fe98893b2a8abca",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "b4361c5540e29b5f6237373d",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2cc189b6b5a8adeec837af67",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "b92d0d74ab20bfc34ec45608",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "6c3a07b64ffcd3bf252fb3df",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "2cc189b6b5a8adeec837af67",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "c2d4e5cc1a47dbdf186b4c08",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "153666110fe98893b2a8abca",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "40d02dfd38348f4c5e04b8da",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 27
                                }
                            },
                            {
                                "_id": "8098faa5377405937ecf2e45",
                                "_tpl": "591c4efa86f7741030027726",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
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
                                "level": 0,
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
                        "GameVersion": "standard",
                        "IsStreamerModeAvailable": true,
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
                        "lockedMoveCommands": false
                    },
                    "InsuredItems": [],
                    "Inventory": {
                        "equipment": "06c3b775ba77bb5be97cafd1",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "06c3b775ba77bb5be97cafd1",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "dc4cbdcc99210d764847096d",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "parentId": "940f28fb1c8687b3893653b9",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "9d386b563cd3aaf89be4a33a",
                                "_tpl": "54491bb74bdc2d09088b4567",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "1b4e00faf9181bc2009988cd",
                                "_tpl": "572b7fa524597762b747ce82",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "FaceCover"
                            },
                            {
                                "_id": "b71ae5d42e6fe6d321957646",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "2df12fcff6ecc363e3626db3",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "a0a31fc325147f5b9286afac",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "2df12fcff6ecc363e3626db3",
                                "slotId": "1"
                            },
                            {
                                "_id": "99650848d5277c63ae7f03bf",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "a0a31fc325147f5b9286afac",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "9ddbec9622c42a66897fd11a",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "2df12fcff6ecc363e3626db3",
                                "slotId": "2"
                            },
                            {
                                "_id": "1759ac55a7367916c816bccc",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "9ddbec9622c42a66897fd11a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "792cca5659aae5cfb7ffdb78",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "2df12fcff6ecc363e3626db3",
                                "slotId": "3"
                            },
                            {
                                "_id": "793cb7735a580b3e86d1cdfd",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "792cca5659aae5cfb7ffdb78",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "9da4f21143f3c62a25d6d27c",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "2df12fcff6ecc363e3626db3",
                                "slotId": "4"
                            },
                            {
                                "_id": "040d4d73f06dd95d68351576",
                                "_tpl": "5857a8bc2459772bad15db29",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "df780746c74ddd2001091e5a",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "b3185d5714894045c7afa8f9",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "df780746c74ddd2001091e5a",
                                "slotId": "main"
                            },
                            {
                                "_id": "92a3314cf7c747b245cf48fc",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "df780746c74ddd2001091e5a",
                                "slotId": "main"
                            },
                            {
                                "_id": "60fd9c77eebd9fbf33101c7f",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "9ecbb5cfbee60a0af5bee8cc",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "60fd9c77eebd9fbf33101c7f",
                                "slotId": "Soft_armor_front"
                            },
                            {
                                "_id": "65b12445c09e48491bb1e87f",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "60fd9c77eebd9fbf33101c7f",
                                "slotId": "Soft_armor_back"
                            },
                            {
                                "_id": "a29f7b303d602f6d3e4fad31",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "60fd9c77eebd9fbf33101c7f",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "77435804f26bd3c5f1eae9eb",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "60fd9c77eebd9fbf33101c7f",
                                "slotId": "Back_plate"
                            },
                            {
                                "_id": "efd7ca1c7e1dd82c748baad4",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "3010e97dae2820e9831e96a4",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "efd7ca1c7e1dd82c748baad4",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "2c74ea05a19d43bbf5a0572e",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "efd7ca1c7e1dd82c748baad4",
                                "slotId": "pocket2"
                            },
                            {
                                "_id": "f2a181aaf250f7fd55b93cef",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "efd7ca1c7e1dd82c748baad4",
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "13de744f446c62bdfeaa152b",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504876",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "9fdbf572ccb95baf212549a8",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "x": 2,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "aa3b7be6b86228d136662c75",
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
                                "_id": "588dd7c6ba69243bc7b68d30",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "x": 4,
                                    "y": 13,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7e9329d648f910228ce5c2a4",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 5,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2ff19abd87e5746006de930d",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "7e9329d648f910228ce5c2a4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "617ac1bc7a3094d60cc3827c",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "x": 6,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cf7455240e90b89fe32c9bbc",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "617ac1bc7a3094d60cc3827c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "5f0f7b0abc36b6799fdb0576",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "x": 9,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "c3aaceafd29199b125f13390",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "x": 5,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cffe47932df24d9b1aed560a",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "c3aaceafd29199b125f13390",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "402e60b2a07efd6f5f24b6f5",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "x": 1,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6e22fc9b7145bd37d6d65a17",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "x": 7,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "48deedec0e247caee5f71a75",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "6e22fc9b7145bd37d6d65a17",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "28eaaf4c584b76ca7b0b0462",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "x": 4,
                                    "y": 12,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6e7e8f13e156758ffb4466ca",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "x": 9,
                                    "y": 15,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "24510ea4d61ac6249823e761",
                                "_tpl": "619256e5f8af2c1a4e1f5d92",
                                "location": {
                                    "x": 5,
                                    "y": 13,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9612436f4c1bf7178331a23e",
                                "_tpl": "58d3db5386f77426186285a0",
                                "location": {
                                    "x": 5,
                                    "y": 12,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fda0aa394a282126c9c93806",
                                "_tpl": "5e4d34ca86f774264f758330",
                                "location": {
                                    "x": 4,
                                    "y": 10,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bcaa86523494e99bd873b3d5",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cee34eb23e750407cc69bfef",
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
                                "_id": "1e65660b7f924f5a9c0edce8",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "x": 0,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "551cf6d97fda8624d27acc63",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "62df87401cd9970f0df5c946",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 3
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a4a1cc8da2d031a39bae4efd",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "62df87401cd9970f0df5c946",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "30e09be8fcb39031d68a3cc9",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "62df87401cd9970f0df5c946",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "0fa491a7f9412abd7ba32a1b",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "62df87401cd9970f0df5c946",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "3d5757ecf05e028c874b7bd7",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "62df87401cd9970f0df5c946",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "a2b00c214ec223059ec68de0",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 5,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1cbab7956c3600b9020fe15b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a2b00c214ec223059ec68de0",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "a484765554189cbcb97ce055",
                                "_tpl": "5e4d34ca86f774264f758330",
                                "location": {
                                    "x": 4,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "be6fa2edc963f74681c4cfde",
                                "_tpl": "5d403f9186f7743cac3f229b",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "66361dca929e055b5b19f5dd",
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
                                "_id": "a274be74a6a8c7d427b2089a",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "70f7e99fd6426dc6fb5b8a2e",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "a274be74a6a8c7d427b2089a",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "b6a377393d0ac1cf20b94beb",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "a274be74a6a8c7d427b2089a",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "221741471be457cbe7a069e2",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "a274be74a6a8c7d427b2089a",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "8a73e35bc73592ef185ae6e9",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "a274be74a6a8c7d427b2089a",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "d292902752f270b0525e44c7",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "x": 7,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6e997f30bff3cb283a7ace00",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "dd2a3da45ac9a1dc22ee408b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6e997f30bff3cb283a7ace00",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "085000f3f1c2e2b5b27a2ea3",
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
                                "_id": "f2b52ca0b4f30a1940fbe87a",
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
                                "_id": "60759ee9eb6e0e35918821c1",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "x": 7,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "01d74b656ffec25f5a239fe6",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "x": 8,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4f6266b95396631906de2155",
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
                                "_id": "0505df4ae7a49ef4d9f382c0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "4f6266b95396631906de2155",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "72c1045f1cf40f52defcfa88",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 4,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "522e1efa9cd4f44ba76bf38b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "72c1045f1cf40f52defcfa88",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "2ac46fe133f29ed79c186bd5",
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
                                "_id": "2668e5505ec045d3fcf86f12",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2ac46fe133f29ed79c186bd5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "d67247b47c1a73060b91e560",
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
                                "_id": "e4a1adba6d4ed9c5c6f4b1c3",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d67247b47c1a73060b91e560",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "2d3992e0b5cc180f6ee262d2",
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
                                "_id": "882310ffe4d326fd5550bfa0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2d3992e0b5cc180f6ee262d2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "16b6f69da093918bef2ae8e6",
                                "_tpl": "5751a89d24597722aa0e8db0",
                                "location": {
                                    "x": 0,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6e3cc9ca088f66ccc6ee55a6",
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
                                "_id": "785b87ec34d66723c1314819",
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
                                "_id": "dad75c775f8a7d2ed8f9948a",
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
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "f89324df8fcccbe2e53edd90",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 5,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "607dc9adc99eaa3f360218fe",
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
                                "_id": "548cb727fd17f5564dfd52a0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "607dc9adc99eaa3f360218fe",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "ebfc9db8bb1e01c653a58c15",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "x": 0,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "e91ac4395a3c8e6dce35c2fa",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "ebfc9db8bb1e01c653a58c15",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "c6ea9dfa247b60c8c8ada07b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 4,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "c95d215ee57f281e533532a0",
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
                                "_id": "1bf87b92567b5ecfa93658ae",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "location": {
                                    "x": 3,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "1b780679c47d99044aaf3c7d",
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
                                "_id": "a2aaa880a93b783c9a0e49d7",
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
                                "_id": "538841c884172eeae709e48f",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "x": 8,
                                    "y": 14,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0b0dcb112553fe9c661fb170",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "538841c884172eeae709e48f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "4d5414db56ad19578bd05a53",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "x": 5,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d4e2fa27bb2dc262a3bd3f70",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 3,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "336ee3e5203b6865ba7bdad8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d4e2fa27bb2dc262a3bd3f70",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "d041d14c70563c8d9361c739",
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
                                "_id": "bc06c92b2f43fe17f3396172",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d041d14c70563c8d9361c739",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "83227ff59f82b494fc20f68d",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 5,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9974b28bc1fc09edf72379f7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "83227ff59f82b494fc20f68d",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "94ef9af55658bddfc311667f",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 6,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "735e92fe3a2b43dd85703f3a",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "94ef9af55658bddfc311667f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "4457979929c4d383a7fd1325",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "x": 6,
                                    "y": 17,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "edd4beacff0fd903a6390296",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "x": 6,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4ff0e4171221b7070d95a0bb",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "x": 8,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "a3e1f50db761a65d77beb92d",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "x": 0,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "238e58114977d159a448292e",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "x": 4,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "815dad8f90f1f946b03b9eed",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "x": 3,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3518d5c48a7ef70589f77eef",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "x": 2,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "881ae70fd34273545681173e",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "x": 7,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "431667e7728e5a9ee5fe5891",
                                "_tpl": "5d1b371186f774253763a656",
                                "location": {
                                    "x": 8,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3e4c43139cdb735d1b78472b",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "x": 9,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0e93fcf64df7786402dfca66",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "x": 3,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ee649d96e1eb33edf5cd3e72",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "x": 2,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "028302b285a0fd867f31fc6b",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "x": 3,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "980488dd1348183f41068b16",
                                "_tpl": "584924ec24597768f12ae244",
                                "location": {
                                    "x": 5,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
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
                                "_id": "529fb2e35bc97f617d257eda",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "x": 0,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3b23da5edc2641ec0873fa17",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "x": 1,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4ff4d55022a4e6cbd52274f7",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "x": 5,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "69379efbffbceae068774956",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "x": 6,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "dd4e889189770c5f8e4e25ef",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "x": 4,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "aded0d293e7a4a738d179314",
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
                                "_id": "75b1dda825a34953d65ed196",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "aded0d293e7a4a738d179314",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "0b0a239a399a8b595c58dda6",
                                "_tpl": "5d2f213448f0355009199284",
                                "location": {
                                    "x": 9,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "29e99063eb6a694e80cc76e5",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "0b0a239a399a8b595c58dda6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "68f80e2cdecca570844c4268",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "location": {
                                    "x": 4,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "416092efdb32df6b348b06b8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "68f80e2cdecca570844c4268",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "889485faf4a8eefe0e2f6e60",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "x": 1,
                                    "y": 19,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b50d461ed500aa67296fa376",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "x": 9,
                                    "y": 18,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5d63a8aa351aa2e804cbd922",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "038dfef727c7c2f9478f2f62",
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
                                "_id": "9879db0aeabebc5133297b63",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 2,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876"
                            },
                            {
                                "_id": "026546daca1db1266066003a",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "9879db0aeabebc5133297b63",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "038dfef727c7c2f9478f2f62",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "9879db0aeabebc5133297b63",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "f49469df4018ba11913affa5",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "9879db0aeabebc5133297b63",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "91c05e405474250e14ea9abc",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f49469df4018ba11913affa5",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "b860f6e30000e7d860f31175",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "07b35d2a5c099875b428e8e9",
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
                                "_id": "08abe88235d2085b341d355b",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 3,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876"
                            },
                            {
                                "_id": "61455758cda0ebd629cbfcbc",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "08abe88235d2085b341d355b",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "07b35d2a5c099875b428e8e9",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "08abe88235d2085b341d355b",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "211189e2ad389ed04089171f",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "08abe88235d2085b341d355b",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "a158b60266bd9f69b5d5dd0f",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "211189e2ad389ed04089171f",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "f0703fc0a64e43d46e8537d9",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "038dfef727c7c2f9478f2f62",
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
                                "_id": "5c9757b6d5ba6a0241528413",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "07b35d2a5c099875b428e8e9",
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
                                "_id": "3209b3d419521def60fc4832",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "parentId": "e213f75af92223e633536897",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "100df2a513a8277c28d5d646",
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
                                    }
                                }
                            },
                            {
                                "_id": "14080f9ea1b26a2c360ddc8a",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "100df2a513a8277c28d5d646",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "74ad34290346d1e7ee2df355",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "14080f9ea1b26a2c360ddc8a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "709af244801a9652a06fd231",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "100df2a513a8277c28d5d646",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "8aa0f258bab6bcee072eef84",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "709af244801a9652a06fd231",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "77aa0f658711eaf41f4065b0",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "2bbc328a020d0d772b61a243",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "2e70bd4f641cd0fcf8c4514d",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "709af244801a9652a06fd231",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "0fdc972e8ebae62ce69644b6",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "709af244801a9652a06fd231",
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
                                "_id": "e87a6c4c1cd944a710082788",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "709af244801a9652a06fd231",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "2bbc328a020d0d772b61a243",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "709af244801a9652a06fd231",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "92cf5a8a59ad912e9b1c307e",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "100df2a513a8277c28d5d646",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "e78ce3b0838d9eb6dfc638d6",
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
                                    }
                                }
                            },
                            {
                                "_id": "104f856eb98d75c67a8a5cc9",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "e78ce3b0838d9eb6dfc638d6",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "0b96ef2322beeb7a4ec6ba69",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "104f856eb98d75c67a8a5cc9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "edae5e50a41575b7023379a8",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "e78ce3b0838d9eb6dfc638d6",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "fa0873b8e9614a2f4c8718fb",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "edae5e50a41575b7023379a8",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "2faf236deb9ead422860ac6a",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "e0e210cf829baaa580f7dfee",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "41b77484d73e274e0b22dd63",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "edae5e50a41575b7023379a8",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "5236502d0d9ba9a6881e38ae",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "edae5e50a41575b7023379a8",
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
                                "_id": "ee0552b1c0120fa29f3821d4",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "edae5e50a41575b7023379a8",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "e0e210cf829baaa580f7dfee",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "edae5e50a41575b7023379a8",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "7bd2d15da28720203d07bae9",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "e78ce3b0838d9eb6dfc638d6",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "9ab27880e8b0bd49a6b62009",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "dfaa624c8105fad04188ce22",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "1709b8d4c152e8a3b5633a53",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "parentId": "dfaa624c8105fad04188ce22",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "1b4c5a1695eb13cd70db034e",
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
                                "_id": "801edcd55a06a30dab688183",
                                "_tpl": "619bdfd4c9546643a67df6fa",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "slotId": "ArmBand"
                            },
                            {
                                "_id": "350827caeafd410f975c2c7e",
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
                                "_id": "f5b4b48157caa77ef035ab66",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "350827caeafd410f975c2c7e",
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
                                "_id": "b3a82b4f07f6db68e657503c",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "dc4cbdcc99210d764847096d",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "7812781b3bdad7dd42e5e645",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "3209b3d419521def60fc4832",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "63be22e6265eaefa2d500650",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "dc4cbdcc99210d764847096d",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "5406ae52cb7ad50ba70e16ba",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "3209b3d419521def60fc4832",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "276f807c496c29d1577309d7",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "df780746c74ddd2001091e5a",
                                "slotId": "main",
                                "location": {
                                    "x": 2,
                                    "y": 0,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "6800bd01e963fa7e2211632f",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "3209b3d419521def60fc4832",
                                "slotId": "cartridges",
                                "location": 2,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "e213f75af92223e633536897",
                                "_tpl": "6183afd850224f204c1da514",
                                "slotId": "hideout",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "62651640d53ee71d19693c12",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "slotId": "mod_pistol_grip",
                                "parentId": "e213f75af92223e633536897"
                            },
                            {
                                "_id": "a75f22b541bfb24b25061607",
                                "_tpl": "6165aeedfaa1272e431521e3",
                                "slotId": "mod_reciever",
                                "parentId": "e213f75af92223e633536897"
                            },
                            {
                                "_id": "5b164bdccdbac67e18e9fa48",
                                "_tpl": "618168b350224f204c1da4d8",
                                "slotId": "mod_barrel",
                                "parentId": "a75f22b541bfb24b25061607"
                            },
                            {
                                "_id": "16f5383603711ac427f157fe",
                                "_tpl": "5c878e9d2e2216000f201903",
                                "slotId": "mod_muzzle",
                                "parentId": "5b164bdccdbac67e18e9fa48"
                            },
                            {
                                "_id": "5d106f39025a8282cc03d6b3",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "a75f22b541bfb24b25061607"
                            },
                            {
                                "_id": "c41c065aa07df7fa60dc0ec8",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "a75f22b541bfb24b25061607"
                            },
                            {
                                "_id": "9b28b4c82cd61624195aab90",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "a75f22b541bfb24b25061607"
                            },
                            {
                                "_id": "85dc071d74194717b552cde0",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "a75f22b541bfb24b25061607"
                            },
                            {
                                "_id": "eaba58a7905feab4066a1013",
                                "_tpl": "61816734d8e3106d9806c1f3",
                                "slotId": "mod_stock",
                                "parentId": "e213f75af92223e633536897"
                            },
                            {
                                "_id": "2c1ea00a5cdfdff34767456a",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "eaba58a7905feab4066a1013"
                            },
                            {
                                "_id": "3e4ad6db16a7f5003f82b679",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "2c1ea00a5cdfdff34767456a"
                            },
                            {
                                "_id": "ff887b1ce40eccaab808d86c",
                                "_tpl": "61825d24d3a39d50044c13af",
                                "slotId": "mod_stock_002",
                                "parentId": "eaba58a7905feab4066a1013"
                            },
                            {
                                "_id": "1c5a75b57978cbf43e3fb589",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "e213f75af92223e633536897"
                            },
                            {
                                "_id": "940f28fb1c8687b3893653b9",
                                "_tpl": "6183afd850224f204c1da514",
                                "slotId": "FirstPrimaryWeapon",
                                "parentId": "06c3b775ba77bb5be97cafd1",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "c44107d2332e9d8cb9545324",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "slotId": "mod_pistol_grip",
                                "parentId": "940f28fb1c8687b3893653b9"
                            },
                            {
                                "_id": "6beec04c0151a59e16df58eb",
                                "_tpl": "6165aeedfaa1272e431521e3",
                                "slotId": "mod_reciever",
                                "parentId": "940f28fb1c8687b3893653b9"
                            },
                            {
                                "_id": "903a79cc9effe2a20320bac0",
                                "_tpl": "618168b350224f204c1da4d8",
                                "slotId": "mod_barrel",
                                "parentId": "6beec04c0151a59e16df58eb"
                            },
                            {
                                "_id": "bd217c162a3cb9307cdce18a",
                                "_tpl": "5c878e9d2e2216000f201903",
                                "slotId": "mod_muzzle",
                                "parentId": "903a79cc9effe2a20320bac0"
                            },
                            {
                                "_id": "badab1f654c80d0ecae2da71",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "6beec04c0151a59e16df58eb"
                            },
                            {
                                "_id": "132158bdc79cbaa0c02a5c14",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "6beec04c0151a59e16df58eb"
                            },
                            {
                                "_id": "06aebd7c33462dd532e12735",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "6beec04c0151a59e16df58eb"
                            },
                            {
                                "_id": "d9759c2ad049f2f0af2c2682",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "6beec04c0151a59e16df58eb"
                            },
                            {
                                "_id": "bc87f3ca0d4b6d999f15512f",
                                "_tpl": "61816734d8e3106d9806c1f3",
                                "slotId": "mod_stock",
                                "parentId": "940f28fb1c8687b3893653b9"
                            },
                            {
                                "_id": "12a96f3982e22055014efe9e",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "bc87f3ca0d4b6d999f15512f"
                            },
                            {
                                "_id": "36839e91b4e84f63207de85c",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "12a96f3982e22055014efe9e"
                            },
                            {
                                "_id": "b67f140ca8f60c6baa676a3a",
                                "_tpl": "61825d24d3a39d50044c13af",
                                "slotId": "mod_stock_002",
                                "parentId": "bc87f3ca0d4b6d999f15512f"
                            },
                            {
                                "_id": "4d18f96ba1d00b9bbd6dafdb",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "940f28fb1c8687b3893653b9"
                            },
                            {
                                "_id": "6639992d01001355e3e84bc1",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "663999b601001355e3f086f7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 6,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "663999be01001355e322b408",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "663999c201001355e32ed8d0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 7,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 25
                                }
                            },
                            {
                                "_id": "663999d601001355e3f79bdb",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 8,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 25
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

        this.logger.success("Profile 25: [Special Operations Forces '7' Tabi] enabled.");
    }
}