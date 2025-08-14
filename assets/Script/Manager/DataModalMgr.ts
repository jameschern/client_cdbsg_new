import { UserInfo } from "../DataModal/DataUser";
import { EventCenter } from "../Net/EventCenter";
import { WsSocketMgr } from "../Net/WsSocketMgr";
import { ItemSpecies } from "../UIScript/hall/item/ItemInfo";
import CocosHelper from "../Utils/CocosHelper";

export class DataModalMgr {
    public version: string;//版本
    public hotUrl: string;//热更地址
    public shareUrl: string;//分享地址
    public downUrl: string;//下载地址
    public curTaskId: number;
    public adClickTime: number = 0;
    public socketMar: WsSocketMgr;//socket管理
    public serverDiff: number;//服务器跟客户端的时间差
    public redMinderList: any;
    public notice: any;
    public aa: number;
    public isGameing: boolean = false;
    public exMax: number;
    public exLim: number;
    public dzGameOn: number = 0;
    public redPackageOn: number = 0;
    private _adCount: any;
    public miJinglastWeekTopThree: any = [];
    public isBindALi: number = 0;
    public cultivationConfig: any;
    public sy1 = 0;
    public sy2 = 0;
    public clanRole:number = 0
    public get adCount(): any {
        return this._adCount;
    }
    public set adCount(value: any) {
        this._adCount = value;
        EventCenter.emit("reflashAdLastCounts");
    }

    //用户信息
    public userInfo = new UserInfo();
    //配置表信息
    private gameConfig: any = {};
    public webImgList: any = {};

    initGameConfig() {
        let gameConfig = CocosHelper.getStorage("gameConfig");
        if (gameConfig) {
            this.gameConfig = gameConfig;
        }
        console.log('this.gameConfig:',this.gameConfig)
    }

    setGameConfig(data) {
        for (let key in data) {
            this.gameConfig[key] = data[key];
        }
        CocosHelper.setStorage("gameConfig", this.gameConfig)
    }
    getGameConfigVer() {
        let tableInfo = {};
        if (this.gameConfig) {
            for (let key in this.gameConfig) {
                tableInfo[key] = this.gameConfig[key].version;
            }
        }
        return tableInfo;
    }

