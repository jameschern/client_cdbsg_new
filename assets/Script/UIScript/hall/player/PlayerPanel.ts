

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIFixed, UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SectMgr } from "../../../Manager/SectMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class PlayerPanel extends UIFixed {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    //上级
    @property(cc.Sprite)
    head_img: cc.Sprite = null;

    @property(cc.Label)
    player_name: cc.Label = null;

    @property(cc.Label)
    player_id: cc.Label = null;

    //我的头像
    @property(cc.Sprite)
    sect_head: cc.Sprite = null;

    @property(cc.Label)
    sect_name: cc.Label = null;

    @property(cc.Label)
    clan_name: cc.Label = null;

    @property(ButtonPlus)
    btn_others: ButtonPlus = null;

    @property(ButtonPlus)
    btn_sect: ButtonPlus = null;

    @property(ButtonPlus)
    btn_number: ButtonPlus = null;

    @property(ButtonPlus)
    btn_update: ButtonPlus = null;

    @property(ButtonPlus)
    btn_qq: ButtonPlus = null;

    @property(ButtonPlus)
    btn_id: ButtonPlus = null;

    @property(ButtonPlus)
    btn_setting: ButtonPlus = null;

    @property(ButtonPlus)
    btn_sound: ButtonPlus = null;

    // referrer:any = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MY_SECT_INFO, {});
        CocosHelper.loadImage(GameMgr.dataModalMgr.userInfo.headUrl, this.sect_head);
    }

    mySectInfo(msg: any) {
        if (msg.referrer && msg.clan) {
            SectMgr.ins.clan = msg.clan;
            SectMgr.ins.referrer = msg.referrer;
            this.player_id.string = GameMgr.dataModalMgr.userInfo.parentNo ?? '';
            this.player_name.string = msg.referrer.name ?? '';
            CocosHelper.loadImage(msg.referrer.headImageUrl, this.head_img);
            // this.clan_name.string = msg.clan.clanName;
            this.sect_name.string = msg.clan.clanName + SectMgr.ins.roleArr[GameMgr.dataModalMgr.clanRole];
        }

    }
    initNetEvents() {
        EventCenter.on(GameMessageID.MY_SECT_INFO, this.mySectInfo, this);
    }

    bindBtnsEvent() {

        this.btn_exit.addClick(async () => {
            this.closeSelf();
        }, this)

        //联系他人
        this.btn_others.addClick(async () => {
            await FormMgr.open(UIConfig.MyInviter, {
                name: SectMgr.ins.referrer.name ?? '',
                wechatId: GameMgr.dataModalMgr.userInfo.parentWx ?? "",
                qq: GameMgr.dataModalMgr.userInfo.parentQQ,
                headImageUrl: SectMgr.ins.referrer.headImageUrl ?? ''
            })
        }, this)

        //进入宗门
        this.btn_sect.addClick(async () => {
            EventCenter.emit("joinSectPanel");
        }, this)

        //靓号
        this.btn_number.addClick(async () => {
            await FormMgr.open(UIConfig.BeautifulNumberList)
        }, this)

        //检查更新
        this.btn_update.addClick(async () => {
            await FormMgr.open(UIConfig.CheckUpdate)
        }, this)

        //加入qq群
        this.btn_qq.addClick(async () => {
            await FormMgr.open(UIConfig.AddQQGroup)
        }, this)

        //身份认证
        this.btn_id.addClick(async () => {
            if (!GameMgr.dataModalMgr.userInfo.authentication) {
                await FormMgr.open(UIConfig.IDAttestation)
            } else {
                await FormMgr.open(UIConfig.SuccessAttestation)
            }

        }, this)

        //设置
        this.btn_setting.addClick(async () => {
            await FormMgr.open(UIConfig.SettingPanel)
        }, this)

        this.btn_sound.addClick(() => {
            FormMgr.open(UIConfig.SoundPanel)
        }, this)
    }



    // update (dt) {}
}
