// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import Hall_Auto from "../../AutoScripts/Hall_Auto";
import { UIScreen } from "../../Common/UIForm";
import FormMgr from "../../Manager/FormMgr";
import GameMgr from "../../Manager/GameMgr";
import { NativeMgr } from "../../Manager/NativeMgr";
import NoviceGuideMgr from "../../Manager/NoviceGuideMgr";
import { SkillsMgr } from "../../Manager/SkillsMgr";
import WindowMgr from "../../Manager/WindowMgr";
import { EventCenter } from "../../Net/EventCenter";
import { GameMessageID } from "../../Net/GameMessageID";
import UIConfig from "../../UIConfig";
import CocosHelper from "../../Utils/CocosHelper";
import Alert from "../alert/Alert";
import MoveingTips from "../alert/MoveingTips";
import Login from "../login/Login";
import { CombatType } from "./combat/CombatPanel";
import { ItemsId } from "./GetRewardsTips";
import * as CryptoJS from 'crypto-js';

const { ccclass, property } = cc._decorator;

@ccclass
export default class Hall extends UIScreen {

    view: Hall_Auto;
    private _nodePos: any;
    // LIFE-CYCLE CALLBACKS:

    @property([cc.Material])
    pointMaterial: cc.Material[] = new Array<cc.Material>(2);

    @property(cc.Prefab)
    itemCoin: cc.Prefab = null;
    _itemCoinPool: cc.NodePool = null;

    @property(cc.Vec3)
    startPos: cc.Vec3 = null


    _curMapId = 2;

    _lastPointInfo = null;
    _autoNextPoint = false;

    onLoad() {
        FormMgr.open(UIConfig.BottomBtns);

        this._nodePos = {};
        this._nodePos.left = this.view.LeftBtns.position;
        this._nodePos.right = this.view.RightBtns.position;
        this._itemCoinPool = new cc.NodePool();
    }

    public onShow(params: any): void {
    }

    start() {
        this.bindBtnsEvent();
        this.initNetEvents();
        // /**
        //  * 测试
        //  * */
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_BAG_INFO, {});
        // console.log('getCardInfoById:',GameMgr.dataModalMgr.getCardInfoById(17))
        this.checkSkillsState();
        this.updateExpAndMp();
        if (!GameMgr.dataModalMgr.userInfo.authentication) {
            // FormMgr.open(UIConfig.RealInfoPanel);
            console.log('UIConfig.RealInfoPanel:', UIConfig.RealInfoPanel)
        }

        this.scheduleOnce(() => {
            this.showIcons();
        }, 0)

        this.updateBoxReward();
        this.schedule(this.updateBoxReward, 1);
        this.schedule(this.skillHeartbeat, 1)

