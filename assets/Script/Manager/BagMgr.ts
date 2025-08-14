import { ItemSpecies } from "../UIScript/hall/item/ItemInfo";
import GameMgr from "./GameMgr";

export class BagMgr {
    public materials = [];//材料道具
    public potions   = [];//丹药道具
    public others    = [];//其他道具

    private static _instance: BagMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new BagMgr();
        }
        return this._instance;
    }
    
    sortSetBagItem() {
        this.materials = [];
        this.potions = [];
        this.others = [];
        let backPackInfo = GameMgr.dataModalMgr.userInfo.backPackInfo;
        for(let i = 0; i < backPackInfo.length; i++) {
            let info = backPackInfo[i];
            if(info.type == ItemSpecies.material) {
                this.materials.push(info);
            } else if(info.type == ItemSpecies.pill) {
                this.potions.push(info);
            } else if(info.type == ItemSpecies.other) {
                this.others.push(info);
            }
        }
    }
    /**
     * 获取背包道具信息
     * @param id 
     */
    public getBagItemInfoById(id:number) {
        for(let i = 0; i < this.materials.length; i++) {
            if(id == this.materials[i].id) {
                return this.materials[i];
            }
        }

        for(let i = 0; i < this.potions.length; i++) {
            if(id == this.potions[i].id) {
                return this.potions[i];
            }
        }

        for(let i = 0; i < this.others.length; i++) {
            if(id == this.others[i].id) {
                return this.others[i];
            }
        }

        return null;
    }


}

