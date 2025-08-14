import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SkillRecordItem extends cc.Component {


    @property(cc.Node)
	skill_icon: cc.Node = null;

    @property(cc.Label)
	lab_desc: cc.Label = null;

    @property(cc.Label)
	lab_time: cc.Label = null;

    @property(cc.Node)
	item_icon: cc.Node = null;

    @property(cc.Label)
	lab_count: cc.Label = null;
    
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data:any) {
        CocosHelper.setItemIcon(`Skill/skill${data.skillId}`, this.skill_icon.getComponent(cc.Sprite));
        let skill = GameMgr.dataModalMgr.getSkillTableById(data.skillId);
        this.lab_desc.string = `释放${skill.name}`;
        this.lab_time.string = data.createTime;
        let drop = data.drop[0];
        CocosHelper.setItemIcon(`Items/${drop.id}`, this.item_icon.getComponent(cc.Sprite));
        this.lab_count.string = `x${drop.number}`;
    }

    // update (dt) {}
}
