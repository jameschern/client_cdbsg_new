// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import NoticePanel_Auto from "../../../AutoScripts/NoticePanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SkillsMgr } from "../../../Manager/SkillsMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import HttpHelper from "../../../Net/HttpHelper";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import SkillReward from "./SkillReward";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SkillDetailsPanel extends UIWindow {

    // view: NoticePanel_Auto;
    // LIFE-CYCLE CALLBACKS:
    @property(ButtonPlus)
    close: ButtonPlus = null;

    @property(ButtonPlus)
    btnLock: ButtonPlus = null;

    @property(ButtonPlus)
    btnStudy: ButtonPlus = null;

    @property(cc.Label)
    skill_name: cc.Label = null;

    @property(cc.Label)
    lab_use: cc.Label = null;

    @property(cc.Label)
    lab_state: cc.Label = null;

    @property(cc.Node)
    skill_item: cc.Node = null;

    @property(cc.Node)
    rewardNode: cc.Node = null;

    @property(cc.Prefab)
    reward_item: cc.Prefab = null;

    skillId: number = 0;


    onLoad() {
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();

    }

    public onShow(params: any): void {
        this.skillId = params;
        // if(params){
        //     cc.log(params)
        //     this.view.notice.string = params.notice.replace(/(\\n)/g, "\n");
        // }else{
        //     this.getNoticeInfo()
        // }
    }

    start() {
        this.updateInfo();
        this.bindBtnsEvent();
        this.initNetEvents();

    }

    updateInfo() {
        let skill = GameMgr.dataModalMgr.getSkillTableById(this.skillId);
        this.skill_name.string = skill.name;
        this.lab_use.string = `消耗体力：${skill.mpCost}` + '\n' + `消耗灵力：${skill.spiritCost}`
        let isStudy: boolean = SkillsMgr.ins.checkSkillIsStudy(this.skillId);
        this.lab_state.string = isStudy ? "已学习" : "学习";
        CocosHelper.setItemIcon(`Skill/skill${this.skillId}`, this.skill_item.getComponent(cc.Sprite));
        this.rewardNode.removeAllChildren();
        for (let i = 0; i < skill.rewards.length; i++) {
            if (this.skillId == i + 1) {
                let reward = skill.rewards[i]
                let reward_item = cc.instantiate(this.reward_item);
                reward_item.getComponent(SkillReward).setData(reward);
                this.rewardNode.addChild(reward_item);
            }
        }
    }
    bindBtnsEvent() {

        this.btnLock.addClick(async () => {
            console.log('锁定')
        }, this)

        this.btnStudy.addClick(async () => {

            if (SkillsMgr.ins.checkIsStudySkill(this.skillId)) {
                let data = {
                    // userId:GameMgr.dataModalMgr.userInfo.userId.toString(),
                    skillId: this.skillId
                }
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.STUDY_SKILLS, data);
            } else {
                // MoveingTips.popUp("道具不足");
            }

        }, this)

        this.close.addClick(() => {
            this.closeSelf();
        }, this)
    }
    // start() {

    // }


    initNetEvents() {
        EventCenter.on(GameMessageID.STUDY_SKILLS, this.skillsStudyResult, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        // EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        // EventCenter.on(GameMessageID.GetQQQUN, this.GetQQQUNCallback, this);
        // EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);
    }

    skillsStudyResult(msg) {
        SkillsMgr.ins.updateSkillCount(this.skillId, msg)
        this.updateInfo();
        EventCenter.emit("updateSkills");
        MoveingTips.popUp(msg.message);
    }

    getNoticeInfo() {
        // HttpHelper.httpGetForAddress("http://login2.hnzhuixiang.cn/ZY-GAME-BT","/getNotice", {}, (data) => {
        //     console.log(data);
        //     this.view.notice.string = data.data[0].context.replace(/(\\n)/g, "\n");
        // })
    }
}
// update (dt) {}

