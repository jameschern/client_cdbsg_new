

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import { SectMgr } from "../../../Manager/SectMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SectSetJob extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(ButtonPlus)
    btn_confirm: ButtonPlus = null;

    @property(ButtonPlus)
    btn_copywx: ButtonPlus = null;

    @property(ButtonPlus)
    btn_copyqq: ButtonPlus = null;

    @property(cc.Toggle)
    toggle1: cc.Toggle = null;

    @property(cc.Toggle)
    toggle2: cc.Toggle = null;

    @property(cc.Toggle)
    toggle3: cc.Toggle = null;

    @property(cc.Label)
    sect_info: cc.Label = null;

    @property(cc.Sprite)
    head: cc.Sprite = null;

    @property(cc.Label)
    nick: cc.Label = null;

    @property(cc.Label)
    qqlb: cc.Label = null;

    @property(cc.Label)
    wxlb: cc.Label = null;


    sect_data: any = null;

    job: number = 2;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateSectSetJob();
    }

    public onShow(params: any): void {
        this.sect_data = params;
        // this.seatIndex = params.seatIndex,
        // this.addSpeedItem = params.addSpeedItem
    }

    updateSectSetJob() {
        this.sect_info.string = `宗门贡献：${this.sect_data.score}身份：${SectMgr.ins.roleArr[this.sect_data.role]}`
        this.nick.string = this.sect_data.name
        this.qqlb.string = this.sect_data.qq ?? ""
        this.wxlb.string = this.sect_data.wx ?? ""
        CocosHelper.loadImage(this.sect_data.headImgUrl, this.head)
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.job = 2;
        }, this)
        this.toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.job = 3;
        }, this)
        this.toggle3.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.job = 4;
        }, this)

        this.btn_confirm.addClick(async () => {
            if (this.sect_data.userId == GameMgr.dataModalMgr.userInfo.userId) {
                MoveingTips.popUp("无法修改自己角色")
                return
            }
            let data = {
                targetUserId: this.sect_data.userId,
                newRole: this.job
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SECT_SET_JOB, data);
        }, this)

        this.btn_copyqq.addClick(() => {
            NativeMgr.copyTxt(this.qqlb.string)
            MoveingTips.popUp("复制成功")
        }, this)

        this.btn_copyqq.addClick(() => {
            NativeMgr.copyTxt(this.wxlb.string)
            MoveingTips.popUp("复制成功")
        }, this)
    }

    onClose() {
        this.closeSelf();
    }
    sectSetJob() {
        MoveingTips.popUp("设置成功")
        this.onClose()
        EventCenter.emit("updateSectList")
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.SECT_SET_JOB, this.sectSetJob, this);
    }

    // update (dt) {}
}
