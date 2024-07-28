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

export class SOF7Base
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    
    public sof7bProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const profiles = this.db.templates.profiles;
        
        profiles["Special Operations Forces '7'"] =
        {
            "descriptionLocaleKey": "Same as EoD in 'soul' but in caliber 7.xx variation. As SOF5, Double money, Illumination, Lavatory and Workbench at Lv 1. Better ammo, weapons moded, and some skills up to Lv 25.",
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
                        "GameVersion": "edge_of_darkness",
                        "IsStreamerModeAvailable": true,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 2,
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
                        "equipment": "5fe49444ae6628187a2e77b8",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "5fe49444ae6628187a2e77b8",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "8312f84b5630d472a53cd383",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "9575e38efe82807a4b7b8ac2",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "bec17ebe7ef74f22761f22bf",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "8312f84b5630d472a53cd383",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "1f416b1e0e0cfa6384229727",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "9575e38efe82807a4b7b8ac2",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "f5dcc6e8d3e876f6e7704458",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "parentId": "9575e38efe82807a4b7b8ac2",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "6d78eafd4f9ab9d05d4b3344",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "parentId": "ad97c1039d1f4ac135728d58",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "df06e09e1fca750d697e4d49",
                                "_tpl": "5bffdc370db834001d23eca8",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "ed625f365bbda2271a78e9d9",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "60cf95ee15efb6c2e51f0250",
                                "_tpl": "603648ff5a45383c122086ac",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "f4f2a8deda8ad35e0271b3b4",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "60cf95ee15efb6c2e51f0250",
                                "slotId": "1"
                            },
                            {
                                "_id": "06dc8a700b64140845a2d7d2",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "f4f2a8deda8ad35e0271b3b4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "4840c34984c9a1df944b7712",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "60cf95ee15efb6c2e51f0250",
                                "slotId": "2"
                            },
                            {
                                "_id": "178a992b21fbfda31a1ef303",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "4840c34984c9a1df944b7712",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "3531685bb6aee220778628f7",
                                "_tpl": "59d6272486f77466146386ff",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "60cf95ee15efb6c2e51f0250",
                                "slotId": "3"
                            },
                            {
                                "_id": "a7702435e177f172e192885a",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "3531685bb6aee220778628f7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "ca12ac97b18756c1603f2c1c",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "60cf95ee15efb6c2e51f0250",
                                "slotId": "4"
                            },
                            {
                                "_id": "d3cdee79fd4ba06e855fc1bb",
                                "_tpl": "5857a8bc2459772bad15db29",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "2315d0a9e78d436cb4d9a722",
                                "_tpl": "5ca20d5986f774331e7c9602",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "b9dcef96158d6a318baca8c4",
                                "_tpl": "64b7af434b75259c590fa893",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 0
                                },
                                "parentId": "2315d0a9e78d436cb4d9a722",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 60
                                }
                            },
                            {
                                "_id": "03762e91d21272685bbc2589",
                                "_tpl": "59e0d99486f7744a32234762",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 1
                                },
                                "parentId": "2315d0a9e78d436cb4d9a722",
                                "slotId": "main",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "9a5dc6a399627724e83f8e31",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "2315d0a9e78d436cb4d9a722",
                                "slotId": "main"
                            },
                            {
                                "_id": "04036e7c6d91b97b6014bc82",
                                "_tpl": "590c5d4b86f774784e1b9c45",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "2315d0a9e78d436cb4d9a722",
                                "slotId": "main"
                            },
                            {
                                "_id": "81abb607fa802f4a504d4df7",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "3bca04ea31c57a0453afd340",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "81abb607fa802f4a504d4df7",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "3d9e78901564bf92708cf284",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "81abb607fa802f4a504d4df7",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "faba29536c495e11fe29693d",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "81abb607fa802f4a504d4df7",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "4b7ead0d2a3ff964c728d101",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "81abb607fa802f4a504d4df7",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "c5064102bf55dba6f9dda546",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "81abb607fa802f4a504d4df7",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "578a0954f5b04111aa577da4",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "81abb607fa802f4a504d4df7",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "c855d3a1ca4db6414ee23b71",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "9a44ec6883378a8de306d030",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c855d3a1ca4db6414ee23b71",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "fafdeb086a37abf1fd84b560",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c855d3a1ca4db6414ee23b71",
                                "slotId": "pocket2"
                            },
                            {
                                "_id": "0da49bb29447aad133c5ebbf",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "c855d3a1ca4db6414ee23b71",
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "3a0c73498944b54bc13cc0b0",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49444ae6628187a2e78b8",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "63f61167b1924601f05fd0aa",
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
                                "_id": "cf56aa38181bfb81bb6e1dba",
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
                                "_id": "637b2432434a1319f548a25c",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "cf56aa38181bfb81bb6e1dba",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "34b3acb86b9e2d34a53b2417",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "cf56aa38181bfb81bb6e1dba",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "03d033ee423f858db456e45a",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "cf56aa38181bfb81bb6e1dba",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "a96d04f32252baa03efa8dc4",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "cf56aa38181bfb81bb6e1dba",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "b155efe8d21440bcb7bcd362",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "cf56aa38181bfb81bb6e1dba",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "dc91d341d2c3f13e0877a088",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "cf56aa38181bfb81bb6e1dba",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "a85a36ce9dd9f99fdd35ab45",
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
                                "_id": "caa0e264d5efb1e25e472e50",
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
                                "_id": "dbc279c59562dba491c35f50",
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
                                "_id": "be804c5a7dbe29f18f7623d1",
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
                                "_id": "155649300e339b0cd54a5a65",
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
                                "_id": "9cfb9d935a8aa4f818c3cdcb",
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
                                "_id": "890fb2880dcf4cd04b2b363a",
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
                                "_id": "c45bdd9aa18174f701598db4",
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
                                "_id": "271f627a3130dd27f4a423d4",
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
                                "_id": "6eecb5c1065cd6e9b7d8114c",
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
                                "_id": "1e970be0e21e5672782b14c2",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6eecb5c1065cd6e9b7d8114c",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "d80838767211b8854f24e511",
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
                                "_id": "d06d2d077e5a47dbe26a4184",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "d80838767211b8854f24e511",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "410aea5b3ae12cdafcf9bb16",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "d80838767211b8854f24e511",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "874c9654baacdd9d0420f331",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "d80838767211b8854f24e511",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "e7327846b214e27f27bf4e04",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "d80838767211b8854f24e511",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "5d9dbbf40bc1f27d8d4042c5",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "d80838767211b8854f24e511",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "8d917d026f0b22cee1edc709",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "d80838767211b8854f24e511",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "f4fc460b29cc09802975f0cd",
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
                                "_id": "c10fed8bee6daa595f1f2db5",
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
                                "_id": "946875b62d6ff8e53e45428c",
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
                                "_id": "151ff573f8b2ace32df1fa3a",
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
                                "_id": "bf228606a4c6c9eabfab32b2",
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
                                "_id": "9ad173a570cb6ec04298137e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "bf228606a4c6c9eabfab32b2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "17c60fbc2b01b0516d5330ea",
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
                                "_id": "8e81da01528a2f7b8112c853",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "17c60fbc2b01b0516d5330ea",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "d84fb62a66bb4c178fe0db16",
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
                                "_id": "725a5f7f800603b4ddd8c930",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d84fb62a66bb4c178fe0db16",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "d8d33479cc5877f3157aede7",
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
                                "_id": "6979f58dd50b855a67ea3d04",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d8d33479cc5877f3157aede7",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "f6ce0ca36b71b33c4fa0ddb8",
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
                                "_id": "d240feba5d9e26df1eac8a27",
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
                                "_id": "29a9d4ef4f7560445641aa44",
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
                                "_id": "b1a0f5e50e680838ab92bd9c",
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
                                "_id": "7557028a19a250a70dd0c4a7",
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
                                "_id": "1aac34fb3409b74d1de607ab",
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
                                "_id": "9f448c60456b91cda878962d",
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
                                "_id": "a8f3e4f1f645630a8f127427",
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
                                "_id": "e29d171ee6fe0f0b59b8d5da",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a8f3e4f1f645630a8f127427",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "5494cc7bc5b7e4437a2b8cc6",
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
                                "_id": "81b79cc29e42880ff4f2ec42",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "5494cc7bc5b7e4437a2b8cc6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a4887fbabfd7d461d71ece31",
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
                                "_id": "1988674411e238701d8050a1",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a4887fbabfd7d461d71ece31",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "791decbdb4f16e0ea17e3856",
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
                                "_id": "981781179a73eb737b38b233",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "791decbdb4f16e0ea17e3856",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "4a16d8d962c4383c644170b3",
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
                                "_id": "ce5fac925b335377a59d7a86",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "4a16d8d962c4383c644170b3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "59d99f55966712fe6fc5fd6c",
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
                                "_id": "28e1772de92c314a23fa9d6a",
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
                                "_id": "f42719116d4be1522ee3af52",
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
                                "_id": "880a43728f486e4191b555a1",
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
                                "_id": "23623a279159f982587dff1a",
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
                                "_id": "5f767f91489c2129d8cca6f5",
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
                                "_id": "ece432f852fe6cfd05adb3ec",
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
                                "_id": "272967aac56763fe8f8d3208",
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
                                "_id": "0ad765b09af2e5567dc6998c",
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
                                "_id": "f858e3cd0c3b9b432b5ed486",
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
                                "_id": "5ac060aa585df71a87700c83",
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
                                "_id": "ed0ce654cb4be60b0de43d38",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "5ac060aa585df71a87700c83",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "f7443151432de30ddf179c9f",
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
                                "_id": "e8d35ff8d94338f4f40022ce",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "f7443151432de30ddf179c9f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "c05030a99363f71b34c67f16",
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
                                "_id": "4eb3c5d9303e41c38e5bc581",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "c05030a99363f71b34c67f16",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "cbd1d171ee9c94696c7ac807",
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
                                "_id": "9f610bb54d4d7fef784fdd60",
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
                                "_id": "19eeadbcf7c18c21291dca49",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "9f610bb54d4d7fef784fdd60",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "d62b1f97245f6263f5661d7a",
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
                                "_id": "4b1bb84882c054f677168b31",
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
                                "_id": "69a0e6c7de258e17a0599b22",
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
                                "_id": "541548a4077293359dff93f5",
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
                                "_id": "ac60e62fad5fde86536969fb",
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
                                "_id": "38d9265e10e1f9c5f8660edb",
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
                                "_id": "0771680d531aba628025d4ce",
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
                                "_id": "e734d8a94544e88943fa995b",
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
                                "_id": "1f192335946be68459daf62e",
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
                                "_id": "407e2071e595292d29818a4e",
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
                                "_id": "593268f26f1000159cff6478",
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
                                "_id": "f059a26b2d2b957d763fd6c5",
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
                                "_id": "f8e35476e2b94c4f2d9b6814",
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
                                "_id": "ae08f1922d3c88b5f87f7f3f",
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
                                "_id": "a13a08405b2e9b673fd067be",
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
                                "_id": "fb20223d45da64cd91d9848d",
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
                                "_id": "61d470aee7736d2bf223c971",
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
                                "_id": "a9c2702e941fe872f994d742",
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
                                "_id": "a3bb3e92d8b3d16727a8c53a",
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
                                "_id": "032e31e2ccb01c0a832f8cdc",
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
                                "_id": "d340ac49f1271a832a38cfde",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "032e31e2ccb01c0a832f8cdc",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "a80c71893da6d47a98a709bc",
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
                                "_id": "095274126d583f1ea9c4634b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a80c71893da6d47a98a709bc",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "df1e6a4ac8fc58cc8b9fd2b4",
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
                                "_id": "5f520d2b628dae3b9a9587af",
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
                                "_id": "709af3eda6f77a6862177cc9",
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
                                "_id": "1ff46728088d7ebd2ddfc999",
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
                                "_id": "5c3e1fb1e04515ca244a5e2c",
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
                                "_id": "ef527829f902d88ecdb4c9a1",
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
                                "_id": "bcdfdab8f9c25b8a0d29b405",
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
                                "_id": "91243950253abb75fd58cc2a",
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
                                "_id": "a23b68e85498eda4925d57b6",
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
                                "_id": "0860dedfa235cf27b9ee4325",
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
                                "_id": "e5b4d5b700e486c21705e527",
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
                                "_id": "829ca5bf1873591b90720559",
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
                                "_id": "a480b8e127c0c04b77a5c7e3",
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
                                "_id": "c3e7e38891826573c4f4e31f",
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
                                "_id": "e456246bc8dcc863af02a12f",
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
                                "_id": "31cfd99fe4143b995648a842",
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
                                "_id": "58e2c24dc3fe143f72197d18",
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
                                "_id": "d601062f328b59792ef2676c",
                                "_tpl": "65731b46cea9255e2102360a",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Soft_armor_front",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "664d76af383b80caae54cc2f",
                                "_tpl": "65731b4fcea9255e2102360e",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Soft_armor_back",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "9a057e0971ebfc8f258e1724",
                                "_tpl": "65731b576e709cddd001ec3f",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Soft_armor_left",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "b64296e4945d978d8c879839",
                                "_tpl": "65731b60ff6dc44a7d068c4a",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "soft_armor_right",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "9623eaaad0ee9348681f3fb6",
                                "_tpl": "65731b666e709cddd001ec43",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Collar",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "1dd51a97ac224e2b80e71fc9",
                                "_tpl": "65731b716e709cddd001ec47",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Groin",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "ccabbb54fb89d19a5c79e957",
                                "_tpl": "65731b6b6042b0f210020ef6",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Groin_back",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "20a19bde00e4689a489c38d2",
                                "_tpl": "656f664200d62bcd2e024077",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Front_plate",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "6014ec07be7800a5e9944327",
                                "_tpl": "654a4f8bc721968a4404ef18",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Left_side_plate",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "a638124360d63b53e62aafb0",
                                "_tpl": "654a4f8bc721968a4404ef18",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Right_side_plate",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "db7bfa40392696023b5d58da",
                                "_tpl": "657b2797c3dbcb01d60c35ea",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Back_plate",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "9c472a4401cd3f3e48838ee9",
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
                                "_id": "3dfa3286b8776fbe87048d35",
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
                                "_id": "8f58c1d5d1564c730f9954ae",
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
                                "_id": "67e4030f43445335c7f37e3c",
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
                                "_id": "68099fe5b1f85b13c9b118c3",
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
                                "_id": "79bcd1ecfb6868042a36c21c",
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
                                "_id": "b5926e2c27d06a69540fe31d",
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
                                "_id": "ccb9746b862469e2e447d2af",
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
                                "_id": "0fde9dbda45c5b0efd035a5e",
                                "_tpl": "657bb92fa1c61ee0c303631f",
                                "parentId": "ccb9746b862469e2e447d2af",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "151d69195aad80f40a565e16",
                                "_tpl": "657bb99db30eca976305117f",
                                "parentId": "ccb9746b862469e2e447d2af",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "aee62028e5b2290954139002",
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
                                "_id": "298d888e9e3cdd7a07c9c058",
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
                                "_id": "50d93e3b89860160b229ef30",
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
                                "_id": "699de9583004771f6234093f",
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
                                "_id": "7b2c07bec83525192e3905ff",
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
                                "_id": "e7e5c9a20f23913b3ba75e0a",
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
                                "_id": "47e550b325a15a6f3c29ce42",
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
                                "_id": "6c7bb7fd35b9ea21103d9c28",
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
                                "_id": "8ce598d1a211af4ef8c144fc",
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
                                "_id": "f07bb0ffd2772f42e62de22b",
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
                                "_id": "d2b2d3bceff1f69555b0f6c6",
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
                                "_id": "3d4b1ab188407f93034489a8",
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
                                "_id": "b11fdb65e28ec48d64ee0b67",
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
                                "_id": "927034889bcdc132d2d62a50",
                                "_tpl": "64afdcb83efdfea28601d041",
                                "parentId": "b11fdb65e28ec48d64ee0b67",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "981fb3c9057c62f2ee2d02cd",
                                "_tpl": "64afdcb83efdfea28601d041",
                                "parentId": "b11fdb65e28ec48d64ee0b67",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "731e6074cf0a85cf6642d0f6",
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
                                "_id": "69cabd0084b47eb8b06e86c3",
                                "_tpl": "6570f6e774d84423df065f21",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Soft_armor_front",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "8cdcb893876af485a0bfbadc",
                                "_tpl": "6570f71dd67d0309980a7af8",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Soft_armor_back",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "f626549f9628b62895a1bca3",
                                "_tpl": "6570f74774d84423df065f25",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Soft_armor_left",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "1c937210d52bfd9c560dd46b",
                                "_tpl": "6570f79c4c65ab77a6015121",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "soft_armor_right",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "3c13c7c5ae39e39eb5d41013",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Front_plate",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "fb314e841cdb178aed761c96",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Back_plate",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "02bae37000eba8621afd9192",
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
                                "_id": "16b19845851fa7e9c04ae867",
                                "_tpl": "657f8ec5f4c82973640b234c",
                                "parentId": "02bae37000eba8621afd9192",
                                "slotId": "Helmet_top",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "ffb46c8d96ae0797239cb742",
                                "_tpl": "657f8f10f4c82973640b2350",
                                "parentId": "02bae37000eba8621afd9192",
                                "slotId": "Helmet_back",
                                "upd": {
                                    "SpawnedInSession": true
                                }
                            },
                            {
                                "_id": "4ecf0c01b4733b79250bcd01",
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
                                "_id": "b649535ff87271453dfc5a60",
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
                                "_id": "44bf91569d05b99e9d689daf",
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
                                "_id": "67d829bc349f4c7deb3361d9",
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
                                "_id": "1fb41bbf771eab22be06bbab",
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
                                "_id": "77cf99433c1c3450048f6951",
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
                                "_id": "d33c0c8e7bdeda7bc0ea8bd3",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "77cf99433c1c3450048f6951",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "f681a70ff8f17d868f8a94b6",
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
                                "_id": "635dddebd0a5be79b2987b78",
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
                                "_id": "1419c964e56ac98b36386a33",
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
                                "_id": "1f38b32f90f4aa9dfe585de6",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "1419c964e56ac98b36386a33",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a8c6c01790b191ffa10a42c3",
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
                                "_id": "7a76820197599cddbe70563b",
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
                                "_id": "5918498399df34e65dd4eb28",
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
                                "_id": "a4fa5874362b375720d0f7c6",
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
                                "_id": "16947e61cde08f188e46c94a",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "a4fa5874362b375720d0f7c6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "e87bd59abbb140d7dc12245f",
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
                                "_id": "73f41c1910f0953054b8ba97",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "e87bd59abbb140d7dc12245f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "78923033c3bc45e3c096b770",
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
                                "_id": "35865460b2ece47fcf7f9b85",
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
                                "_id": "8edcb9a84b1e8bd962bd6082",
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
                                "_id": "3db19cfa7bc45482f759cbce",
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
                                "_id": "3b34eadad4177fc613e0e9fb",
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
                                "_id": "c6cd27f34a2c64f04d06742c",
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
                                "_id": "4a59b475f7d50c0fd4724cda",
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
                                "_id": "02a99b818a936ba06d77e2e2",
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
                                "_id": "b1ee12d2d472704d578d4e8c",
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
                                "_id": "230a364f2b4e357958bad02e",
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
                                "_id": "7c76db43c7fd99f4d5243051",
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
                                "_id": "d139cf88dc52e798d84d0f52",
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
                                "_id": "71edb023531e7040183de49b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d139cf88dc52e798d84d0f52",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "f808cd64c2e515837722c190",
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
                                "_id": "f2b90187bb1d73841c5fd740",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f808cd64c2e515837722c190",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "a076f2c5fa42e3748834a2a2",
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
                                "_id": "84454c3448dc43ff45434c2c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a076f2c5fa42e3748834a2a2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "a8c7520025c89ca4534a1b58",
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
                                "_id": "621456ed6c4eeff1ed579408",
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
                                "_id": "ccb05d980205dec98713d777",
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
                                "_id": "49fd937aacbbd54642f91ab6",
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
                                "_id": "a6cede16e1988d389b5fa66c",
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
                                "_id": "e0398714615d9ac661cc4840",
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
                                "_id": "b9f0718bf7d3071529802c6f",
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
                                "_id": "16018594d319f8499d687906",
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
                                "_id": "e9430d6949b77b8cf59d3fd0",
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
                                "_id": "a4560df2fa69cba1a98cdfdc",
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
                                "_id": "421750c6fbfb5f182482cf57",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "a4560df2fa69cba1a98cdfdc",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "95192da78601e0da6a660ece",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "a4560df2fa69cba1a98cdfdc",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "3c5d27639306e4f279d6ffb3",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "a4560df2fa69cba1a98cdfdc",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f74c68fe79f8b349f2fb5b6d",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "95192da78601e0da6a660ece",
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
                                "_id": "7d0046d9987c8bea20c00804",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "95192da78601e0da6a660ece",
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
                                "_id": "630055fb57baef0cca98f929",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "3c5d27639306e4f279d6ffb3",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "b1ee868d86c1ed95b6aded25",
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
                                "_id": "4a5f33bd4615fe876fc36a9b",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "b1ee868d86c1ed95b6aded25",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "92b7a9380bdb3ef09f050ec6",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "b1ee868d86c1ed95b6aded25",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "89eac6b9e75fb35b7407a8e2",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "92b7a9380bdb3ef09f050ec6",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "c2659f9fa458ee46d3ef4ca9",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "b1ee868d86c1ed95b6aded25",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "e7f70f1beaa8bda9de4cd45c",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "c2659f9fa458ee46d3ef4ca9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "19338581b9cf4407fca0447f",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "b1ee868d86c1ed95b6aded25",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "dd374f5ddd5ed6c7a007ed2f",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "b1ee868d86c1ed95b6aded25",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "9837ddf111916f0a247acef3",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "b1ee868d86c1ed95b6aded25",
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
                                "_id": "272b4a5451dc8b0ca73f5a7e",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "b1ee868d86c1ed95b6aded25",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "626d5f1d08edeb8275b334f3",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "272b4a5451dc8b0ca73f5a7e",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "771617776883901b4ac465a2",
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
                                "_id": "d18dac6a11044517eee14a25",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "771617776883901b4ac465a2",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "acf912abfeeb46068e7f872d",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "771617776883901b4ac465a2",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "50533a295a6bea68f8bcae53",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "771617776883901b4ac465a2",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "56ab5959f751c979a389b7be",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "acf912abfeeb46068e7f872d",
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
                                "_id": "498a667d3664627d64d37640",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "acf912abfeeb46068e7f872d",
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
                                "_id": "57c3d63517cfc6f252f4b82e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "50533a295a6bea68f8bcae53",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "3b36bc37348fbad5591b4b43",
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
                                "_id": "179b10be9fd57acae02aa9f8",
                                "_tpl": "602a95edda11d6478d5a06da",
                                "parentId": "3b36bc37348fbad5591b4b43",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "4d9f0afc5b7d78c6b5132aa6",
                                "_tpl": "60228924961b8d75ee233c32",
                                "parentId": "3b36bc37348fbad5591b4b43",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "da42f3214c1a856d3cee7e8d",
                                "_tpl": "602286df23506e50807090c6",
                                "parentId": "3b36bc37348fbad5591b4b43",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "27899d5104477a82f9db6f49",
                                "_tpl": "60229948cacb6b0506369e27",
                                "parentId": "4d9f0afc5b7d78c6b5132aa6",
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
                                "_id": "af1698955ee2fd10858b188c",
                                "_tpl": "60228a76d62c9b14ed777a66",
                                "parentId": "4d9f0afc5b7d78c6b5132aa6",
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
                                "_id": "543cf39481f7dd3fde7e1173",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "da42f3214c1a856d3cee7e8d",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 16
                                }
                            },
                            {
                                "_id": "fefafd11df89966cdb934ebd",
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
                                "_id": "72e11cd741892e2144b73614",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "fefafd11df89966cdb934ebd",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "973ee0f9e7e82ff5c71ac45c",
                                "_tpl": "5cf50fc5d7f00c056c53f83c",
                                "parentId": "fefafd11df89966cdb934ebd",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "063a01fc3da61bb54bf248aa",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "973ee0f9e7e82ff5c71ac45c",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "fd6935206ddf43f42a2356f5",
                                "_tpl": "5c0672ed0db834001b7353f3",
                                "parentId": "fefafd11df89966cdb934ebd",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "eec6b19a32aa672769657753",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "fd6935206ddf43f42a2356f5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "30739c8ecb09541aac662830",
                                "_tpl": "5998598e86f7740b3f498a86",
                                "parentId": "fefafd11df89966cdb934ebd",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "c7ad967dee43b66a55771659",
                                "_tpl": "59985a6c86f77414ec448d17",
                                "parentId": "fefafd11df89966cdb934ebd",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "0ed80acb4612d67f1c161f48",
                                "_tpl": "599860e986f7743bb57573a6",
                                "parentId": "fefafd11df89966cdb934ebd",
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
                                "_id": "1b6e96600640f46880f8851b",
                                "_tpl": "59ccd11386f77428f24a488f",
                                "parentId": "fefafd11df89966cdb934ebd",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "28a4e42b160641e57edcb798",
                                "_tpl": "5648b4534bdc2d3d1c8b4580",
                                "parentId": "1b6e96600640f46880f8851b",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "99c8d1ae83484a476e8fdd15",
                                "_tpl": "59c6633186f7740cf0493bb9",
                                "parentId": "4618dc78f837f52d59a942f1",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "70c3a2845b3ac2ac04ab4847",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "99c8d1ae83484a476e8fdd15",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "cf9869e9331fc7e9f2ba6ad0",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "4618dc78f837f52d59a942f1",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "f6fd41193837d3b10f919ed5",
                                "_tpl": "5d2c770c48f0354b4a07c100",
                                "parentId": "4618dc78f837f52d59a942f1",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "bf6a184299891f44dbf88b69",
                                "_tpl": "5fce16961f152d4312622bc9",
                                "parentId": "84fb33bbeceb136a4978f9ef",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "37fa2070d305783b70d0c3e9",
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
                                "_id": "5dbbee44fe06eca2aa3ae81d",
                                "_tpl": "5e87071478f43e51ca2de5e1",
                                "parentId": "37fa2070d305783b70d0c3e9",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "e2e490e9571777c60f303501",
                                "_tpl": "5e8708d4ae379e67d22e0102",
                                "parentId": "5dbbee44fe06eca2aa3ae81d",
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
                                "_id": "01380b250a7897bed6538010",
                                "_tpl": "5eea21647547d6330471b3c9",
                                "parentId": "37fa2070d305783b70d0c3e9",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "b71c3e618322ec1e9a6c8cae",
                                "_tpl": "5e87080c81c4ed43e83cefda",
                                "parentId": "37fa2070d305783b70d0c3e9",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "7f22d65cc7f7139f7b5976e6",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "b71c3e618322ec1e9a6c8cae",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "5a2898193a66475753bdc331",
                                "_tpl": "5e87116b81c4ed43e83cefdd",
                                "parentId": "37fa2070d305783b70d0c3e9",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "e3a3e5587f44471a52ba3d4e",
                                "_tpl": "5eeb2ff5ea4f8b73c827350b",
                                "parentId": "37fa2070d305783b70d0c3e9",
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
                                "_id": "7ea94a66ae42261d043c208c",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "37fa2070d305783b70d0c3e9",
                                "slotId": "patron_in_weapon"
                            },
                            {
                                "_id": "8185146f25b4cfc428e1630c",
                                "_tpl": "6087e663132d4d12c81fd96b",
                                "parentId": "66af5bdc231c1d5d00344a6f",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "3f63de9422d174c4fbc15659",
                                "_tpl": "5beec8b20db834001961942a",
                                "parentId": "66af5bdc231c1d5d00344a6f",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "b94bee672a2f1432dd369c06",
                                "_tpl": "5fbbaa86f9986c4cff3fe5f6",
                                "parentId": "3f63de9422d174c4fbc15659",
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
                                "_id": "94476cf481c8add3b02a21e6",
                                "_tpl": "619bdd8886e01e16f839a99c",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "8cc6e6834366a6d1a7e4dae5",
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
                                "_id": "3f9b571a7c537ce3f028b326",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "8cc6e6834366a6d1a7e4dae5",
                                "slotId": "mod_scope_000",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "66af5bdc231c1d5d00344a6f",
                                "_tpl": "5ac66d2e5acfc43b321d4b53",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 25,
                                    "r": "Vertical",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "4618dc78f837f52d59a942f1",
                                "_tpl": "5a0ec13bfcdbcb00165aa685",
                                "parentId": "5fe49444ae6628187a2e78b8",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 16,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "9575e38efe82807a4b7b8ac2",
                                "_tpl": "5a0ec13bfcdbcb00165aa685",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "FirstPrimaryWeapon",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "84fb33bbeceb136a4978f9ef",
                                "_tpl": "5cf518cfd7f00c065b422214",
                                "parentId": "4618dc78f837f52d59a942f1",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "ad97c1039d1f4ac135728d58",
                                "_tpl": "5cf518cfd7f00c065b422214",
                                "parentId": "9575e38efe82807a4b7b8ac2",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2b1b87afe326282c7d67963e",
                                "_tpl": "5cc9ad73d7f00c000e2579d4",
                                "parentId": "66af5bdc231c1d5d00344a6f",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "4fbc7008b656a4152b713f93",
                                "_tpl": "5f633f68f5750b524b45f112",
                                "parentId": "9575e38efe82807a4b7b8ac2",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "8720e29324d7ced8bf298cf3",
                                "_tpl": "5f633f68f5750b524b45f112",
                                "parentId": "4618dc78f837f52d59a942f1",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "b8ba02aca96b34e78eedd0d5",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "9575e38efe82807a4b7b8ac2",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "3d3c9a91e72bdcac60722e39",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "4618dc78f837f52d59a942f1",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "0dc0a022146ee8722d7b56ed",
                                "_tpl": "59d6272486f77466146386ff",
                                "parentId": "66af5bdc231c1d5d00344a6f",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "3ba1c4439bfc2a99dea26cea",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "0dc0a022146ee8722d7b56ed",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "92c6342088fc00fc2c5ef33a",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "3d3c9a91e72bdcac60722e39",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "65c6324a01000001c268da48",
                                "_tpl": "64b7af434b75259c590fa893",
                                "parentId": "b8ba02aca96b34e78eedd0d5",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "49ce50980bb6f6a34cf58eef",
                                "_tpl": "5d2c772c48f0355d95672c25",
                                "parentId": "66af5bdc231c1d5d00344a6f",
                                "slotId": "mod_reciever",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "cd2fa3d8b068aef33312f16a",
                                "_tpl": "59d64ec286f774171d1e0a42",
                                "parentId": "66af5bdc231c1d5d00344a6f",
                                "slotId": "mod_gas_block",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "91c45505d93075bba491996c",
                                "_tpl": "5cf4e3f3d7f00c06595bc7f0",
                                "parentId": "cd2fa3d8b068aef33312f16a",
                                "slotId": "mod_handguard",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2af4399c98c0c7da5e0cbb7b",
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
                                "_id": "70bd2de43b7214e18b5d2e60",
                                "_tpl": "5888988e24597752fe43a6fa",
                                "parentId": "2af4399c98c0c7da5e0cbb7b",
                                "slotId": "mod_magazine",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f828051b9f259cbbf53b86a5",
                                "_tpl": "5888956924597752983e182d",
                                "parentId": "2af4399c98c0c7da5e0cbb7b",
                                "slotId": "mod_barrel",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "164241ce31e9076b7f0fa921",
                                "_tpl": "57c55f172459772d27602381",
                                "parentId": "2af4399c98c0c7da5e0cbb7b",
                                "slotId": "mod_pistol_grip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "0d07c2deb07af2a961f33546",
                                "_tpl": "58889d0c2459775bc215d981",
                                "parentId": "2af4399c98c0c7da5e0cbb7b",
                                "slotId": "mod_stock",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f75bb3f2872d65ed33febcfd",
                                "_tpl": "5888996c24597754281f9419",
                                "parentId": "f828051b9f259cbbf53b86a5",
                                "slotId": "mod_muzzle",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "7cbef22ab2994c2bb550381d",
                                "_tpl": "5888976c24597754281f93f5",
                                "parentId": "f828051b9f259cbbf53b86a5",
                                "slotId": "mod_handguard",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "ce47db7aa26e1dec8f36b7ae",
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
                                "_id": "56d39b47c24aacc8444cd3ed",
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
                                "_id": "c9f85a85d99719950d47c011",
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
                                "_id": "3f0c353ae88c8127c5a86d7b",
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
                                "_id": "dda07e22e4854e17c71cb2f8",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "70bd2de43b7214e18b5d2e60",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "6ad5b9b232fe2cbf34e5f112",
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
                                "_id": "d7038caf3d12205760575ec0",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "c9f85a85d99719950d47c011",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "65c6333001000001c20501e6",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "56d39b47c24aacc8444cd3ed",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "65c633c501000001c2497b37",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "3f0c353ae88c8127c5a86d7b",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "65c633c701000001c2f02104",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "ce47db7aa26e1dec8f36b7ae",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 10
                                }
                            },
                            {
                                "_id": "65c6342f01000001c299d8df",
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
                                "Progress": 5090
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
                                "Progress": 2500
                            },
                            {
                                "Id": "HeavyVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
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
                                "Progress": 4950
                            },
                            {
                                "Id": "HideoutManagement",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 4950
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
                        "default": 0.2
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
                        "GameVersion": "edge_of_darkness",
                        "IsStreamerModeAvailable": true,
                        "LastTimePlayedAsSavage": 0,
                        "Level": 1,
                        "LowerNickname": "__REPLACEME__",
                        "MemberCategory": 2,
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
                        "equipment": "8fa5d2073098f3402c6874ba",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
                        "items": [
                            {
                                "_id": "8fa5d2073098f3402c6874ba",
                                "_tpl": "55d7217a4bdc2d86028b456d"
                            },
                            {
                                "_id": "fba63d0fe6beb0c0db3e041a",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "parentId": "0225012357745586035bfbbe",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "378a6e5120399f772e2b388d",
                                "_tpl": "54491bb74bdc2d09088b4567",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "729df20f71e410bd8b64975a",
                                "_tpl": "572b7fa524597762b747ce82",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "FaceCover"
                            },
                            {
                                "_id": "aa5d9bbb81f518c55e970756",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "Headwear"
                            },
                            {
                                "_id": "82532536c0ca7903dd357e05",
                                "_tpl": "5ab8dab586f77441cd04f2a2",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "TacticalVest"
                            },
                            {
                                "_id": "85288dabf584f648d4658647",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "82532536c0ca7903dd357e05",
                                "slotId": "1"
                            },
                            {
                                "_id": "94568a158b968b93c07e1601",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "85288dabf584f648d4658647",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "61949c1624cb362a37f4f8d0",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "82532536c0ca7903dd357e05",
                                "slotId": "2"
                            },
                            {
                                "_id": "3b3b43083196a6a52c575e20",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "61949c1624cb362a37f4f8d0",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "c7adb1f13a20fc0dd6d0019f",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "82532536c0ca7903dd357e05",
                                "slotId": "3"
                            },
                            {
                                "_id": "6b78e5329fe1cefadbe6e912",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "c7adb1f13a20fc0dd6d0019f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "697921334bb86f1c64d7e6d9",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "82532536c0ca7903dd357e05",
                                "slotId": "4"
                            },
                            {
                                "_id": "bb16e147e7e2312b79e07e28",
                                "_tpl": "5857a8bc2459772bad15db29",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "SecuredContainer"
                            },
                            {
                                "_id": "3391c0d1577cda14ddab65e9",
                                "_tpl": "5e9dcf5986f7746c417435b3",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "Backpack"
                            },
                            {
                                "_id": "659bbcc264fe2abec980d6f1",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "3391c0d1577cda14ddab65e9",
                                "slotId": "main"
                            },
                            {
                                "_id": "4e13a2d8af2b830109799682",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 0
                                },
                                "parentId": "3391c0d1577cda14ddab65e9",
                                "slotId": "main"
                            },
                            {
                                "_id": "c333c3fa559610affc12b0cb",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "ef77503624aa5a012ad9e193",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "c333c3fa559610affc12b0cb",
                                "slotId": "Soft_armor_front"
                            },
                            {
                                "_id": "80ae14c20c40c7ba0ff7a8d8",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "c333c3fa559610affc12b0cb",
                                "slotId": "Soft_armor_back"
                            },
                            {
                                "_id": "f0e526f1daaa53340711dd79",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "c333c3fa559610affc12b0cb",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "c3b66dd49fa262a6d3035202",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "c333c3fa559610affc12b0cb",
                                "slotId": "Back_plate"
                            },
                            {
                                "_id": "36b37a69ed8815b04e4b5b46",
                                "_tpl": "627a4e6b255f7527fb05a0f6",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "Pockets"
                            },
                            {
                                "_id": "4af7ecf6808fb628efc20d9b",
                                "_tpl": "544fb3364bdc2d34748b456a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "36b37a69ed8815b04e4b5b46",
                                "slotId": "pocket1"
                            },
                            {
                                "_id": "d1e193fa13ae0ee31530da12",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "36b37a69ed8815b04e4b5b46",
                                "slotId": "pocket2"
                            },
                            {
                                "_id": "fac4743ff249b1e3ecf0fa5e",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 0
                                },
                                "parentId": "36b37a69ed8815b04e4b5b46",
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "3ee2e0133d6406ea8e40933c",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504876",
                                "_tpl": "5811ce772459770e9e5f9532"
                            },
                            {
                                "_id": "3adb7e13377c634af39e1f86",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "65ac98b6fbd4956a5d133562",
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
                                "_id": "65a6f3681ad11d986f704a5e",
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
                                "_id": "76d4fb508baebff88b34c206",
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
                                "_id": "db9fdb7bbe5fc98ee0f5c24e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "76d4fb508baebff88b34c206",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "4346575664069135d3a906e5",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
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
                                "_id": "a5af7b47f7c929b6627b760f",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "4346575664069135d3a906e5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "cd5c08a15ef63bd4bc973e8c",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "x": 8,
                                    "y": 16,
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
                                "_id": "c27608c6ccd484567b9067fe",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 9,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "36a9e6b83a04c07ba54a603e",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b284291e5b6765341bbb1064",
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
                                "_id": "1d6169f7c05927c0e861d786",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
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
                                "_id": "153de948eaec9c61ff35529c",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "1d6169f7c05927c0e861d786",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "1af9f28861603466962fad88",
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
                                "_id": "61d8500dbce8aff3b7b4cede",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "65e7fc9d58ae4b1a9f65becb",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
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
                                "_id": "e500bdcefb8ab027602b7384",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "65e7fc9d58ae4b1a9f65becb",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "b4340f090a8165bd20862bb6",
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
                                "_id": "b52beda1e810eb81296151e2",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "x": 9,
                                    "y": 16,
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
                                "_id": "e673a94118e86413ba6e72a5",
                                "_tpl": "590c661e86f7741e566b646a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "21e6ea985bd9c7423de05483",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "641c33359da9bd24fb4f9315",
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
                                "_id": "574f57ad20ae1609e5390f7f",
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
                                "_id": "5acbde19cbc8050f4b704c1d",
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
                                "_id": "da6614c430366562689e1051",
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
                                "_id": "5954e8c63f6aca8c58d5d183",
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
                                "_id": "ef76e98dea90acc7f09c2248",
                                "_tpl": "590c5f0d86f77413997acfab",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "79a9a78c574a3df548f1d455",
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
                                "_id": "81946460d5a7b1bb345355c2",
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
                                "_id": "d571275fdc3e22ad895dcc79",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "81946460d5a7b1bb345355c2",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "03157c32cdbdd95e65e1eaee",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "81946460d5a7b1bb345355c2",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "c11a4ba7e280b95f93a658af",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "81946460d5a7b1bb345355c2",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "90a5916f46b89e21a7544db2",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "81946460d5a7b1bb345355c2",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "f86a04c8e4d0c0e5947e9b9e",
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
                                "_id": "8a70d5cdf57bc298653c2888",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "312616d1ebb70a8c9c259f13",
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
                                "_id": "b0c5a4c32a70c93e68873318",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "312616d1ebb70a8c9c259f13",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "c087b0fac0aa575d4be84e90",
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
                                "_id": "273a926f4a47b2221cbaa739",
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
                                "_id": "da3224b4a037c054e3a2c3dd",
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
                                "_id": "fa26ef2d9b1d0e1b78813bb5",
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
                                "_id": "608d575532ac809619ef610d",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "fa26ef2d9b1d0e1b78813bb5",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "824862c5840a592932df11ae",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "fa26ef2d9b1d0e1b78813bb5",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "9139467864a0a74b2aa66efa",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "fa26ef2d9b1d0e1b78813bb5",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "7b447750ce118785691567b0",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "fa26ef2d9b1d0e1b78813bb5",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "2ba13e36e91f0fa195814e59",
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
                                "_id": "92e7549bfbb71ff77bff7692",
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
                                "_id": "b255e8f1d5b64357ced3383e",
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
                                "_id": "bebec743710d3aa188dea5a3",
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
                                "_id": "9eac62299378821346572e61",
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
                                "_id": "91f45d517f417a456aa860db",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3d0f78e9b8e58828fa6419b1",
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
                                "_id": "47416994de58911b09568876",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "3d0f78e9b8e58828fa6419b1",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "1654e9873f6c6be4ea7ad132",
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
                                "_id": "f3d544ee2ab1703f4b713e64",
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
                                "_id": "79cd5e0398bfe1b2c2226579",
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
                                "_id": "404e1e756387382d6c8281d3",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "388f0663d1985ed0c7caca74",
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
                                "_id": "beee381ce2cc6af9486520f1",
                                "_tpl": "5751a25924597722c463c472",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1d37a748cbb2ca0678ca36f9",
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
                                "_id": "34e6782addbe37281efccc26",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1d37a748cbb2ca0678ca36f9",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "f88008f9d614f17bf9ac0fc8",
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
                                "_id": "a71759971ba5d98a21b7d4ff",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "f88008f9d614f17bf9ac0fc8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "1a386bcd507ae76c5d82bfbf",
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
                                "_id": "2c3d3b3c85a2fbbb978ca11b",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1a386bcd507ae76c5d82bfbf",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "d63e0eef319537a800ed7015",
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
                                "_id": "964bbb3ecd92decbde6770e0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d63e0eef319537a800ed7015",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "6ec0839a8a7531a8c31ec0c8",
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
                                "_id": "1b5c8ff52df2ffb19616fc90",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6ec0839a8a7531a8c31ec0c8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "455bf9f5edbfa52d97af4348",
                                "_tpl": "5751a89d24597722aa0e8db0",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "91151482c5519ca12e5e24ac",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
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
                                "_id": "11e5ec6971b54a7bb58b086d",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "91151482c5519ca12e5e24ac",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "9745c3902988a0d984e81483",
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
                                "_id": "b237685ee27b19a994ec6668",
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
                                "_id": "2401b195cc36f9818d865a8c",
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
                                "_id": "aa97ce2364998f65d551b78b",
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
                                "_id": "8e2b591246403768a24274e4",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "02589325c817b2fa9db9fd7a",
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
                                "_id": "c04c6edd5d8a3cd1c93348b2",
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
                                "_id": "0ffd5860ffe671917de9a4fc",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "c04c6edd5d8a3cd1c93348b2",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "6254983374cf5641c1ef956f",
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
                                "_id": "86febf016af66c572637c200",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6254983374cf5641c1ef956f",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "202d986361e78b4267dd2f56",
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
                                "_id": "67b732adc0e841c98763e838",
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
                                "_id": "110ba995ae8c65e5945020e7",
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
                                "_id": "421c5f773d779cc4ae04ac3a",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6cfd9be80775d68b129b8dbd",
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
                                "_id": "29b50a560b0ba60538c32794",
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
                                "_id": "7d51bf12c926a65b5cae28dc",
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
                                "_id": "5ea37ce45d9d2ffb5b318bd5",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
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
                                "_id": "1947616a6e961cc8a6f06242",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5ea37ce45d9d2ffb5b318bd5",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "62128e2c60b7053e0affab14",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4fd0d243baf7dc6fb3055815",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "73d77f193805a1827b5425b6",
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
                                "_id": "8c58dd253e28ed24de5a91a0",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "73d77f193805a1827b5425b6",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "a6e5e75694824eec452ac649",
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
                                "_id": "752dcb35a135719889e6cca7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "a6e5e75694824eec452ac649",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "7874b0956ecb223c13591969",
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
                                "_id": "6d14d3a8c23a6250ac08fe79",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "7874b0956ecb223c13591969",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "2de9422438547265857c2a80",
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
                                "_id": "2274331e2ad44910d6274a8e",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "2de9422438547265857c2a80",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "449d6be3c4858c2d27fe4dff",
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
                                "_id": "79c426f7c2dcd1e21ce66a56",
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
                                "_id": "a45f420d9dc0dca9f7bcd1d2",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "17de169c97c76e0039333043",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 28
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "53602ad941e8e336b84d0bec",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "b06cfdbd304c5476e02ab970",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 27
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4c40c0636e13008c65733368",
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
                                "_id": "b630089b0354bf5f48b4f7f4",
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
                                "_id": "6953268848cb58092f315297",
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
                                "_id": "c23abace802c9953ac48c1dd",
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
                                "_id": "737b6a4ecc05f6086e0c5b3e",
                                "_tpl": "590c678286f77426c9660122",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 31
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c4e63e6460f8a72a00ae8658",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 1,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f6dbd5669ee4ac53dd29e7ee",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "59f1d367c86242c8cfa77fa0",
                                "_tpl": "63737f448b28897f2802b874",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d26f6d77cdc6b68dc05c7fed",
                                "_tpl": "656fae5f7c2d57afe200c0d7",
                                "parentId": "59f1d367c86242c8cfa77fa0",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "3cf3d6076340f7fb9ef26fad",
                                "_tpl": "656fae5f7c2d57afe200c0d7",
                                "parentId": "59f1d367c86242c8cfa77fa0",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "7029c5f64ec412acbdae5068",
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
                                "_id": "440ca8ac6f7f520f9e29f89e",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "0123e3e0d9a620f7f4a4f2b4",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3e42ac11d19e39e8ddcd7620",
                                "_tpl": "5af0454c86f7746bf20992e8",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 33
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "90d305161fbd7963d6059c9a",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "4caf2f4f6f40c479260cb624",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "570c24731b44c2f860df20a4",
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
                                "_id": "67f057ed3f3993d338578720",
                                "_tpl": "618b9643526131765025ab35",
                                "parentId": "041026d5d0c800df66bd078f",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "2687af63dd9b5b85409a5994",
                                "_tpl": "618b9671d14d6d5ab879c5ea",
                                "parentId": "67f057ed3f3993d338578720",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "4852d557b11893fd3c7842f7",
                                "_tpl": "5a37cb10c4a282329a73b4e7",
                                "parentId": "67f057ed3f3993d338578720",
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
                                "_id": "3a8e90091b40729ae9307c62",
                                "_tpl": "61bca7cda0eae612383adf57",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5114cd496705020ac5851eef",
                                "_tpl": "657bbcc9a1c61ee0c3036327",
                                "parentId": "3a8e90091b40729ae9307c62",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "e3c22e0cd75df58e1fde92bc",
                                "_tpl": "657bbcffbbd440df880b2dd5",
                                "parentId": "3a8e90091b40729ae9307c62",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "cda50a213f81f55f07d27b0f",
                                "_tpl": "5c17a7ed2e2216152142459c",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 2,
                                    "y": 20
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "9b21f498c5ad69bbc53f4930",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "cda50a213f81f55f07d27b0f",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "47ae46ea6e0d96a8d01f5e96",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "cda50a213f81f55f07d27b0f",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "7a328e498958773096b70aeb",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7d7d04f69d060cfde788bcb7",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 34
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d5b3f96fd771edc6f9b78fc5",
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
                                "_id": "0e0c5fb471bd5b92200593cb",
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
                                "_id": "2f9b584ab5db64e210815700",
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
                                "_id": "58beacc50c01fa946e317f65",
                                "_tpl": "5a3501acc4a282000d72293a",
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
                                "_id": "671ca9ed7ded85675bdfe061",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "58beacc50c01fa946e317f65",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "8dc820ff90611e1c53cf883b",
                                "_tpl": "5d1b371186f774253763a656",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6bcf5dc06c860495355cf574",
                                "_tpl": "5d1b36a186f7742523398433",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "fd70b38cbd7cfb5cfbfeb545",
                                "_tpl": "544fb45d4bdc2dee738b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "29c9d1cc10df4fa63f895535",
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
                                "_id": "45cb1cb7dacd1e44e3160321",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "bb949a37b1b6d91151491de7",
                                "_tpl": "5d02778e86f774203e7dedbe",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c65cf17746bb27a419136a5f",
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
                                "_id": "9b5a626fdba1917b34d04ec3",
                                "_tpl": "57cd379a24597778e7682ecf",
                                "location": {
                                    "isSearched": true,
                                    "r": 1,
                                    "x": 0,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "1665c122ed944581013ddfa7",
                                "_tpl": "544a5caa4bdc2d1a388b4568",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 22
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "ff93532787c8b11e1be73bbd",
                                "_tpl": "6570e83223c1f638ef0b0ede",
                                "parentId": "1665c122ed944581013ddfa7",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "5cc0bb19c3d71deb912b33b1",
                                "_tpl": "6570e87c23c1f638ef0b0ee2",
                                "parentId": "1665c122ed944581013ddfa7",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "59c1d693ad9c9445be5f23bd",
                                "_tpl": "6570e90b3a5689d85f08db97",
                                "parentId": "1665c122ed944581013ddfa7",
                                "slotId": "Groin",
                                "upd": {}
                            },
                            {
                                "_id": "e9ce6b8297494ca88ac73a1b",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "1665c122ed944581013ddfa7",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "f855bd43883daccb94526a13",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "1665c122ed944581013ddfa7",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "a2c9b87bd498d324f29de439",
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
                                "_id": "fb65f9caf9cb65c4a80a394f",
                                "_tpl": "6572fc809a866b80ab07eb59",
                                "parentId": "a2c9b87bd498d324f29de439",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "3530a8e79c49c3b503e01c7f",
                                "_tpl": "6572fc8c9a866b80ab07eb5d",
                                "parentId": "a2c9b87bd498d324f29de439",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "7f6752c91f83ffe1362e729c",
                                "_tpl": "6572fc989a866b80ab07eb61",
                                "parentId": "a2c9b87bd498d324f29de439",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "404ab4289496e0a19bc9eb56",
                                "_tpl": "6572fca39a866b80ab07eb65",
                                "parentId": "a2c9b87bd498d324f29de439",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "24e6fa55280bb55d5293d5b6",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "a2c9b87bd498d324f29de439",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "094a7197b046efe47ba17e88",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "a2c9b87bd498d324f29de439",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "2ddd0e05de70f6c7c3506fca",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5965d7da472c313ccc2226d4",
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
                                "_id": "21aad02dd2a4d9bdb6e4f5f8",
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
                                "_id": "97fef8c5a03be87b45f639b8",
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
                                "_id": "338b1dc519f74f0152336b5c",
                                "_tpl": "590c657e86f77412b013051d",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 0,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "7e4eb8c681649b32879587fc",
                                "_tpl": "5b40e2bc5acfc40016388216",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 17
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "327a02eee0da7d9c57e80eee",
                                "_tpl": "657112234269e9a568089eac",
                                "parentId": "7e4eb8c681649b32879587fc",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "8ff421c47c18cd8fc6574785",
                                "_tpl": "657112a4818110db4600aa66",
                                "parentId": "7e4eb8c681649b32879587fc",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "729d746e737990170e954d63",
                                "_tpl": "657112ce22996eaf110881fb",
                                "parentId": "7e4eb8c681649b32879587fc",
                                "slotId": "Helmet_ears",
                                "upd": {}
                            },
                            {
                                "_id": "fdd39dd3b123b3010a669d9a",
                                "_tpl": "5a3501acc4a282000d72293a",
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
                                "_id": "a1e7805d9a78923512d6cc90",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "fdd39dd3b123b3010a669d9a",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a6ff68b10e354401db0a8d7c",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "86e862e09abc046a7a6a90e6",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 4,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cae0170ec21df0fd4f0e870d",
                                "_tpl": "60098ad7c2240c0fe85c570a",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 35
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "2a9da6ffc2c0b616d2014dea",
                                "_tpl": "5a3501acc4a282000d72293a",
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
                                "_id": "fe08eae55fed6a24a69f28e2",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "2a9da6ffc2c0b616d2014dea",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 30
                                }
                            },
                            {
                                "_id": "a95140d11c8afe52c8b7f9c6",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 7,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "13cb91fe5b8a01922aaebfe1",
                                "_tpl": "5e8488fa988a8701445df1e4",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 36
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c5c89fdc85f3dfdb2bfe3a30",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "8efb0590d7179aebbbf1040e",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 26
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "36c9827ab98e65a997f41af2",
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
                                "_id": "4d161a6250e3a174c6ded27c",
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
                                "_id": "b514f0e85a631d9fae42498f",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 5,
                                    "y": 25
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 40
                                }
                            },
                            {
                                "_id": "2b3132f15496ad10aaa171f2",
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
                                    "StackObjectsCount": 1000
                                }
                            },
                            {
                                "_id": "3619f5d52c865f6a88b924a5",
                                "_tpl": "5e8f3423fd7471236e6e3b64",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 6,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "045119158630be929d71c1c2",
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
                                "_id": "3e3917a18761db36b9a97f87",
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
                                "_id": "f28dee7632e02bb2a27906d7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "3e3917a18761db36b9a97f87",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "b8d58fbce2c4eee7b38bd290",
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
                                "_id": "600b52a5904d163e43676e63",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "b8d58fbce2c4eee7b38bd290",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "54a4f5451dfbb4de59d742bb",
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
                                "_id": "09708e172dd0f3f971c889e4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "54a4f5451dfbb4de59d742bb",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "374c41d7406c7bbf2a428174",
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
                                "_id": "1330d8f02fb856ad1c929234",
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
                                "_id": "35421270f9f80c84064febbb",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 38
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "6a2b06e0f81a636c2b39aa48",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 37
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "eb8a73040c60ae3bf8af6e67",
                                "_tpl": "5e2af47786f7746d404f3aaa",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 3,
                                    "y": 39
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c2a672cd4a7a4c2767a61419",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "location": {
                                    "x": 1,
                                    "y": 39,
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
                                "_id": "32974ad6be4e52b85752d86e",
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
                                "_id": "a55e8bf9cdcb183e674a32c1",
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
                                "_id": "e91d2a7ebddcba035496bb08",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 8,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "213f3371c7c32b7b8725465e",
                                "_tpl": "57347da92459774491567cf5",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 29
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "5a62413cb32566e68d6be7dc",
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
                                "_id": "168a5076e75f32ebb19db12d",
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
                                "_id": "7aa3d8894891f56abb07cfab",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "168a5076e75f32ebb19db12d",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "f5048909cd6514dab814b8d6",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "168a5076e75f32ebb19db12d",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "d666c966f7cf4aa4370de171",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "168a5076e75f32ebb19db12d",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "4e14abe73634b26436a94fe6",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d666c966f7cf4aa4370de171",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "54d0ecc6b189c8ea5b792026",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "f5048909cd6514dab814b8d6",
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
                                "_id": "b4279ec725b37e3d18130795",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "1809b6ae036c6c7d91e4ef96",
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
                                "_id": "1f3e864e7b92bb8980ca44eb",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 4,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876"
                            },
                            {
                                "_id": "e83fba23d44d4b90b0ec9a5a",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "1f3e864e7b92bb8980ca44eb",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "1809b6ae036c6c7d91e4ef96",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "1f3e864e7b92bb8980ca44eb",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "6ba6d1bb391476a089b4add7",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "1f3e864e7b92bb8980ca44eb",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "e4b88819d143fcd2785ceef4",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "6ba6d1bb391476a089b4add7",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "fa783db8b6e1d325ca7c5db9",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "edc637e5a1196b061e5d9bb0",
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
                                "_id": "24a94e0e2e3b7fbdd5d8f9c5",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "f5048909cd6514dab814b8d6",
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
                                "_id": "b1bf3969d1cfb52dd8a63bf8",
                                "_tpl": "5a7ae0c351dfba0017554310",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 5,
                                    "r": "Horizontal",
                                    "isSearched": true
                                },
                                "parentId": "5fe49a0e2694b0755a504876"
                            },
                            {
                                "_id": "7651610c842d2f70119978f1",
                                "_tpl": "5a6b5f868dc32e000a311389",
                                "parentId": "b1bf3969d1cfb52dd8a63bf8",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "edc637e5a1196b061e5d9bb0",
                                "_tpl": "5a6f5e048dc32e00094b97da",
                                "parentId": "b1bf3969d1cfb52dd8a63bf8",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "1603b6aa2d513b3e15f6fb8e",
                                "_tpl": "5a718b548dc32e000d46d262",
                                "parentId": "b1bf3969d1cfb52dd8a63bf8",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "0b7d3674de04740c235a5fb8",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "1603b6aa2d513b3e15f6fb8e",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 17
                                }
                            },
                            {
                                "_id": "607a676fab205fdb90103934",
                                "_tpl": "5a6f5d528dc32e00094b97d9",
                                "parentId": "1809b6ae036c6c7d91e4ef96",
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
                                "_id": "706b9fa7ccd40096d7180e30",
                                "_tpl": "5a6f58f68dc32e000a311390",
                                "parentId": "edc637e5a1196b061e5d9bb0",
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
                                "_id": "6f42c5d3e9127ea0d12632e5",
                                "_tpl": "6183d53f1cb55961fa0fdcda",
                                "parentId": "0225012356333127473d4e24",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "f705f4d0a822ccecb5087248",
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
                                "_id": "d4e18ad219b1319adbf9edb4",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "f705f4d0a822ccecb5087248",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "974c79919ff1bd7ddfbed5e7",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "d4e18ad219b1319adbf9edb4",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "d4eef66dd6c4c0aa809e04f5",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "f705f4d0a822ccecb5087248",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "04c4a738a06e328b5492f619",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "d4eef66dd6c4c0aa809e04f5",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "77a8ff9c4810f09ff9f6d503",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "cc436c7ef7a163fb22f490c0",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "21e2ab0a039f94a0bb3f20b7",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "d4eef66dd6c4c0aa809e04f5",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "10bbd38fdb746601ec3246f7",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "d4eef66dd6c4c0aa809e04f5",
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
                                "_id": "8d1e787e61ab8418fe493caf",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "d4eef66dd6c4c0aa809e04f5",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "cc436c7ef7a163fb22f490c0",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "d4eef66dd6c4c0aa809e04f5",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "4644f84d4a69ca3e47f5aa69",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "f705f4d0a822ccecb5087248",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "5a1982ace03027ace55ea0b8",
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
                                "_id": "8529481910423064b6d493b8",
                                "_tpl": "5d2f213448f0355009199284",
                                "parentId": "5a1982ace03027ace55ea0b8",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "b108bfeac01e6493f1bd05f5",
                                "_tpl": "5c925fa22e221601da359b7b",
                                "parentId": "8529481910423064b6d493b8",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "eca627ef6a09ff8e8e7f5f34",
                                "_tpl": "5926c0df86f77462f647f764",
                                "parentId": "5a1982ace03027ace55ea0b8",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "38c9473cc98064dfddfc1280",
                                "_tpl": "5926dad986f7741f82604363",
                                "parentId": "eca627ef6a09ff8e8e7f5f34",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "43d6c0c45c90db554c541ffa",
                                "_tpl": "5c07c5ed0db834001b73571c",
                                "parentId": "a43a0acf8465e93e8edb57fd",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "f65b5b5f39609b26b44efdef",
                                "_tpl": "5d19cd96d7ad1a4a992c9f52",
                                "parentId": "eca627ef6a09ff8e8e7f5f34",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "36f532ccc3811aaa8fccb939",
                                "_tpl": "5926d2be86f774134d668e4e",
                                "parentId": "eca627ef6a09ff8e8e7f5f34",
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
                                "_id": "20b51dbb3d71314993c753c1",
                                "_tpl": "5926d40686f7740f152b6b7e",
                                "parentId": "eca627ef6a09ff8e8e7f5f34",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "a43a0acf8465e93e8edb57fd",
                                "_tpl": "5926e16e86f7742f5a0f7ecb",
                                "parentId": "eca627ef6a09ff8e8e7f5f34",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "61abf57fca23a35a1ddd0c5a",
                                "_tpl": "5926c32286f774616e42de99",
                                "parentId": "5a1982ace03027ace55ea0b8",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "382324a0d87cd24fa98e11bd",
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
                                    }
                                }
                            },
                            {
                                "_id": "35c2e51090e4f4f12a2e1627",
                                "_tpl": "5e87071478f43e51ca2de5e1",
                                "parentId": "382324a0d87cd24fa98e11bd",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "c4bb1b43f5b5b4cf7fc9c0ec",
                                "_tpl": "5e8708d4ae379e67d22e0102",
                                "parentId": "35c2e51090e4f4f12a2e1627",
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
                                "_id": "bd6c43d855d4a099b2ce24c4",
                                "_tpl": "5eea21647547d6330471b3c9",
                                "parentId": "382324a0d87cd24fa98e11bd",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "dee31b068afd6c516e58ba98",
                                "_tpl": "5e87080c81c4ed43e83cefda",
                                "parentId": "382324a0d87cd24fa98e11bd",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "d5490da998032ffcf3ae16f7",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "dee31b068afd6c516e58ba98",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 8
                                }
                            },
                            {
                                "_id": "f06330a3dfce25b0901ad1e5",
                                "_tpl": "5e87116b81c4ed43e83cefdd",
                                "parentId": "382324a0d87cd24fa98e11bd",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "99fea87feefd11eedb7b7560",
                                "_tpl": "5eeb2ff5ea4f8b73c827350b",
                                "parentId": "382324a0d87cd24fa98e11bd",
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
                                "_id": "88fbf4b10c237269cf70e8df",
                                "_tpl": "5d6e68c4a4b9361b93413f79",
                                "parentId": "382324a0d87cd24fa98e11bd",
                                "slotId": "patron_in_weapon"
                            },
                            {
                                "_id": "a5140f110b663b733b724333",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "fb8461b7fdd925f45926ad5b",
                                "slotId": "cartridges",
                                "upd": {
                                    "StackObjectsCount": 5
                                },
                                "location": 0
                            },
                            {
                                "_id": "9ecd21b6b88755ff7aaebac1",
                                "_tpl": "5dcbd56fdbd3d91b3e5468d5",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "b0c38e6cc20fade51381d4f5",
                                "_tpl": "5c48a2c22e221602b313fb6c",
                                "parentId": "9ecd21b6b88755ff7aaebac1",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "e5598a40a9ec82b6c15cd925",
                                "_tpl": "5a3501acc4a282000d72293a",
                                "parentId": "9ecd21b6b88755ff7aaebac1",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "29d85bb5bd2a3badab40c0a9",
                                "_tpl": "5c48a14f2e2216152006edd7",
                                "parentId": "9ecd21b6b88755ff7aaebac1",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "0f10dd565015540da1c3bc4c",
                                "_tpl": "5dcbe9431e1f4616d354987e",
                                "parentId": "9ecd21b6b88755ff7aaebac1",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "767337fe234f9f36f5189816",
                                "_tpl": "5c18b9192e2216398b5a8104",
                                "parentId": "9ecd21b6b88755ff7aaebac1",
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
                                "_id": "51bc03abc3d9edcaeed43638",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "29d85bb5bd2a3badab40c0a9",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "a0f1b03e9c5311d3ddcd6e40",
                                "_tpl": "5c18b90d2e2216152142466b",
                                "parentId": "29d85bb5bd2a3badab40c0a9",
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
                                "_id": "7dcbfe75117418ef2048755d",
                                "_tpl": "5bbdb8bdd4351e4502011460",
                                "parentId": "0f10dd565015540da1c3bc4c",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "be703aab541da28939af2db1",
                                "_tpl": "5b7be4895acfc400170e2dd5",
                                "parentId": "dfaa624c8105fad04188ce22",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "728e5019e5a5ab0ca7154aff",
                                "_tpl": "5b7be47f5acfc400170e2dd2",
                                "parentId": "dfaa624c8105fad04188ce22",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "096731c3c51a1c59859ab2c0",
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
                                "_id": "ba722309a66f3a547171ae52",
                                "_tpl": "619bdfd4c9546643a67df6fa",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "slotId": "ArmBand"
                            },
                            {
                                "_id": "234563571bc48aa2370a80a2",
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
                                "_id": "3e2e198d2d18f03739f23886",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "234563571bc48aa2370a80a2",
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
                                "_id": "bff354002917ed3e4bf51c85",
                                "_tpl": "5df24cf80dee1b22f862e9bc",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "c3d29297bc4a300c5d9302b1",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "bff354002917ed3e4bf51c85",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "54586a23ea34e7171075aae3",
                                "_tpl": "5df256570dee1b22f862e9c4",
                                "parentId": "bff354002917ed3e4bf51c85",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "c8fe42207bad19d54f6c4746",
                                "_tpl": "5df35e59c41b2312ea3334d5",
                                "parentId": "bff354002917ed3e4bf51c85",
                                "slotId": "mod_stock",
                                "upd": {
                                    "Foldable": {
                                        "Folded": true
                                    }
                                }
                            },
                            {
                                "_id": "041026d5d0c800df66bd078f",
                                "_tpl": "5df35e970b92095fd441e4d2",
                                "parentId": "bff354002917ed3e4bf51c85",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "8b1b6d1073c38de29d3a6fed",
                                "_tpl": "5df35e7f2a78646d96665dd4",
                                "parentId": "54586a23ea34e7171075aae3",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "91dc4146ba720e81397c93ce",
                                "_tpl": "5df25d3bfd6b4e6e2276dc9a",
                                "parentId": "c8fe42207bad19d54f6c4746",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "c61da935944edafc9d23b6a8",
                                "_tpl": "5df38a5fb74cd90030650cb6",
                                "parentId": "c8fe42207bad19d54f6c4746",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "dd38a352d69de869f3dff20a",
                                "_tpl": "5df35ddddfc58d14537c2036",
                                "parentId": "c8fe42207bad19d54f6c4746",
                                "slotId": "mod_stock_axis"
                            },
                            {
                                "_id": "08c731075ec359c181771ecc",
                                "_tpl": "5df35eb2b11454561e3923e2",
                                "parentId": "91dc4146ba720e81397c93ce",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "cb5acfc97822dcf206b2ebdb",
                                "_tpl": "5df35eb2b11454561e3923e2",
                                "parentId": "91dc4146ba720e81397c93ce",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "744176c09316236ff8c9f27f",
                                "_tpl": "5df35ea9c41b2312ea3334d8",
                                "parentId": "91dc4146ba720e81397c93ce",
                                "slotId": "mod_mount_002"
                            },
                            {
                                "_id": "23d0d479bece3fd225f3d941",
                                "_tpl": "5df35eb2b11454561e3923e2",
                                "parentId": "91dc4146ba720e81397c93ce",
                                "slotId": "mod_mount_003"
                            },
                            {
                                "_id": "98da7640d4330c041e7a4b94",
                                "_tpl": "5df36948bb49d91fb446d5ad",
                                "parentId": "91dc4146ba720e81397c93ce",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "69129ad7043f856f2b00e53d",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 17,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "ee345ff07c5199adfaa41871",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 17,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "a0802e71861e81edbc2dd88c",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "fb8461b7fdd925f45926ad5b",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 20,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b84ebd0cc0c9049e4f8239dd",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "c3d29297bc4a300c5d9302b1",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "91f51ffc444296a407391024",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "a0802e71861e81edbc2dd88c",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "70193e4e3d34e2afaeb8e37e",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "ee345ff07c5199adfaa41871",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "10e91dc560fba6007663f7f0",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "69129ad7043f856f2b00e53d",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "5d074009fe883af10aae7c8f",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 20,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "c239d01f5bb602c8c5d0ac15",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 20,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "eb2f8d47a28ffd6ad7c7f9c8",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 21,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "3c6344553d150b2b09b70d0f",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 21,
                                    "r": 0
                                }
                            },
                            {
                                "_id": "da6ae930781ab794b0b29877",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "c239d01f5bb602c8c5d0ac15",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "c6333990bab9a588a3089ff4",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "eb2f8d47a28ffd6ad7c7f9c8",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "5f4dea341e02b92f0c75d07a",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "3c6344553d150b2b09b70d0f",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "cdb739c9dea2de146aa1af7c",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "5d074009fe883af10aae7c8f",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "c1b4109117a9c9d635b677c9",
                                "_tpl": "5df25b6c0b92095fd441e4cf",
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 37,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4eb07c02905eb33c8ac01a1d",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "e5598a40a9ec82b6c15cd925",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "46ecb4bb5765db83045ed17b",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "fba63d0fe6beb0c0db3e041a",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "28c0e4405faef0f46c35d8f5",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "6f42c5d3e9127ea0d12632e5",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "23d485df63387ed4adf6120a",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "fdd39dd3b123b3010a669d9a",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "47161c892e684997006c7a86",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "2a9da6ffc2c0b616d2014dea",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "0b6f7118727ec836438da0df",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "e5598a40a9ec82b6c15cd925",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "974ce3eefcd8f8cbc2016db7",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "fba63d0fe6beb0c0db3e041a",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "02167288f2fb9977655590e3",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "58beacc50c01fa946e317f65",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "84d71c0ef61c1bd0baff42f6",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "6f42c5d3e9127ea0d12632e5",
                                "slotId": "cartridges",
                                "location": 1,
                                "upd": {
                                    "StackObjectsCount": 20
                                }
                            },
                            {
                                "_id": "ea3f8a44db40c1908690cf7e",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "c5c4146cf72b489c8419f95f",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "c6ea425d0a0a2e4a2fcccbca",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "6f42c5d3e9127ea0d12632e5",
                                "slotId": "cartridges",
                                "location": 2,
                                "upd": {
                                    "StackObjectsCount": 15
                                }
                            },
                            {
                                "_id": "44ad65295887c94653b530cf",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "27f4699057cb0775453fc625",
                                "_tpl": "5a608bf24f39f98ffc77720e",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "97111d0644774ddc653c3f7e",
                                "_tpl": "5a6086ea4f39f99cd479502f",
                                "parentId": "c1b4109117a9c9d635b677c9",
                                "slotId": "cartridges",
                                "location": 0,
                                "upd": {
                                    "StackObjectsCount": 5
                                }
                            },
                            {
                                "_id": "0225012356333127473d4e24",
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
                                "_id": "022501235631203453201cf6",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "slotId": "mod_pistol_grip",
                                "parentId": "0225012356333127473d4e24"
                            },
                            {
                                "_id": "0225012356600235916dda2b",
                                "_tpl": "6165aeedfaa1272e431521e3",
                                "slotId": "mod_reciever",
                                "parentId": "0225012356333127473d4e24"
                            },
                            {
                                "_id": "022501235628248897292f2f",
                                "_tpl": "618168b350224f204c1da4d8",
                                "slotId": "mod_barrel",
                                "parentId": "0225012356600235916dda2b"
                            },
                            {
                                "_id": "02250123564028044048ef3f",
                                "_tpl": "5c878e9d2e2216000f201903",
                                "slotId": "mod_muzzle",
                                "parentId": "022501235628248897292f2f"
                            },
                            {
                                "_id": "0225012356205375417c6b81",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "0225012356600235916dda2b"
                            },
                            {
                                "_id": "022501235630417166086e76",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "0225012356600235916dda2b"
                            },
                            {
                                "_id": "0225012356888456119885fd",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "0225012356600235916dda2b"
                            },
                            {
                                "_id": "022501235693975282986c84",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "0225012356600235916dda2b"
                            },
                            {
                                "_id": "02250123568284506371ae56",
                                "_tpl": "61816734d8e3106d9806c1f3",
                                "slotId": "mod_stock",
                                "parentId": "0225012356333127473d4e24"
                            },
                            {
                                "_id": "0225012356794097255ad08b",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "02250123568284506371ae56"
                            },
                            {
                                "_id": "02250123563848229044242a",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "0225012356794097255ad08b"
                            },
                            {
                                "_id": "0225012356547399797307e4",
                                "_tpl": "61825d24d3a39d50044c13af",
                                "slotId": "mod_stock_002",
                                "parentId": "02250123568284506371ae56"
                            },
                            {
                                "_id": "022501235668324012821c8a",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "0225012356333127473d4e24"
                            },
                            {
                                "_id": "0225012357745586035bfbbe",
                                "_tpl": "6183afd850224f204c1da514",
                                "slotId": "FirstPrimaryWeapon",
                                "parentId": "8fa5d2073098f3402c6874ba",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "SpawnedInSession": false
                                }
                            },
                            {
                                "_id": "0225012357563515480d71d3",
                                "_tpl": "5d15cf3bd7ad1a67e71518b2",
                                "slotId": "mod_pistol_grip",
                                "parentId": "0225012357745586035bfbbe"
                            },
                            {
                                "_id": "0225012357250267613b47ca",
                                "_tpl": "6165aeedfaa1272e431521e3",
                                "slotId": "mod_reciever",
                                "parentId": "0225012357745586035bfbbe"
                            },
                            {
                                "_id": "0225012357164916787d0441",
                                "_tpl": "618168b350224f204c1da4d8",
                                "slotId": "mod_barrel",
                                "parentId": "0225012357250267613b47ca"
                            },
                            {
                                "_id": "022501235749167181618a1b",
                                "_tpl": "5c878e9d2e2216000f201903",
                                "slotId": "mod_muzzle",
                                "parentId": "0225012357164916787d0441"
                            },
                            {
                                "_id": "0225012357401051401aca20",
                                "_tpl": "5bc09a18d4351e003562b68e",
                                "slotId": "mod_sight_rear",
                                "parentId": "0225012357250267613b47ca"
                            },
                            {
                                "_id": "022501235734264795936922",
                                "_tpl": "5bc09a30d4351e00367fb7c8",
                                "slotId": "mod_sight_front",
                                "parentId": "0225012357250267613b47ca"
                            },
                            {
                                "_id": "02250123577078006249c39c",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "slotId": "mod_mount_000",
                                "parentId": "0225012357250267613b47ca"
                            },
                            {
                                "_id": "0225012357519455008358cb",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "slotId": "mod_mount_001",
                                "parentId": "0225012357250267613b47ca"
                            },
                            {
                                "_id": "022501235770307425246769",
                                "_tpl": "61816734d8e3106d9806c1f3",
                                "slotId": "mod_stock",
                                "parentId": "0225012357745586035bfbbe"
                            },
                            {
                                "_id": "02250123576361631456c9bf",
                                "_tpl": "618167528004cc50514c34f9",
                                "slotId": "mod_stock_001",
                                "parentId": "022501235770307425246769"
                            },
                            {
                                "_id": "02250123571710704452a926",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "slotId": "mod_stock",
                                "parentId": "02250123576361631456c9bf"
                            },
                            {
                                "_id": "02250123572254242315e79d",
                                "_tpl": "61825d24d3a39d50044c13af",
                                "slotId": "mod_stock_002",
                                "parentId": "022501235770307425246769"
                            },
                            {
                                "_id": "0225012357972012328ca89c",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "slotId": "mod_charge",
                                "parentId": "0225012357745586035bfbbe"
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
                                "Progress": 5090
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
                                "Progress": 2500
                            },
                            {
                                "Id": "HeavyVests",
                                "LastAccess": 0,
                                "PointsEarnedDuringSession": 0,
                                "Progress": 2500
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
                                "Progress": 1900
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
                        "default": 0.2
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

        this.logger.success("Profile 10: [Special Operations Forces '7'] enabled.");
    }
}