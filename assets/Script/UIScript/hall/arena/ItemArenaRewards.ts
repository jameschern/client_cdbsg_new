// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemArenaRewards extends cc.Component {

    @property(cc.Label)
    lab_rank: cc.Label = null;

    @property([cc.Node])
    itemsNode: cc.Node[] = new Array<cc.Node>();

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        this.lab_rank.string = data.rank;

        cc.log(data);
        for(let i = 0 ; i < this.itemsNode.length;++i){
            if(i < data.reward.length){
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.itemsNode[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.itemsNode[i].getComponentInChildren(cc.Sprite));
                this.itemsNode[i].getComponentInChildren(cc.Label).string = data.reward[i].number;
                this.itemsNode[i].getComponent(ButtonPlus).addClick(()=>{
                    FormMgr.open(UIConfig.ItemInfo, {
                        id: data.reward[i].id,
                        type: data.reward[i].type,
                        onlyShow: true,
                    })
                },this)

                this.itemsNode[i].active = true;
            }else{
                this.itemsNode[i].active = false;
            }
        }
    }

    // update (dt) {}
}
