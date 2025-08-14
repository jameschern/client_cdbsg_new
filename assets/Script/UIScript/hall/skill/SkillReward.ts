import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SkillReward extends cc.Component {


    @property(cc.Node)
	icon: cc.Node = null;

    @property(cc.Label)
	num: cc.Label = null;
    
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        CocosHelper.setItemIcon(`Items/${data.id}`, this.icon.getComponent(cc.Sprite));//skill
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data.id);
        data.type = itemInfo.type; 
        this.num.string = data.number
        this.getComponent(ButtonPlus).addClick(() => {
            FormMgr.open(UIConfig.ItemInfo, data)
        }, this)
    }

    // update (dt) {}
}
