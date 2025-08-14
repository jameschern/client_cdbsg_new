import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FriendListItem extends cc.Component {

    @property(cc.Node)
	player_icon: cc.Node = null;

    @property(cc.Label)
	player_name: cc.Label = null;

    @property(cc.Label)
	player_id: cc.Label = null;

    @property(cc.Label)
	skill_isopen: cc.Label = null;

    @property(cc.Label)
	cultivate_isopen: cc.Label = null;

    @property(cc.Label)
	isVip: cc.Label = null;

    price:number = 0;
    status:number = 0;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data:any) {
        CocosHelper.loadImage(data.headImageUrl, this.player_icon.getComponent(cc.Sprite));
        this.player_id.string = data.userNo;
        this.player_name.string = data.name;
        this.skill_isopen.string = data.isSkill == 0?"技能:已开通" :"技能:未开通";
        this.cultivate_isopen.string = data.isXl == 0?"修炼:已开通" :"修炼:未开通";
        this.isVip.string = data.vip1 == 0 ?"非会员":"会员";

    }

    // update (dt) {}
}
