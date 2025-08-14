// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemRoleCodexPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>(4);

    @property([cc.Material])
    spriteMaterial: cc.Material[] = Array<cc.Material>(2);

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        // cc.log(data);
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let roleImg = this.itemList[i].getChildByName("RoleCard").getChildByName("Role");
                let roleName = this.itemList[i].getChildByName("RoleCard").getChildByName("RoleLabel");
                let roleQuality = this.itemList[i].getChildByName("RoleCard").getChildByName("QualityBg");
                let roleFaction = this.itemList[i].getChildByName("RoleCard").getChildByName("Factions");
                CocosHelper.setRoleIcon(`RoleImg/${data[i].pic}`, roleImg.getComponent(cc.Sprite));
                CocosHelper.setRoleIcon(`RoleQuality/quality${data[i].quality - 1}`, roleQuality.getComponent(cc.Sprite));
                CocosHelper.setRoleIcon(`Factions/faction${data[i].factions}`, roleFaction.getComponent(cc.Sprite));
                roleName.getComponent(cc.Label).string = data[i].name;
                let bool = GameMgr.dataModalMgr.userInfo.checkRoleCardInfoByCardId(data[i].id);
                if(bool){
                    roleImg.getComponent(cc.Sprite).setMaterial(0, this.spriteMaterial[1]);
                }else{
                    roleImg.getComponent(cc.Sprite).setMaterial(0, this.spriteMaterial[0]);
                }


                // this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.CardInfo, { cardId: data[i].id });
                // }, this.itemList[i])
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    // update (dt) {}
}