    getCheckPointTableById(checkpointId) {
        let Data = null;
        if (this.gameConfig && this.gameConfig.checkpointTable) {
            let itemList = this.gameConfig.checkpointTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == checkpointId) {
                    Data = itemList[i];
                    break;
                }
            }
        }
        if (Data == null) cc.warn("配置表中找不到此 Id为:" + checkpointId);
        return Data;
    }
    /*cardTable
    checkpointTable
    equSynTable
    equipmentTable
    itemTable
    mineTable
    artifactTable
    skillTable
    */


    getSkillTableById(id) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.skillTable) {
            let itemList = this.gameConfig.skillTable.data;
            // cc.log(itemList)
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    getArtifactTableById(id) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.artifactTable) {
            let itemList = this.gameConfig.artifactTable.data;
            cc.log(itemList)
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    getEquipSynListByPos(pos) {
        let itemData = [];

        if (this.gameConfig && this.gameConfig.equSynTable) {
            let itemList = this.gameConfig.equSynTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].position == pos && itemList[i].isSyn) {
                    itemData.push(itemList[i]);
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + pos);
        itemData.sort((a, b) => {
            return a.equId - b.equId
        })
        return itemData;
    }

    public getHorseTableByIndex(id) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.petTable) {
            let itemList = this.gameConfig.petTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    public getMineTableByIndex(id) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.mineTable) {
            let itemList = this.gameConfig.mineTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    public getItemInfoAndItemPath(data) {
        let item = { itemInfo: { quality: 0, icon: 0, name: "" }, path: "", }
        // if (data.type == ItemSpecies.equip) {
        //     let info = this.getEquipInfoById(data.id);
        //     item.itemInfo.quality = info.quality;
        //     item.itemInfo.icon = info.icon;
        //     item.itemInfo.name = info.itemName;
        //     item.path = "Equip/equip_"
        // }
        if (data.type == ItemSpecies.currency || data.type == ItemSpecies.material || data.type == ItemSpecies.pill || data.type == ItemSpecies.other) {//
            if (data.id == 0) {
                item.itemInfo.quality = 1;
                item.itemInfo.icon = 0;
            } else {
                let info = this.getItemInfoById(data.id);
                item.itemInfo.quality = info.quality;
                item.itemInfo.icon = info.icon;
                item.itemInfo.name = info.name;
            }
            item.path = "Items/"
        }
        return item;
    }

    public getCardTable() {
        let list = [];
        if (this.gameConfig && this.gameConfig.cardTable) {
            let itemList = this.gameConfig.cardTable.data;
            for (let i = 0; i < itemList.length; i++) {
                list.push(itemList[i]);
            }
        }
        list = list.filter(item => item.quality >= 4)
        return list;
    }

    public getCardInfoById(id: number) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.cardTable) {
            let itemList = this.gameConfig.cardTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    public getEquipInfoById(id: number) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.equipmentTable) {
            let itemList = this.gameConfig.equipmentTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    //获取item信息 istrading是否可以交易
    public getItemInfoById(id: number) {
        let itemData = null;
        if (this.gameConfig && this.gameConfig.itemTable) {
            let itemList = this.gameConfig.itemTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].id == id) {
                    itemData = itemList[i];
                    break;
                }
            }
        }
        if (itemData == null) cc.warn("配置表中找不到此Item Id为:" + id);
        return itemData;
    }

    //获取所有可以交易的物品
    public getCanExchangeItems(type) {
        let list = [];
        if (this.gameConfig && this.gameConfig.itemTable) {
            let itemList = this.gameConfig.itemTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].isTrading == 1) {
                    if (type == -1) {
                        list.push(itemList[i]);
                    } else {
                        let beginType = type * 2;
                        let endType = (type + 1) * 2;
                        if (itemList[i].type > beginType && itemList[i].type <= endType) {
                            list.push(itemList[i]);
                        }
                    }
                }
            }
        }
        list.sort((a, b) => { return a.id - b.id });
        return list;
    }
    //获取所有在商店里购买的物品
    public getShopItemListByType(type) {
        let list = [];
        if (this.gameConfig && this.gameConfig.itemTable) {
            let itemList = this.gameConfig.itemTable.data;
            for (let i = 0; i < itemList.length; i++) {
                if (itemList[i].shopPrice != 0 || itemList[i].shopMagicPrice != 0) {
                    if (type == -1) {
                        list.push(itemList[i]);
                    } else {
                        let beginType = type * 2;
                        let endType = (type + 1) * 2;
                        if (itemList[i].type > beginType && itemList[i].type <= endType) {
                            list.push(itemList[i]);
                        }
                    }
                }
            }
        }
        list.sort((a, b) => { return a.id - b.id });
        return list;
    }

    //判断背包里是否满足所需的材料 多种
    public hasEnoughItemList(data: any, needItems: any) {
        let hasEnough = true;
        for (let i = 0; i < needItems.length; i++) {
            let hasIt = this.hasEnoughItem(data, needItems[i]);
            if (!hasIt) {
                hasEnough = false;
                break;
            }
        }
        return hasEnough;
    }
    //判断背包里是否满足所需的材料 单个
    public hasEnoughItem(data: any, needItem: any) {
        let hasIt = false;
        for (let i = 0; i < data.length; i++) {
            if (needItem.itemId == data[i].itemId) {
                if (data[i].number >= needItem.number) {
                    hasIt = true;
                } else {
                    hasIt = false;
                }
                break;
            }
        }
        return hasIt;
    }

    public _curV = 3;
    public canShow() {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            return true;
        } else if (cc.sys.os == cc.sys.OS_IOS) {
            if (this._curV == this.aa) {
                return false;
            } else {
                return true;
            }
        }
        return true;
    }
}

