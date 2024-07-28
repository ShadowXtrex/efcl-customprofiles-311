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

export class SOF5Unheard
{
    private dbSrv: DatabaseServer;
    private db: IDatabaseTables;
    private logger: ILogger;
    
    public sof5uProfile(container: DependencyContainer):void
    {
        this.logger = container.resolve<ILogger>("WinstonLogger");
        this.dbSrv = container.resolve<DatabaseServer>("DatabaseServer");
        this.db = this.dbSrv.getTables();
        
        const profiles = this.db.templates.profiles;
        
        profiles["Special Operations Forces '5' Unheard"] =
        {
            "descriptionLocaleKey": "Same as SOF5Plus, but with the Unheard content upgrade.",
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
                                    }
                                }
                            },
                            {
                                "_id": "6b0df767656631d79447ccd0",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "parentId": "a797e819df958aad39cdbd3c",
                                "slotId": "mod_charge",
                                "upd": {
                                    "StackObjectsCount": 1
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
                                "_id": "953f69ab28a149e09b57d672",
                                "_tpl": "5c1bc5af2e221602b412949b",
                                "parentId": "1cdd4c79345d24be45ae4e5f",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "03470cbbef724cc5017f6538",
                                "_tpl": "5aa2b87de5b5b00016327c25",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Headwear"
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
                                "slotId": "4"
                            },
                            {
                                "_id": "f5e6bdac05e699d687993249",
                                "_tpl": "665ee77ccf2d642e98220bca",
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
                                "slotId": "main"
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
                                "slotId": "main"
                            },
                            {
                                "_id": "af4d8b34228a85208fb85895",
                                "_tpl": "609e8540d5c319764c2bc2e9",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "3bca04ea31c57a0453afd340",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "af4d8b34228a85208fb85895",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "3d9e78901564bf92708cf284",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "af4d8b34228a85208fb85895",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "faba29536c495e11fe29693d",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "af4d8b34228a85208fb85895",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "4b7ead0d2a3ff964c728d101",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "af4d8b34228a85208fb85895",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "c5064102bf55dba6f9dda546",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "af4d8b34228a85208fb85895",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "578a0954f5b04111aa577da4",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "af4d8b34228a85208fb85895",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "slotId": "pocket2"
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
                                "slotId": "pocket3"
                            },
                            {
                                "_id": "ad076f81dc918f5e4c7fbd18",
                                "_tpl": "5aa2ba71e5b5b000137b758f",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "Earpiece"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "637b2432434a1319f548a25c",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "fb08ac9e01a36533563a4389",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "34b3acb86b9e2d34a53b2417",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "fb08ac9e01a36533563a4389",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "03d033ee423f858db456e45a",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "fb08ac9e01a36533563a4389",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "a96d04f32252baa03efa8dc4",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "fb08ac9e01a36533563a4389",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "b155efe8d21440bcb7bcd362",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "fb08ac9e01a36533563a4389",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "dc91d341d2c3f13e0877a088",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "fb08ac9e01a36533563a4389",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d06d2d077e5a47dbe26a4184",
                                "_tpl": "6572e5221b5bc1185508c24f",
                                "parentId": "7a3a6fdbd690c6e3767a096d",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "410aea5b3ae12cdafcf9bb16",
                                "_tpl": "6572e52f73c0eabb700109a0",
                                "parentId": "7a3a6fdbd690c6e3767a096d",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "874c9654baacdd9d0420f331",
                                "_tpl": "6572e53c73c0eabb700109a4",
                                "parentId": "7a3a6fdbd690c6e3767a096d",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "e7327846b214e27f27bf4e04",
                                "_tpl": "6572e54873c0eabb700109a8",
                                "parentId": "7a3a6fdbd690c6e3767a096d",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "5d9dbbf40bc1f27d8d4042c5",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "7a3a6fdbd690c6e3767a096d",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "8d917d026f0b22cee1edc709",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "7a3a6fdbd690c6e3767a096d",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 1000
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 1000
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "d601062f328b59792ef2676c",
                                "_tpl": "65731b46cea9255e2102360a",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Soft_armor_front"
                            },
                            {
                                "_id": "664d76af383b80caae54cc2f",
                                "_tpl": "65731b4fcea9255e2102360e",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Soft_armor_back"
                            },
                            {
                                "_id": "9a057e0971ebfc8f258e1724",
                                "_tpl": "65731b576e709cddd001ec3f",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Soft_armor_left"
                            },
                            {
                                "_id": "b64296e4945d978d8c879839",
                                "_tpl": "65731b60ff6dc44a7d068c4a",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "soft_armor_right"
                            },
                            {
                                "_id": "9623eaaad0ee9348681f3fb6",
                                "_tpl": "65731b666e709cddd001ec43",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Collar"
                            },
                            {
                                "_id": "1dd51a97ac224e2b80e71fc9",
                                "_tpl": "65731b716e709cddd001ec47",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Groin"
                            },
                            {
                                "_id": "ccabbb54fb89d19a5c79e957",
                                "_tpl": "65731b6b6042b0f210020ef6",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Groin_back"
                            },
                            {
                                "_id": "20a19bde00e4689a489c38d2",
                                "_tpl": "656f664200d62bcd2e024077",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "6014ec07be7800a5e9944327",
                                "_tpl": "654a4f8bc721968a4404ef18",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Left_side_plate"
                            },
                            {
                                "_id": "a638124360d63b53e62aafb0",
                                "_tpl": "654a4f8bc721968a4404ef18",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Right_side_plate"
                            },
                            {
                                "_id": "db7bfa40392696023b5d58da",
                                "_tpl": "657b2797c3dbcb01d60c35ea",
                                "parentId": "58e2c24dc3fe143f72197d18",
                                "slotId": "Back_plate"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "599a234277a564d9dd5bdd1c",
                                "_tpl": "5ab8f39486f7745cd93a1cca",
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
                                "_id": "8683fa7212c9bdd366063dd0",
                                "_tpl": "5755383e24597772cb798966",
                                "location": {
                                    "isSearched": true,
                                    "r": 0,
                                    "x": 9,
                                    "y": 32
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 1000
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "69cabd0084b47eb8b06e86c3",
                                "_tpl": "6570f6e774d84423df065f21",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Soft_armor_front"
                            },
                            {
                                "_id": "8cdcb893876af485a0bfbadc",
                                "_tpl": "6570f71dd67d0309980a7af8",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Soft_armor_back"
                            },
                            {
                                "_id": "f626549f9628b62895a1bca3",
                                "_tpl": "6570f74774d84423df065f25",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Soft_armor_left"
                            },
                            {
                                "_id": "1c937210d52bfd9c560dd46b",
                                "_tpl": "6570f79c4c65ab77a6015121",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "soft_armor_right"
                            },
                            {
                                "_id": "3c13c7c5ae39e39eb5d41013",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "fb314e841cdb178aed761c96",
                                "_tpl": "656fa25e94b480b8a500c0e0",
                                "parentId": "731e6074cf0a85cf6642d0f6",
                                "slotId": "Back_plate"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "16b19845851fa7e9c04ae867",
                                "_tpl": "657f8ec5f4c82973640b234c",
                                "parentId": "02bae37000eba8621afd9192",
                                "slotId": "Helmet_top"
                            },
                            {
                                "_id": "ffb46c8d96ae0797239cb742",
                                "_tpl": "657f8f10f4c82973640b2350",
                                "parentId": "02bae37000eba8621afd9192",
                                "slotId": "Helmet_back"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "1772d219adce434a029346c1",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "StackObjectsCount": 27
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout"
                            },
                            {
                                "_id": "3c4bcc0334a58d0aed4f0f57",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "21196bac2ed56b4277cbe14b",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "parentId": "aee2db2a5b61e09942c5b7d7",
                                "slotId": "mod_charge",
                                "upd": {
                                    "StackObjectsCount": 1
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
                                "_id": "3bc8147e54882de4699d7a91",
                                "_tpl": "5c1bc4812e22164bef5cfde7",
                                "parentId": "6ae2eff0b14c553cdaf9c4be",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "90ae4e4bb3246802b5934c64",
                                "_tpl": "602a9740da11d6478d5a06dc",
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "8b58dc5cb748f813bc68ad33",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "parentId": "b81104333cd5e913c1abd001",
                                "slotId": "mod_charge",
                                "upd": {
                                    "StackObjectsCount": 1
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
                                "_id": "c07e37f8ae9e350d5e625b90",
                                "_tpl": "5c1bc4812e22164bef5cfde7",
                                "parentId": "f19cdda8faee5021d4a08f81",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "b1ebead3109ea1b90c135f41",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "parentId": "88d67c13e89abba40c550ef1",
                                "slotId": "mod_charge",
                                "upd": {
                                    "StackObjectsCount": 1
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
                                "_id": "2453acde82b81f65423c1abb",
                                "_tpl": "5c1bc5af2e221602b412949b",
                                "parentId": "da186a0d6c299a65a317ed61",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "_id": "8975915109576b6ce42a0286",
                                "_tpl": "6130ca3fd92c473c77020dbd",
                                "parentId": "b2edecbf14e5350dfd6e6e5e",
                                "slotId": "mod_charge",
                                "upd": {
                                    "StackObjectsCount": 1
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
                                "_id": "2f307870d11cf27c3e62cf29",
                                "_tpl": "5c1bc5af2e221602b412949b",
                                "parentId": "c441884a6e358fd88e34aa25",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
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
                                "_tpl": "619bdd8886e01e16f839a99c",
                                "parentId": "5fe49444ae6628187a2e77b8",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "2e94b311e061af6717f86b60",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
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
                                "_id": "4227952b1d9e4dda46ef9257",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "29e8d3fcb398d47b70238241",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0beb07e9b7272539ba30c880",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "8893b2888449818f39086cb3",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0a0862fa96f1d0be143aa976",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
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
                                "_id": "2d60f551e6c32b18e850653f",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d5813a5137ffe3394488051b",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b74bf80e067fdb46f98f4461",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "8dfba17873225d0cb9b6975f",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3701aebb74db6774a5cffebd",
                                "_tpl": "5b6d9ce188a4501afc1b2b25",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4cf51598c9278e0a63578171",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d15073082c8b614fa3060c0c",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e3be5e728fc7af804846ad3e",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "parentId": "674411edba69b043b76a8c38",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "0ffbe3ad0d510e3a66341f26",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "parentId": "674411edba69b043b76a8c38",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "67902b24505e98a7af5abd67",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "parentId": "3420c9ca024ad80de6032b87",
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
                                "_id": "3420c9ca024ad80de6032b87",
                                "_tpl": "544a3a774bdc2d3a388b4567",
                                "parentId": "0afaaa8834b0ac55c2672276",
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
                                "_id": "10de1f7f05a2ea6333446170",
                                "_tpl": "56ea6fafd2720b844b8b4593",
                                "parentId": "d2ae05143453c2f8f0d19a1c",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "a115acbdfd9b4c55302079c3",
                                "_tpl": "61816fcad92c473c770215cc",
                                "parentId": "d2ae05143453c2f8f0d19a1c",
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
                                "_id": "d2ae05143453c2f8f0d19a1c",
                                "_tpl": "6183fd911cb55961fa0fdce9",
                                "parentId": "0afaaa8834b0ac55c2672276",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "ec1b52b0aa06ef86a1a58ad1",
                                "_tpl": "61817865d3a39d50044c13a4",
                                "parentId": "0afaaa8834b0ac55c2672276",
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
                                "_id": "9a215979c0e490a5aae7b0ce",
                                "_tpl": "5c1bc5612e221602b5429350",
                                "parentId": "92363130c2664c9be329ed50",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "577aa8c6d66db2bd5beac5ad",
                                "_tpl": "61965d9058ef8c428c287e0d",
                                "parentId": "92363130c2664c9be329ed50",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "92363130c2664c9be329ed50",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "parentId": "0afaaa8834b0ac55c2672276",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "21998376b7a0e17026f2c688",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "parentId": "0afaaa8834b0ac55c2672276",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "0afaaa8834b0ac55c2672276",
                                "_tpl": "618405198004cc50514c3594",
                                "parentId": "674411edba69b043b76a8c38",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "3ca9a8c2b320a61b78fb5416",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "parentId": "04a84001f0289c74df23c2d1",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "04a84001f0289c74df23c2d1",
                                "_tpl": "61825d136ef05c2ce828f1cc",
                                "parentId": "b03c13e7786897f9e4d253be",
                                "slotId": "mod_stock_001"
                            },
                            {
                                "_id": "66fa2a55f6f37877e736edcf",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "parentId": "b03c13e7786897f9e4d253be",
                                "slotId": "mod_stock_002"
                            },
                            {
                                "_id": "b03c13e7786897f9e4d253be",
                                "_tpl": "61825d06d92c473c770215de",
                                "parentId": "674411edba69b043b76a8c38",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "84dc05d02e59b96b5fb32650",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "parentId": "674411edba69b043b76a8c38",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "674411edba69b043b76a8c38",
                                "_tpl": "618428466ef05c2ce828f218",
                                "upd": {
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ed9fe0d7fbf4e0322291aaf9",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "ea6a9b0c0a8e7400ab42a478",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "d9f46fbf2b3e9508c975f060",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "2baf8917ddc0e8db4dbcfdfb",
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
                                "_id": "2baf8917ddc0e8db4dbcfdfb",
                                "_tpl": "5a33b2c9c4a282000c5a9511",
                                "parentId": "9cc941563a5c283bd31ab62e",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "9cc941563a5c283bd31ab62e",
                                "_tpl": "5a33a8ebc4a282000c5a950d",
                                "parentId": "50364d512f4453b0a99c9f7e",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "50364d512f4453b0a99c9f7e",
                                "_tpl": "587de4282459771bca0ec90b",
                                "parentId": "a76368e7a20c2ec724823089",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "7fcc5a2e319ae722e5b458c3",
                                "_tpl": "56d5a2bbd2720bb8418b456a",
                                "parentId": "a76368e7a20c2ec724823089",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "e123b8a9f97d62585637f6c4",
                                "_tpl": "56d5a77ed2720b90418b4568",
                                "parentId": "fbb3c2a929e465de7a76bccb",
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
                                "_id": "add644e0c5622ad1cfd7537f",
                                "_tpl": "56d5a661d2720bd8418b456b",
                                "parentId": "fbb3c2a929e465de7a76bccb",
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
                                "_id": "fbb3c2a929e465de7a76bccb",
                                "_tpl": "56d5a407d2720bb3418b456b",
                                "parentId": "a76368e7a20c2ec724823089",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "c094bf469d21bb739fe31caf",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 15
                                },
                                "parentId": "effcb96ac60e9a272e8e7ce6",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "effcb96ac60e9a272e8e7ce6",
                                "_tpl": "56d59948d2720bb7418b4582",
                                "parentId": "a76368e7a20c2ec724823089",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "a76368e7a20c2ec724823089",
                                "_tpl": "56d59856d2720bd8418b456a",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "2f22fb4588ec4d46918252e6",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "752eb39771b82654d6b9fab0",
                                "_tpl": "59ecc3dd86f7746dc827481c",
                                "parentId": "33f6c8ed8b0711c5b79bd7f6",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "33f6c8ed8b0711c5b79bd7f6",
                                "_tpl": "59ecc28286f7746d7a68aa8c",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "51504ae9c023331976581029",
                                "_tpl": "5648ac824bdc2ded0b8b457d",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "ff4d84232a3e3b350d8f7f57",
                                "_tpl": "61962b617c6c7b169525f168",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "c358974d131e445cbfad4a04",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "c358974d131e445cbfad4a04",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "66171ec05fe9354585d1982f",
                                "_tpl": "5649ab884bdc2ded0b8b457f",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "e5e7519aeda71d8b720c3df7",
                                "_tpl": "584924ec24597768f12ae244",
                                "parentId": "1683c1c6f243dce311b86c3e",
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
                                "_id": "1683c1c6f243dce311b86c3e",
                                "_tpl": "57ffb0062459777a045af529",
                                "parentId": "c277d108f4ee17b1d8e1cf73",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "c277d108f4ee17b1d8e1cf73",
                                "_tpl": "57dc334d245977597164366f",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "6e6f35a4ba05f353e1d6311c",
                                "_tpl": "59fc48e086f77463b1118392",
                                "parentId": "9e69ad5cd7df111007c9ff5d",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "def947c4e5752fb027cfc5e4",
                                "_tpl": "57fd23e32459772d0805bcf1",
                                "parentId": "9e69ad5cd7df111007c9ff5d",
                                "slotId": "mod_tactical_002",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "9e69ad5cd7df111007c9ff5d",
                                "_tpl": "5a957c3fa2750c00137fa5f7",
                                "parentId": "ef71e56871e548fce807eb15",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "ef71e56871e548fce807eb15",
                                "_tpl": "59d36a0086f7747e673f3946",
                                "parentId": "f82b2dd37925948cf9f01fe9",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "f82b2dd37925948cf9f01fe9",
                                "_tpl": "57dc2fa62459775949412633",
                                "upd": {
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "937fcd02f705cbdf9cafba31",
                                "_tpl": "5c17a7ed2e2216152142459c",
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
                                "_id": "825590992ca81d9485aec977",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "937fcd02f705cbdf9cafba31",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "52ffa23956190ea2eae892b4",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "937fcd02f705cbdf9cafba31",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "d48390122d90e420f8109973",
                                "_tpl": "5c0558060db834001b735271",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Togglable": {
                                        "On": true
                                    }
                                },
                                "parentId": "937fcd02f705cbdf9cafba31",
                                "slotId": "mod_nvg"
                            },
                            {
                                "_id": "98657466c15074a44428b2da",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "00199a60f7058c460363217c",
                                "_tpl": "618a431df1eb8e24b8741deb",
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
                                "_id": "82d3fefe39e671d36e7df471",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "65204307d801ab2a1cd25ada",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "67acab472d1aaa564049cf35",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e587e2523ff3b1de297069d0",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f4067fe961338de13e56cbac",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "bb2789d1787d5914d1806602",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "4be637a3a2124d9e16cf1748",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "28c7e4b2d844ca066babf431",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a127156b5f8204ccdf79b753",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "653909220100000209b92c1f",
                                "_tpl": "5b3b99475acfc432ff4dcbee",
                                "parentId": "6538f77d010000020935939f",
                                "slotId": "mod_scope_000",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                        "equipment": "5fe49a0e2694b0755a50476c",
                        "fastPanel": {},
                        "favoriteItems": [],
                        "hideoutAreaStashes": {},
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
                                "_id": "82a3d7f2791df6be702a61a8",
                                "_tpl": "637f57b78d137b27f70c496a",
                                "parentId": "5fe49a0e2694b0755a50474f",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "ae0bec2cebfdc95863d29702",
                                "_tpl": "5c1cd46f2e22164bef5cfedb",
                                "parentId": "82a3d7f2791df6be702a61a8",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "slotId": "Scabbard"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504757",
                                "_tpl": "572b7fa524597762b747ce82",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "FaceCover"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504758",
                                "_tpl": "5aa2a7e8e5b5b00016327c16",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "Headwear"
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
                                "slotId": "4"
                            },
                            {
                                "_id": "5fe49a0e2694b0755a504761",
                                "_tpl": "665ee77ccf2d642e98220bca",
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
                                "slotId": "main"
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
                                "slotId": "main"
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
                                "_id": "72b39c8fbae32f8450333212",
                                "_tpl": "5c0e655586f774045612eeb2",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "ArmorVest"
                            },
                            {
                                "_id": "ab4611bab9b4df54b75e99f9",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "72b39c8fbae32f8450333212",
                                "slotId": "Soft_armor_front"
                            },
                            {
                                "_id": "5cc4e2eeb7e5792babaf4fb9",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "72b39c8fbae32f8450333212",
                                "slotId": "Soft_armor_back"
                            },
                            {
                                "_id": "a8842455967b89e39bcd44d6",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "72b39c8fbae32f8450333212",
                                "slotId": "Front_plate"
                            },
                            {
                                "_id": "0e25dbd499bb6c40d16ad7ab",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "72b39c8fbae32f8450333212",
                                "slotId": "Back_plate"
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
                                "slotId": "pocket2"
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
                                "slotId": "pocket3"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
                            },
                            {
                                "_id": "221f92353a5a795b04194706",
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
                                "_id": "d9b2b93dd974cabfb5dc5416",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "221f92353a5a795b04194706",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "5dc106e5637227b5580596d2",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "221f92353a5a795b04194706",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "389ae049a2895b68ea8bb0a8",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "221f92353a5a795b04194706",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "73c476d157edd9dc59fdd46a",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "221f92353a5a795b04194706",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "_id": "abb6afbe8f42d1c739570b50",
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
                                "_id": "984da20a5004122ca7635e7d",
                                "_tpl": "6570e025615f54368b04fcb0",
                                "parentId": "abb6afbe8f42d1c739570b50",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "0b9afa80070544f5da97bd55",
                                "_tpl": "6570e0610b57c03ec90b96ef",
                                "parentId": "abb6afbe8f42d1c739570b50",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "25d958d80966896c17b09f40",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "abb6afbe8f42d1c739570b50",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "886f0211bacfb1884622b0a7",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "abb6afbe8f42d1c739570b50",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                    "StackObjectsCount": 1000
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                    "StackObjectsCount": 1000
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
                            },
                            {
                                "_id": "f1effc26b8d7762e3f32c107",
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
                                "_id": "9bbbf2f228feb058c9a3f40f",
                                "_tpl": "656fae5f7c2d57afe200c0d7",
                                "parentId": "f1effc26b8d7762e3f32c107",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "acb12d400a3cc7f28ff384f7",
                                "_tpl": "656fae5f7c2d57afe200c0d7",
                                "parentId": "f1effc26b8d7762e3f32c107",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "_id": "184f83f353ae63666f15c496",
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
                                "_id": "d5e2680eced53d02dab8fe9a",
                                "_tpl": "657bbcc9a1c61ee0c3036327",
                                "parentId": "184f83f353ae63666f15c496",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "a94cd973a1a7fc8acccb70f7",
                                "_tpl": "657bbcffbbd440df880b2dd5",
                                "parentId": "184f83f353ae63666f15c496",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "0a423b03b3c84c67846e946b",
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
                                "_id": "3ac28c928bd03ab5b8865c10",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "0a423b03b3c84c67846e946b",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "8377aee485fb6c474b3d2c5d",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "0a423b03b3c84c67846e946b",
                                "slotId": "Helmet_back",
                                "upd": {}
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
                            },
                            {
                                "_id": "cba46fac7a3f8e2939fca5c6",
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
                                "_id": "2a6d0611189872f7ac961b4a",
                                "_tpl": "6570e83223c1f638ef0b0ede",
                                "parentId": "cba46fac7a3f8e2939fca5c6",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "fdf0089f5c2de204d89ac5d8",
                                "_tpl": "6570e87c23c1f638ef0b0ee2",
                                "parentId": "cba46fac7a3f8e2939fca5c6",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "11d1c38f480fe82bb40bc5b9",
                                "_tpl": "6570e90b3a5689d85f08db97",
                                "parentId": "cba46fac7a3f8e2939fca5c6",
                                "slotId": "Groin",
                                "upd": {}
                            },
                            {
                                "_id": "fce893c99367435e74ec4596",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "cba46fac7a3f8e2939fca5c6",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "7dd9ea3637c5f92e2af64618",
                                "_tpl": "656f9fa0498d1b7e3e071d98",
                                "parentId": "cba46fac7a3f8e2939fca5c6",
                                "slotId": "Back_plate",
                                "upd": {}
                            },
                            {
                                "_id": "67f4b5a9c2a22a19c3d3af93",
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
                                "_id": "f0226a658aebc3af98e048dc",
                                "_tpl": "6572fc809a866b80ab07eb59",
                                "parentId": "67f4b5a9c2a22a19c3d3af93",
                                "slotId": "Soft_armor_front",
                                "upd": {}
                            },
                            {
                                "_id": "d7a822be71bbef4596b32e69",
                                "_tpl": "6572fc8c9a866b80ab07eb5d",
                                "parentId": "67f4b5a9c2a22a19c3d3af93",
                                "slotId": "Soft_armor_back",
                                "upd": {}
                            },
                            {
                                "_id": "4f7bce44598ad667ba89a4a3",
                                "_tpl": "6572fc989a866b80ab07eb61",
                                "parentId": "67f4b5a9c2a22a19c3d3af93",
                                "slotId": "Soft_armor_left",
                                "upd": {}
                            },
                            {
                                "_id": "049a98808712a51ada4fc985",
                                "_tpl": "6572fca39a866b80ab07eb65",
                                "parentId": "67f4b5a9c2a22a19c3d3af93",
                                "slotId": "soft_armor_right",
                                "upd": {}
                            },
                            {
                                "_id": "b5dfbe366730288fe28b706b",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "67f4b5a9c2a22a19c3d3af93",
                                "slotId": "Front_plate",
                                "upd": {}
                            },
                            {
                                "_id": "8c28fc566063efcc0a610b63",
                                "_tpl": "656fad8c498d1b7e3e071da0",
                                "parentId": "67f4b5a9c2a22a19c3d3af93",
                                "slotId": "Back_plate",
                                "upd": {}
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
                            },
                            {
                                "_id": "c01b7da6612bc5f657625f22",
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
                                "_id": "651f47c65463e2f3836a305b",
                                "_tpl": "657112234269e9a568089eac",
                                "parentId": "c01b7da6612bc5f657625f22",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "216be767c707abb4e549b3d8",
                                "_tpl": "657112a4818110db4600aa66",
                                "parentId": "c01b7da6612bc5f657625f22",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "3f68cc136ab17d6b3fd5e9ee",
                                "_tpl": "657112ce22996eaf110881fb",
                                "parentId": "c01b7da6612bc5f657625f22",
                                "slotId": "Helmet_ears",
                                "upd": {}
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                    "StackObjectsCount": 1000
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                "slotId": "hideout"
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
                                    "StackObjectsCount": 1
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
                                    "StackObjectsCount": 1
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
                                    "StackObjectsCount": 1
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
                                "parentId": "efafc5354c400c3e5beda375",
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
                                "_id": "77b860fcfb90b1944eab7f8f",
                                "_tpl": "637f57b78d137b27f70c496a",
                                "parentId": "5fe49a0e2694b0755a50483d",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "94e48b8d2ea515686af08aa4",
                                "_tpl": "5c1cd46f2e22164bef5cfedb",
                                "parentId": "77b860fcfb90b1944eab7f8f",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "_id": "7e50bd1ea08c2ee5c2420394",
                                "_tpl": "5b057b4f5acfc4771e1bd3e9",
                                "parentId": "5fe49a0e2694b0755a504846",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "_id": "a70604ddf301ba3c63ff3b8a",
                                "_tpl": "5b057b4f5acfc4771e1bd3e9",
                                "parentId": "5fe49a0e2694b0755a50484f",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "_id": "25436f3d8163874927aa6c09",
                                "_tpl": "5c1cd46f2e22164bef5cfedb",
                                "parentId": "ab1c9261ba343871ea74cf27",
                                "slotId": "mod_foregrip",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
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
                                "_tpl": "619bdfd4c9546643a67df6fa",
                                "parentId": "5fe49a0e2694b0755a50476c",
                                "slotId": "ArmBand",
                                "upd": {
                                    "StackObjectsCount": 1
                                }
                            },
                            {
                                "_id": "f5de5b058e07bcacee8c97d0",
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
                                "_id": "a7a0a133a19f23badc79e96d",
                                "_tpl": "619cbf9e0a7c3a1a2731940a",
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
                                "_id": "5203b286766c09c5bc14eedc",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b187f624ca0e0142f48edd9b",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "119039f0c8b0178741a7cf64",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "91a217ca1eed82b02ab94f3e",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c4facfd42073c12cb2f2c9c8",
                                "_tpl": "601949593ae8f707c4608daa",
                                "upd": {
                                    "StackObjectsCount": 60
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
                                "_id": "e98572e6d36112cb4d6c717b",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "96fe622f6f13581b8701ec04",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "62e6f287e97496e038a0aecf",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e9fdf731210bbec50e49a30c",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 43,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "431b309c59827426b8fc9a09",
                                "_tpl": "5b6d9ce188a4501afc1b2b25",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "104a2b2fa433557d2bdaeac4",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 44,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "73c360e59e257e26cafc5b7f",
                                "_tpl": "61840bedd92c473c77021635",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 45,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "3d8a1ec8505f43f826ab2d94",
                                "_tpl": "55802f5d4bdc2dac148b458f",
                                "parentId": "79e6c31765b5c6b8c96b3f9b",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "8b34e95ccd0c50fcbadaa471",
                                "_tpl": "5aaa5dfee5b5b000140293d3",
                                "parentId": "79e6c31765b5c6b8c96b3f9b",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "6f860e60e458b6ca4e240074",
                                "_tpl": "58d268fc86f774111273f8c2",
                                "parentId": "d04c70b9bbf37cb6bc65b341",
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
                                "_id": "d04c70b9bbf37cb6bc65b341",
                                "_tpl": "544a3a774bdc2d3a388b4567",
                                "parentId": "9e56b35405858aa09b55e84b",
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
                                "_id": "4a0b6b084ed59107cdbc6c89",
                                "_tpl": "56ea6fafd2720b844b8b4593",
                                "parentId": "3ecef8f87201dfcdf9b0e6d6",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "ee5f176f71e381f558ca00b3",
                                "_tpl": "61816fcad92c473c770215cc",
                                "parentId": "3ecef8f87201dfcdf9b0e6d6",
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
                                "_id": "3ecef8f87201dfcdf9b0e6d6",
                                "_tpl": "6183fd911cb55961fa0fdce9",
                                "parentId": "9e56b35405858aa09b55e84b",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "f0e482c4961260622418db4a",
                                "_tpl": "61817865d3a39d50044c13a4",
                                "parentId": "9e56b35405858aa09b55e84b",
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
                                "_id": "d7421017edbb8673bff56464",
                                "_tpl": "5c1bc5612e221602b5429350",
                                "parentId": "94960ce38f09be109f107090",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "d3827b221707f5e93604cfc6",
                                "_tpl": "61965d9058ef8c428c287e0d",
                                "parentId": "94960ce38f09be109f107090",
                                "slotId": "mod_mount"
                            },
                            {
                                "_id": "94960ce38f09be109f107090",
                                "_tpl": "61816df1d3a39d50044c139e",
                                "parentId": "9e56b35405858aa09b55e84b",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "8aaffb9fb8a6788a5fdda129",
                                "_tpl": "61816dfa6ef05c2ce828f1ad",
                                "parentId": "9e56b35405858aa09b55e84b",
                                "slotId": "mod_mount_001"
                            },
                            {
                                "_id": "9e56b35405858aa09b55e84b",
                                "_tpl": "618405198004cc50514c3594",
                                "parentId": "79e6c31765b5c6b8c96b3f9b",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "e62d80e62aa942b9804fd3ff",
                                "_tpl": "618167616ef05c2ce828f1a8",
                                "parentId": "405040948323d7ff2ff01171",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "405040948323d7ff2ff01171",
                                "_tpl": "61825d136ef05c2ce828f1cc",
                                "parentId": "d017dfe301e5c7d2d0a7a1ea",
                                "slotId": "mod_stock_001"
                            },
                            {
                                "_id": "11596bae5e56f078848e7404",
                                "_tpl": "618167441cb55961fa0fdc71",
                                "parentId": "d017dfe301e5c7d2d0a7a1ea",
                                "slotId": "mod_stock_002"
                            },
                            {
                                "_id": "d017dfe301e5c7d2d0a7a1ea",
                                "_tpl": "61825d06d92c473c770215de",
                                "parentId": "79e6c31765b5c6b8c96b3f9b",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "26cbda4ab2d6dea9edbcfe7c",
                                "_tpl": "6181688c6c780c1e710c9b04",
                                "parentId": "79e6c31765b5c6b8c96b3f9b",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "79e6c31765b5c6b8c96b3f9b",
                                "_tpl": "618428466ef05c2ce828f218",
                                "upd": {
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 46,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0d9209d1e4751b7ea275e4f6",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 0,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "be77f1d539ab4de3b2fcf869",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 1,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "c661ae791f63d375c572dfeb",
                                "_tpl": "5a32aa8bc4a2826c6e06d737",
                                "parentId": "8b69d181b155d4b627c756c1",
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
                                "_id": "8b69d181b155d4b627c756c1",
                                "_tpl": "5a33b2c9c4a282000c5a9511",
                                "parentId": "03b21eef1e72ba136ce6b6f7",
                                "slotId": "mod_scope"
                            },
                            {
                                "_id": "03b21eef1e72ba136ce6b6f7",
                                "_tpl": "5a33a8ebc4a282000c5a950d",
                                "parentId": "f9b2968912d22d040d7ebc8a",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "de98955a9b614588322d4745",
                                "_tpl": "56d59856d2720bd8418b456a",
                                "upd": {
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f9b2968912d22d040d7ebc8a",
                                "_tpl": "587de4282459771bca0ec90b",
                                "parentId": "de98955a9b614588322d4745",
                                "slotId": "mod_barrel"
                            },
                            {
                                "_id": "92c36e90f1eed4b085183996",
                                "_tpl": "56d5a2bbd2720bb8418b456a",
                                "parentId": "de98955a9b614588322d4745",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "f511847deb4c1b3e06627ae7",
                                "_tpl": "56d5a77ed2720b90418b4568",
                                "parentId": "30b96ec2745619e4f7870b4b",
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
                                "_id": "7575c61f21a5e9844347f12b",
                                "_tpl": "56d5a661d2720bd8418b456b",
                                "parentId": "30b96ec2745619e4f7870b4b",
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
                                "_id": "30b96ec2745619e4f7870b4b",
                                "_tpl": "56d5a407d2720bb3418b456b",
                                "parentId": "de98955a9b614588322d4745",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "5b5f2d67acda977365630f77",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 15
                                },
                                "parentId": "f369d77012631e6da434213e",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "f369d77012631e6da434213e",
                                "_tpl": "56d59948d2720bb7418b4582",
                                "parentId": "de98955a9b614588322d4745",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "67c85b95cc59267bae0fd5b8",
                                "_tpl": "57dc2fa62459775949412633",
                                "upd": {
                                    "Foldable": {
                                        "Folded": false
                                    },
                                    "FireMode": {
                                        "FireMode": "single"
                                    }
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 48,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0c8c7141f9257dfe66c76fcd",
                                "_tpl": "5649ae4a4bdc2d1b2b8b4588",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_pistol_grip"
                            },
                            {
                                "_id": "57c3c33d467844922d610775",
                                "_tpl": "59ecc3dd86f7746dc827481c",
                                "parentId": "108c3ce189cc36dbb78f6fda",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "108c3ce189cc36dbb78f6fda",
                                "_tpl": "59ecc28286f7746d7a68aa8c",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_stock"
                            },
                            {
                                "_id": "16e6efdbb0e07691f739c4f0",
                                "_tpl": "5648ac824bdc2ded0b8b457d",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_charge"
                            },
                            {
                                "_id": "216eeb2762c090395340e8c5",
                                "_tpl": "61962b617c6c7b169525f168",
                                "upd": {
                                    "StackObjectsCount": 30
                                },
                                "parentId": "8f2d8b6c76a5ecc6ec041692",
                                "slotId": "cartridges",
                                "location": 0
                            },
                            {
                                "_id": "8f2d8b6c76a5ecc6ec041692",
                                "_tpl": "5aaa4194e5b5b055d06310a5",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_magazine"
                            },
                            {
                                "_id": "80821d80cb699f9dee2403ef",
                                "_tpl": "5649ab884bdc2ded0b8b457f",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_muzzle"
                            },
                            {
                                "_id": "4e4d362d1db3bc5609b1f0ce",
                                "_tpl": "584924ec24597768f12ae244",
                                "parentId": "ebe56eef29682a5c8d50489d",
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
                                "_id": "ebe56eef29682a5c8d50489d",
                                "_tpl": "57ffb0062459777a045af529",
                                "parentId": "57a9a988c50ead66c214dd0f",
                                "slotId": "mod_mount_000"
                            },
                            {
                                "_id": "57a9a988c50ead66c214dd0f",
                                "_tpl": "57dc334d245977597164366f",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_reciever"
                            },
                            {
                                "_id": "595a8f559c338682442d10fa",
                                "_tpl": "59fc48e086f77463b1118392",
                                "parentId": "6323201b0de99829cba45bc1",
                                "slotId": "mod_foregrip"
                            },
                            {
                                "_id": "ff866ecf604e93eda9364a68",
                                "_tpl": "57fd23e32459772d0805bcf1",
                                "parentId": "6323201b0de99829cba45bc1",
                                "slotId": "mod_tactical_002",
                                "upd": {
                                    "Light": {
                                        "IsActive": true,
                                        "SelectedMode": 0
                                    }
                                }
                            },
                            {
                                "_id": "6323201b0de99829cba45bc1",
                                "_tpl": "5a957c3fa2750c00137fa5f7",
                                "parentId": "37e9ad9cd848b8613ade08ba",
                                "slotId": "mod_handguard"
                            },
                            {
                                "_id": "37e9ad9cd848b8613ade08ba",
                                "_tpl": "59d36a0086f7747e673f3946",
                                "parentId": "67c85b95cc59267bae0fd5b8",
                                "slotId": "mod_gas_block"
                            },
                            {
                                "_id": "83c1b9abe5eed8eff7e9b092",
                                "_tpl": "5c17a7ed2e2216152142459c",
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
                                "_id": "3ac28c928bd03ab5b8865c10",
                                "_tpl": "657f9897f4c82973640b235e",
                                "parentId": "83c1b9abe5eed8eff7e9b092",
                                "slotId": "Helmet_top",
                                "upd": {}
                            },
                            {
                                "_id": "8377aee485fb6c474b3d2c5d",
                                "_tpl": "657f98fbada5fadd1f07a585",
                                "parentId": "83c1b9abe5eed8eff7e9b092",
                                "slotId": "Helmet_back",
                                "upd": {}
                            },
                            {
                                "_id": "b21af8844e487f8fad81eb8b",
                                "_tpl": "5c0558060db834001b735271",
                                "upd": {
                                    "StackObjectsCount": 1,
                                    "Togglable": {
                                        "On": true
                                    }
                                },
                                "parentId": "83c1b9abe5eed8eff7e9b092",
                                "slotId": "mod_nvg"
                            },
                            {
                                "_id": "3ca56f0b488c61a22223c1fd",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "b52afa3ea56f709b8fc1e7f3",
                                "_tpl": "618a431df1eb8e24b8741deb",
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
                                "_id": "d2f5eab0f099886f1f47edf3",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "0ac26a0ed7e2ed92a4a9b193",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 5,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "a19e794447153600e38c586e",
                                "_tpl": "618a431df1eb8e24b8741deb",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 6,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "01bfd3684e82195ade394045",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 7,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "e9617d4cc7806361a5609649",
                                "_tpl": "5c10c8fd86f7743d7d706df3",
                                "upd": {
                                    "StackObjectsCount": 1
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 8,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "5603cff77b7ac683b2dcad72",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 9,
                                    "y": 50,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "76641c616065a69e66e8a6e3",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 2,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "bf22071b945516304c4308db",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 3,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
                            },
                            {
                                "_id": "f273e8fa840f4e240c53fcea",
                                "_tpl": "5efb0da7a29a85116f6ea05f",
                                "upd": {
                                    "StackObjectsCount": 50
                                },
                                "parentId": "5fe49a0e2694b0755a504876",
                                "slotId": "hideout",
                                "location": {
                                    "x": 4,
                                    "y": 51,
                                    "r": "Horizontal",
                                    "isSearched": true
                                }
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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
                                "parentId": "5fe49a0e2694b0755a504876",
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

        this.logger.success("Profile 02: [Special Operations Forces '5' Unheard] enabled.")
    }
}