        if (cc.sys.isNative && GameMgr.dataModalMgr.isBindALi == 0) {
            // await FormMgr.open(UIConfig.BindAliPayPanel);
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetAuthInfo, {});
        }
        if (!CC_DEV)
            this.checkIdAuth()

    }

    updateBoxReward() {
        let curTime = CocosHelper.getCurrentTime();
        let lastTime = GameMgr.dataModalMgr.userInfo.lastReceiveBoxTime;
        let time = Math.floor((curTime - lastTime) / 1000);
        // if (time >= 600) {
        //     this.view.CoinNode1.active = true;
        // } else {
        //     this.view.CoinNode1.active = false;
        //     this.view.CoinNode2.active = false;
        // }
        // if (time > 1800) {
        //     this.view.CoinNode2.active = true;
        // }
    }




    showIcons() {
        // CocosHelper.stopTween(this.view.Info);
        CocosHelper.stopTween(this.view.LeftBtns);
        CocosHelper.stopTween(this.view.RightBtns);

        // this.view.Info.y = this._nodePos.info.y + 150;
        this.view.LeftBtns.x = this._nodePos.left.x - 150;
        this.view.RightBtns.x = this._nodePos.right.x + 150;
        // CocosHelper.runTweenSync(this.view.Info, cc.tween().to(.4, { y: this._nodePos.info.y }, cc.easeIn(5)));
        CocosHelper.runTweenSync(this.view.LeftBtns, cc.tween().to(.4, { x: this._nodePos.left.x }, cc.easeIn(5)));
        CocosHelper.runTweenSync(this.view.RightBtns, cc.tween().to(.4, { x: this._nodePos.right.x }, cc.easeIn(5)));

    }
    getCurCheckPoint() {
        this.unschedule(this.playCoinAnim);
        if (GameMgr.dataModalMgr.userInfo.checkpointInfo.mapId != this._curMapId) {
            let checkpointNode = this.node.getChildByName("checkpointNode");
            checkpointNode.getChildByName(`bg${this._curMapId}`).active = false;
            this._curMapId = GameMgr.dataModalMgr.userInfo.checkpointInfo.mapId;
            checkpointNode.getChildByName(`bg${this._curMapId}`).active = true;
        }

        let chapterNode = this.node.getChildByName("checkpointNode").getChildByName(`bg${this._curMapId}`);
        for (let i = 0; i < chapterNode.childrenCount; ++i) {
            if ((i + 1) < GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint2) {
                chapterNode.children[i].getComponent(cc.Sprite).setMaterial(0, this.pointMaterial[0]);
            } else {
                chapterNode.children[i].getComponent(cc.Sprite).setMaterial(0, this.pointMaterial[1]);
            }
        }
        let node = chapterNode.getChildByName(`${GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint2}`);
        // CocosHelper.runTweenSync(this.view.index, cc.tween().to(0.5, { position: node.position }).call(() => {
        //     if (this._autoNextPoint) {
        //         FormMgr.open(UIConfig.CombatPanel, {
        //             combatType: CombatType.zhuxian,
        //         })
        //     }
        // }));

        this._lastPointInfo = GameMgr.dataModalMgr.userInfo.checkpointInfo;
        // this.view.pointName.string = `${GameMgr.dataModalMgr.userInfo.checkpointInfo.name} 第${GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint2}关`;
        // this.view.pointChapter.string = `第${GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint1}回`;
        this.schedule(this.playCoinAnim, 5)
    }

    changeCurCheckPoint(checkpointInfo, bool) {
        this._autoNextPoint = bool;
        GameMgr.dataModalMgr.userInfo.checkpointInfo = checkpointInfo;
        // for (let i = 0; i < this._lastPointInfo.getItem.length; ++i) {
        //     if (this._lastPointInfo.getItem[i].id == ItemsId.coin) {
        //         this.view.tipCoin.getChildByName("curLabel").getComponent(cc.Label).string = this._lastPointInfo.awaitItem[i].number;
        //     }
        //     if (this._lastPointInfo.getItem[i].id == ItemsId.roleExp) {
        //         this.view.tipRoleExp.getChildByName("curLabel").getComponent(cc.Label).string = this._lastPointInfo.awaitItem[i].number;
        //     }
        // }

        // for (let i = 0; i < GameMgr.dataModalMgr.userInfo.checkpointInfo.getItem.length; ++i) {
        //     if (GameMgr.dataModalMgr.userInfo.checkpointInfo.getItem[i].id == ItemsId.coin) {
        //         this.view.tipCoin.getChildByName("nextLabel").getComponent(cc.Label).string = GameMgr.dataModalMgr.userInfo.checkpointInfo.awaitItem[i].number;
        //     }
        //     if (GameMgr.dataModalMgr.userInfo.checkpointInfo.getItem[i].id == ItemsId.roleExp) {
        //         this.view.tipRoleExp.getChildByName("nextLabel").getComponent(cc.Label).string = GameMgr.dataModalMgr.userInfo.checkpointInfo.awaitItem[i].number;
        //     }
        // }

        // this.view.tipExp.getChildByName("curLabel").getComponent(cc.Label).string = this._lastPointInfo.awaitExp;
        // this.view.tipExp.getChildByName("nextLabel").getComponent(cc.Label).string = GameMgr.dataModalMgr.userInfo.checkpointInfo.awaitExp;
        // this.scheduleOnce(() => {
        //     this.view.tipExp.opacity = 255;
        //     CocosHelper.runTweenSync(this.view.tipExp, cc.tween().to(1, { y: 0, opacity: 0 }).call(() => {
        //         // this.view.tipExp.opacity = 0;
        //         this.view.tipExp.position = cc.v3(0, -120);
        //     }));
        // }, 0.5)
        // this.scheduleOnce(() => {
        //     this.view.tipRoleExp.opacity = 255;
        //     CocosHelper.runTweenSync(this.view.tipRoleExp, cc.tween().to(1, { y: 0, opacity: 0 }).call(() => {
        //         // this.view.tipExp.opacity = 0;
        //         this.view.tipRoleExp.position = cc.v3(0, -120);
        //     }));
        // }, 1)
        // this.scheduleOnce(() => {
        //     this.view.tipCoin.opacity = 255;
        //     CocosHelper.runTweenSync(this.view.tipCoin, cc.tween().to(1, { y: 0, opacity: 0 }).call(() => {
        //         // this.view.tipExp.opacity = 0;
        //         this.view.tipCoin.position = cc.v3(0, -120);
        //     }));
        // }, 1.5)


        // this.getCurCheckPoint();
    }

    playCoinAnim() {
        let num = Math.floor(Math.random() * (10 - 3) + 1) + 3;
        for (let i = 0; i < num; ++i) {
            let node = this.getItemCoinNode();
            this.node.addChild(node)
            node.active = true;
            let limitX = Math.floor(Math.random() * (20 + 20) + 1) - 20;
            let limitY = Math.floor(Math.random() * (20 + 20) + 1) - 20;
            // node.position = new cc.Vec3(this.view.index.position.x + limitX, this.view.index.position.y + limitY);
            // let endPos = this.view.chest.node.parent.position;

            // CocosHelper.runTweenSync(node, cc.tween().to(0.2, { y: node.position.y + 100 }).to(0.2, { scaleX: -1 }).to(0.2, { scaleX: 1 }).to(1, { position: endPos }, cc.easeBackIn()).call(() => {
            //     node.active = false;
            //     this.removeItemCoinNode(node);
            // }))
        }
    }


    getItemCoinNode() {
        if (this._itemCoinPool.size() > 0) {
            return this._itemCoinPool.get();
        } else {
            return cc.instantiate(this.itemCoin);
        }
    }
    removeItemCoinNode(np: cc.Node) {
        this._itemCoinPool.put(np);
    }

    GetQQQUNCallback(data) {
        // Alert.popUp(0, `官方Q群:${data}`, () => { });
    }

    initNetEvents() {
        EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        EventCenter.on("updatePlayer", this.updatePlayer, this);
        EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        EventCenter.on(GameMessageID.ADD_QQ_GROUP, this.GetQQQUNCallback, this);
        EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);

        EventCenter.on(GameMessageID.FREE_SKILLS, this.freeSkillsResult, this);

        EventCenter.on("updateSkills", this.checkSkillsState, this);
        EventCenter.on(GameMessageID.OPEN_VIP, this.updateUserVip, this);
        EventCenter.on('setIdfa', this.onIosIdfa, this)
    }

    onIosIdfa(idfa:string) {
        let pid = '22194'
        let ptype = '1'
        let deviceid = idfa
        let userid = GameMgr.dataModalMgr.userInfo.userId
        let appkey = 'PCDDXW5_WJXL_22194'
        let keycode = CryptoJS.MD5(pid + deviceid + ptype + userid + appkey).toString()
        let url = `https://sdkapi.xiangwanyx.com/Pages/IntegralWall/IW_Awall_adList.aspx?pid=${pid}&deviceid=${deviceid}&ptype=${ptype}&userid=${userid}&keycode=${keycode}`
        NativeMgr.callNativeClass('AppController', 'openUrl', url)
    }

    iosShowPlay() {
        NativeMgr.callNativeClass('AppController', 'getIDFA')
    }

    bindBtnsEvent() {

        //试玩
        this.view.btn_play.addClick(() => {
            // this.iosShowPlay()
            // MoveingTips.popUp('敬请期待')
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                NativeMgr.showXWPlay()
            } else {
                this.iosShowPlay()
            }
        }, this)
        //任务
        this.view.btn_task.addClick(async () => {
            await FormMgr.open(UIConfig.TaskPanel)
        }, this)
        //公告
        this.view.btn_notice.addClick(async () => {
            await FormMgr.open(UIConfig.NoticePanel)
        }, this)

        //召唤
        // this.view.btn8.addClick(async () => {
        //     await FormMgr.open(UIConfig.SummonPanel)
        // }, this)

        //邮件
        this.view.btn_mail.addClick(async () => {
            await FormMgr.open(UIConfig.MailPanel)
        }, this)

        //排行榜
        this.view.btn_rank.addClick(async () => {
            await FormMgr.open(UIConfig.RankPanel, 9)
        }, this)

        //炼制
        this.view.btn_refine.addClick(async () => {
            await FormMgr.open(UIConfig.RefinePanel)
        }, this)

        //背包
        this.view.btn_bag.addClick(async () => {
            await FormMgr.open(UIConfig.BagPanel);
        }, this)

        //好友
        this.view.btn_friend.addClick(async () => {
            await FormMgr.open(UIConfig.FriendPanel)
        }, this)

        //宝藏
        this.view.btn_treasure.addClick(async () => {
            await FormMgr.open(UIConfig.TreasurePanel);
        }, this)

        //签到
        this.view.btn_sign.addClick(async () => {
            // NativeMgr.showDyPlay();
            await FormMgr.open(UIConfig.SignPanel)
        }, this)

        //打卡
        this.view.btn_clock.addClick(async () => {
            await FormMgr.open(UIConfig.ClockInPanel)
        }, this)

        //达人
        this.view.btn_expert.addClick(async () => {
            // await FormMgr.open(UIConfig.PrivilegeCardPanel)
            await FormMgr.open(UIConfig.ExpertPanel)
        }, this)

        //添加经验
        this.view.addexp.addClick(async () => {
            await FormMgr.open(UIConfig.ExpMpQuickPanelPop, 0)
        }, this)

        //添加体力
        this.view.addtili.addClick(async () => {
            await FormMgr.open(UIConfig.ExpMpQuickPanelPop, 1)
        }, this)

        //添加灵力
        this.view.addlingli.addClick(async () => {
            await FormMgr.open(UIConfig.ExpMpQuickPanelPop, 2)
        }, this)

        //技能记录
        this.view.btnSkillRecord.addClick(async () => {
            await FormMgr.open(UIConfig.SkillRecordPanel)
        }, this)

        //技能1
        this.view.btnSkill1.addClick(async () => {
            await FormMgr.open(UIConfig.SkillDetailsPanel, 1)
            // await FormMgr.open(UIConfig.RankPanel, 7)
        }, this)

        //技能2
        this.view.btnSkill2.addClick(async () => {
            await FormMgr.open(UIConfig.SkillDetailsPanel, 2)
            // await FormMgr.open(UIConfig.RankPanel, 7)
        }, this)

        //技能3
        this.view.btnSkill3.addClick(async () => {
            await FormMgr.open(UIConfig.SkillDetailsPanel, 3)
            // await FormMgr.open(UIConfig.RankPanel, 7)
        }, this)

        //技能4
        this.view.btnSkill4.addClick(async () => {
            await FormMgr.open(UIConfig.SkillDetailsPanel, 4)
            // await FormMgr.open(UIConfig.RankPanel, 7)
        }, this)

        //技能5
        this.view.btnSkill5.addClick(async () => {
            await FormMgr.open(UIConfig.SkillDetailsPanel, 5)
            // await FormMgr.open(UIConfig.RankPanel, 7)
        }, this)


    }

    checkIdAuth() {
        if (GameMgr.dataModalMgr.userInfo.authentication != 1) {
            FormMgr.open(UIConfig.NameAttestation)
        } else if (!GameMgr.dataModalMgr.userInfo.parentId) {
            FormMgr.open(UIConfig.InvitationCodePanel)
        }
    }
    sendAuthCode(authCode) {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.SendAuthCode, { result: authCode });
    }

    getAuthInfo(data) {
        NativeMgr.getAuthCode(data);
    }

    updateUserVip() {
        if (GameMgr.dataModalMgr.userInfo.vip1 > 0) {
            let skillCount = GameMgr.dataModalMgr.userInfo.skillCount;
            for (let i = 0; i < skillCount.length; i++) {
                let s = skillCount[i]
                s && (s.remainingUses += 20)
            }
            this.checkSkillsState()
        }
    }

    checkSkillsState() {
        for (let i = 0; i < this.view.skills.length; i++) {
            var skill = this.view.skills[i];
            let lab_state = skill.getChildByName('lab_state');
            let skill_ash = skill.getChildByName('skill_ash');
            let skill_count = skill.getChildByName('skill_count');
            let isStudy: boolean = SkillsMgr.ins.checkSkillIsStudy(i + 1);
            skill_count.getComponent(cc.Label).string = isStudy ? SkillsMgr.ins.getSkillRemaining(i + 1).toString() : "";
            lab_state.getComponent(cc.Label).string = isStudy ? "" : "未学习";
            skill_ash.active = !isStudy;
        }
    }

    updateExpAndMp() {
        var curExp = GameMgr.dataModalMgr.userInfo.curExp;
        var curMp = GameMgr.dataModalMgr.userInfo.curMp;
        var curLingLi = GameMgr.dataModalMgr.userInfo.curLingLi;
        var curRealm = GameMgr.dataModalMgr.userInfo.realmName;
        this.view.expBar.progress = curExp / SkillsMgr.ins.maxExp;
        this.view.exp_value.string = `${curExp}/${SkillsMgr.ins.maxExp}`
        this.view.mpBar.progress = curMp / SkillsMgr.ins.maxMp;
        this.view.mp_value.string = `${curMp}/${SkillsMgr.ins.maxMp}`
        this.view.lingliBar.progress = curLingLi / SkillsMgr.ins.maxLingLi;
        this.view.lingli_value.string = `${curLingLi}/${SkillsMgr.ins.maxLingLi}`
        this.view.lab_lv.string = curRealm;
    }

    updatePlayer(msg: any) {
        if (msg) {
            GameMgr.dataModalMgr.userInfo.curMp = msg.mp;
            GameMgr.dataModalMgr.userInfo.curExp = msg.exp;
            GameMgr.dataModalMgr.userInfo.curLingLi = msg.spirit;
            GameMgr.dataModalMgr.userInfo.realmName = msg.realmName
            this.updateExpAndMp();
        }

    }

    curTiem: number = 0;
    totalTime: number = 0;
    skillHeartbeat() {
        var time = new Date().getTime();
        if (this.curTiem > 0) {
            this.totalTime += (time - this.curTiem) / 1000;
        } else {
            this.totalTime = 1;
        }
        this.curTiem = time;
        if (Math.round(this.totalTime) >= 4) {
            if (SkillsMgr.ins.checkIsFreeSkill()) {
                this.curTiem = 0;
                this.totalTime = 0;
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.FREE_SKILLS, {});
            }
        }
    }

    freeSkillsResult(msg: any) {
        let skillInfo = GameMgr.dataModalMgr.userInfo.getSkillById(msg.skillId)
        if (!skillInfo) return
        this.view.skilAni.node.active = true
        CocosHelper.setItemIcon(`Items/${3 + msg.skillId}`, this.view.flyItem)
        this.view.skilAni.setAnimation(0, 'skill' + msg.skillId, false)
        this.view.skilAni.setCompleteListener(() => {
            console.log("skill ani end")
            this.playFlyItem()
            this.view.skilAni.node.active = false
        })
        skillInfo.remainingUses = msg.remaining;
        let skillNode = this.view.skills[msg.skillId - 1]
        let isStudy: boolean = SkillsMgr.ins.checkSkillIsStudy(msg.skillId);

        let skill_count = skillNode.getChildByName('skill_count');
        skill_count.getComponent(cc.Label).string = isStudy ? msg.remaining : ""
        let skill = GameMgr.dataModalMgr.getSkillTableById(msg.skillId);
        this.updateExpAndMp();
        // MoveingTips.popUp(`${skill.name}释放成功，还剩${msg.remaining}次`);
    }

    playFlyItem() {
        this.view.flyItem.node.active = true
        this.view.flyItem.node.position = this.startPos
        let wp = this.view.btn_bag.node.convertToWorldSpaceAR(cc.v3())
        let endpos = this.node.convertToNodeSpaceAR(wp)
        CocosHelper.runTweenSync(this.view.flyItem.node, cc.tween(this.view.flyItem.node).to(0.5, { position: endpos }).call(() => {
            CocosHelper.runTweenSync(this.view.btn_bag.node, cc.tween(this.view.btn_bag.node).to(0.1, { scale: 1.1 }).to(0.1, { scale: 1 }))
            this.view.flyItem.node.active = false
        }))
    }
    // update (dt) {}
}
