

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SectContribute extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    // @property(cc.Node)
    // item_icon: cc.Node = null;

    @property(ButtonPlus)
    btn_confirm: ButtonPlus = null;

    @property(cc.Label)
    day_score: cc.Label = null;

    @property(cc.Label)
    yesterday_score: cc.Label = null;

    @property(cc.Label)
    yesterday_rank: cc.Label = null;

    @property(cc.Label)
    can_receive: cc.Label = null;

    @property(cc.Label)
    skill: cc.Label = null;

    @property(cc.Label)
    xl: cc.Label = null;

    day_score_num = 0;
    yesterday_score_num = 0;
    yesterday_rank_num = 0;
    can_receive_num = 0;
    skill_num = 0
    xl_num = 0

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateSectContribute();

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.SECT_LOOK_GET_DEVOTE, {});
    }

    public onShow(params: any): void {
        // this.sect_data = params;
        // this.seatIndex = params.seatIndex,
        // this.addSpeedItem = params.addSpeedItem
    }

    updateSectContribute() {
        // CocosHelper.setItemIcon(`Items/${this.addSpeedItem}`, this.item_icon.getComponent(cc.Sprite));
        this.day_score.string = `今日实时贡献：${this.day_score_num}`;
        this.yesterday_score.string = `昨日积分：${this.yesterday_score_num}`;
        this.yesterday_rank.string = `昨日排名：${this.yesterday_rank_num}`;
        this.can_receive.string = `宗门战场贡献：${this.can_receive_num}`;
        this.skill.string = `宗门修炼贡献：${this.skill_num}`;
        this.xl.string = `宗门仙灵贡献：${this.xl_num}`;
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_confirm.addClick(async () => {
            if (this.can_receive_num > 0 || this.skill_num > 0 || this.xl_num > 0) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.SECT_GET_DEVOTE, {});
            } else {
                MoveingTips.popUp("贡献不足")
            }
        }, this)

    }

    onClose() {
        this.closeSelf();
    }

    sectLookGetDevote(msg: any) {
        this.day_score_num = msg.todayScore;
        this.yesterday_score_num = msg.yesterdayScore;
        this.yesterday_rank_num = msg.yesterdayRank;
        this.can_receive_num = msg.canReceive;//宗门战场
        this.skill_num = msg.skillScore //宗门修炼
        this.xl_num = msg.xlScore//宗门仙灵
        this.updateSectContribute();
    }

    sectGetDevote(msg: any) {
        this.can_receive_num = 0;
        this.skill_num = 0 //宗门修炼
        this.xl_num = 0//宗门仙灵
        this.updateSectContribute();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.SECT_LOOK_GET_DEVOTE, this.sectLookGetDevote, this);
        EventCenter.on(GameMessageID.SECT_GET_DEVOTE, this.sectGetDevote, this);
    }

    // update (dt) {}
}
