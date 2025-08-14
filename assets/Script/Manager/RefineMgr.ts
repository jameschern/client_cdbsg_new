import { ItemsId } from "../UIScript/hall/GetRewardsTips";
import { BagMgr } from "./BagMgr";
import GameMgr from "./GameMgr";

export class RefineMgr {
    public itemData = {}
    //可以炼制的丹药
    public props = [ItemsId.ID_PROP17, ItemsId.ID_PROP18, ItemsId.ID_PROP19, ItemsId.ID_PROP14, ItemsId.ID_PROP15, ItemsId.ID_PROP20, ItemsId.ID_PROP21]
    private static _instance: RefineMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new RefineMgr();
        }
        return this._instance;
    }

    /**
     * 获取炼制丹药配置
     */
    public get refineCfg() {
        this.itemData[ItemsId.ID_PROP14] = [ItemsId.ID_PROP13];
        this.itemData[ItemsId.ID_PROP15] = [ItemsId.ID_PROP14];
        this.itemData[ItemsId.ID_PROP17] = [ItemsId.ID_PROP4, ItemsId.ID_PROP5, ItemsId.ID_PROP6, ItemsId.ID_PROP7, ItemsId.ID_PROP8];
        this.itemData[ItemsId.ID_PROP18] = [ItemsId.ID_PROP17];
        this.itemData[ItemsId.ID_PROP19] = [ItemsId.ID_PROP18];
        this.itemData[ItemsId.ID_PROP20] = [ItemsId.ID_PROP9, ItemsId.ID_PROP10, ItemsId.ID_PROP11];
        this.itemData[ItemsId.ID_PROP21] = [ItemsId.ID_PROP22, ItemsId.ID_PROP23, ItemsId.ID_PROP24];
        return this.itemData;
    }

    public getRefineCount(itemId: number) {
        this.itemData[ItemsId.ID_PROP14] = [5];
        this.itemData[ItemsId.ID_PROP15] = [2];
        this.itemData[ItemsId.ID_PROP17] = [1, 1, 1, 1, 1];
        this.itemData[ItemsId.ID_PROP18] = [5];
        this.itemData[ItemsId.ID_PROP19] = [2];
        this.itemData[ItemsId.ID_PROP20] = [1, 1, 1];
        this.itemData[ItemsId.ID_PROP21] = [1, 1, 1];
        return this.itemData[itemId];
    }

    /**
     * 获取填充的材料
     * @param itemId 
     * @returns 
     */
    public getAddRefineMaterial(itemId: number) {
        return this.refineCfg[itemId];
    }

    /**
     * 判断是否可以炼制
     */
    isRefine(itemId: number): boolean {
        let isFlag: boolean = true;
        let arr = this.getAddRefineMaterial(itemId);
        for (let i = 0; i < arr.length; i++) {
            // let item = BagMgr.ins.getBagItemInfoById(arr[i]);
            // if(!item) return isFlag = false;
            let count = GameMgr.dataModalMgr.userInfo.getItemCount(arr[i])
            let arrCount = this.getRefineCount(itemId)
            if (count < arrCount[i]) {
                isFlag = false;
                break;
            }
        }
        return isFlag;
    }
    /**
     * 炼制红点
     */
    refineRedpoint(): boolean {
        for (let itemId in this.refineCfg) {
            if (!this.isRefine(Number(itemId))) {
                return true;
            }
        }
        return false;
    }
}

