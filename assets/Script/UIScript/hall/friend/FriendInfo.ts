import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FriendInfo extends cc.Component {

    @property(cc.Label)
	player_name: cc.Label = null;

    @property(cc.Label)
	player_id: cc.Label = null;

    @property(cc.Node)
	player_icon: cc.Node = null;

    @property(cc.Label)
	lab_wx: cc.Label = null;

    @property(cc.Label)
	lab_qq: cc.Label = null;

    @property(cc.Label)
	todayIncome: cc.Label = null;

    @property(cc.Label)
	allIncome: cc.Label = null;

    @property(cc.Label)
	teamAll: cc.Label = null;

    @property(cc.Label)
	registTime: cc.Label = null;

    @property(cc.Label)
	loginTime: cc.Label = null;

    @property(cc.Label)
	isSon: cc.Label = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data:any) {
        if(cc.isValid(this.player_name))this.player_name.string = data.name;
        if(cc.isValid(this.player_icon))CocosHelper.loadImage(data.headImageUrl, this.player_icon.getComponent(cc.Sprite));
        if(cc.isValid(this.player_id))this.player_id.string = data.userNo;
        if(cc.isValid(this.lab_wx))this.lab_wx.string = data.wx;
        if(cc.isValid(this.lab_qq))this.lab_qq.string = data.qq;
        if(cc.isValid(this.todayIncome))this.todayIncome.string = data.todayIncome;
        if(cc.isValid(this.allIncome))this.allIncome.string = data.allIncome;
        if(cc.isValid(this.teamAll))this.teamAll.string = data.teamAll;
        if(cc.isValid(this.registTime))this.registTime.string = data.registTime;
        if(cc.isValid(this.loginTime))this.loginTime.string = data.loginTime;
        if(cc.isValid(this.isSon))this.isSon.string = data.isSon;
        

    }

    // update (dt) {}
}
