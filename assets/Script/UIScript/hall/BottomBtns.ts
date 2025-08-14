// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BottomBtns_Auto from "../../AutoScripts/BottomBtns_Auto";
import ButtonPlus from "../../Common/Components/ButtonPlus";
import { UITips, UIWindow } from "../../Common/UIForm";
import FormMgr from "../../Manager/FormMgr";
import GameMgr from "../../Manager/GameMgr";
import NoviceGuideMgr from "../../Manager/NoviceGuideMgr";
import RedPointMgr from "../../Manager/RedPointMgr";
import UIManager from "../../Manager/UIManager";
import { EventCenter } from "../../Net/EventCenter";
import { GameMessageID } from "../../Net/GameMessageID";
import UIConfig from "../../UIConfig";
import CocosHelper from "../../Utils/CocosHelper";
import MoveingTips from "../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class BottomBtns extends UITips {

    view: BottomBtns_Auto;

    @property(cc.Prefab)
    itemCoin: cc.Prefab = null;
    _itemCoinPool: cc.NodePool = null;

    protected onLoad(): void {
        this.initNetEvents();
        this.bindBtnEvents();
        this._itemCoinPool = new cc.NodePool();
    }

    start() {
        this.initInfo();
    }

    onDisable() {
        cc.log("BottomBtns onDisable");
    }


    initInfo() {
        this.view.player_name.string = GameMgr.dataModalMgr.userInfo.userName;
        this.view.player_id.string = `ID:${GameMgr.dataModalMgr.userInfo.userNo}`;
        if (GameMgr.dataModalMgr.userInfo.headUrl) {
            CocosHelper.loadImage(GameMgr.dataModalMgr.userInfo.headUrl, this.view.HeadImg);
        }


        this.userLingShiChange();
        this.userXianShiChange();
        this.userShenShiChange();
        this.userPowerChange();
        this.userLvChange();
        this.updateBtnLableColour(2);
        this.updateUserVip();
    }

    flyItem() {
        this.view.fly.active = true
        this.view.fly.position = cc.v3(0, 223)
        let wt = this.view.lingShiNum.node.convertToWorldSpaceAR(cc.v3())
        let target = this.node.convertToNodeSpaceAR(wt)
        CocosHelper.runTweenSync(this.view.fly, cc.tween(this.view.fly).to(0.5, { position: target }).call(() => {
            this.view.fly.active = false
        }))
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
        cc.log(this._itemCoinPool.size)
    }

    userLvChange() {
        // this.view.userLv.string = GameMgr.dataModalMgr.userInfo.userLvInfo.lv.toString();

        // CocosHelper.runTweenSync(this.view.exp, cc.tween().to(1, { progress: GameMgr.dataModalMgr.userInfo.userLvInfo.exp / GameMgr.dataModalMgr.userInfo.userLvInfo.nextLvExp }));

        // this.view.exp.progress = GameMgr.dataModalMgr.userInfo.userLvInfo.exp / GameMgr.dataModalMgr.userInfo.userLvInfo.nextLvExp;
    }

    showGoldAnimation() {
        for (let i = 0; i < 5; ++i) {
            let node = this.getItemCoinNode();
            CocosHelper.stopTween(node);
            node.position = new cc.Vec3(Math.random() * 50, Math.random() * 50);
            this.node.addChild(node)
            CocosHelper.runTweenSync(node, cc.tween().to(0.5, { position: new cc.Vec3(0, 575, 0) }).call(() => {
                this.removeItemCoinNode(node)
            }));
        }
    }

    userLingShiChange() {
        this.view.lingShiNum.string = `${GameMgr.dataModalMgr.userInfo.lingShi}`
        // CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labLingShiTxt: GameMgr.dataModalMgr.userInfo.lingShi }).call(() => {
        //     // this.view.lingShiNum.string = CocosHelper.transFromNum(GameMgr.dataModalMgr.userInfo.lingShi)
        // }));
        // this.view.tongQianLab.string = num;
    }
    get labLingShiTxt(): number {
        return Number(this.view.lingShiNum.string);
    }
    set labLingShiTxt(txt: number) {
        this.view.lingShiNum.string = "" + Math.floor(txt);
    }

    userXianShiChange() {
        this.view.xianShiNum.string = `${GameMgr.dataModalMgr.userInfo.xianShi}`
        // CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labXianShiTxt: GameMgr.dataModalMgr.userInfo.xianShi }).call(() => {
        //     // this.view.xianShiNum.string = CocosHelper.transFromNum(GameMgr.dataModalMgr.userInfo.xianShi)
        // }));
    }
    get labXianShiTxt(): number {
        return Number(this.view.xianShiNum.string);
    }
    set labXianShiTxt(txt: number) {
        this.view.xianShiNum.string = "" + txt;
    }

    userShenShiChange() {
        this.view.shenShiNum.string = `${GameMgr.dataModalMgr.userInfo.shenShi}`
        // CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labShenShiTxt: GameMgr.dataModalMgr.userInfo.shenShi }).call(() => {
        //     // this.view.shenShiNum.string = CocosHelper.transFromNum(GameMgr.dataModalMgr.userInfo.shenShi)
        // }));
    }
    get labShenShiTxt(): number {
        return Number(this.view.shenShiNum.string);
    }
    set labShenShiTxt(txt: number) {
        this.view.shenShiNum.string = "" + txt;
    }

    //战斗力改变 设置
    userPowerChange() {
        // CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labPowerTxt: GameMgr.dataModalMgr.userInfo.curPower }));
        // this.view.tongQianLab.string = num;
    }
    // get labPowerTxt(): number {
    // return Number(this.view.PowerNum.string);
    // }
    set labPowerTxt(txt: number) {
        // this.view.PowerNum.string = "" + Math.floor(txt);
    }

    changeUserName() {
        // this.view.player_name.string = GameMgr.dataModalMgr.userInfo.userName;
    }

    async updateUserVip() {
        this.view.lab_vip.string = GameMgr.dataModalMgr.userInfo.vip1 ? `VIP${GameMgr.dataModalMgr.userInfo.vip1.toString()}` : "VIP";
    }

    async joinSectPanel() {
        this.view.Info.active = false;
        this.updateBtnLableColour(3);
        await FormMgr.open(UIConfig.SectPanel)
    }

    ChangeNameCallback(data) {
        MoveingTips.popUp("修改成功");
        GameMgr.dataModalMgr.userInfo.changeUserName(data);
        this.view.player_name.string = GameMgr.dataModalMgr.userInfo.userName;
        FormMgr.close(UIConfig.ChangeNamePanel);
    }
    initNetEvents() {
        EventCenter.on("userLingShiChange", this.userLingShiChange, this);
        EventCenter.on("userXianShiChange", this.userXianShiChange, this);
        EventCenter.on("userShenShiChange", this.userShenShiChange, this);
        EventCenter.on("userPowerChange", this.userPowerChange, this);
        EventCenter.on("userLvExpChange", this.userLvChange, this);
        // EventCenter.on("changeUserName", this.changeUserName, this);
        EventCenter.on("joinSectPanel", this.joinSectPanel, this);
        EventCenter.on("updateUserVip", this.updateUserVip, this);
        EventCenter.on("playFlyItemCollect", this.flyItem, this);
        EventCenter.on(GameMessageID.ChangeName, this.ChangeNameCallback, this);

    }

    bindBtnEvents() {
        //VIP
        this.view.btn_vip.addClick(async () => {
            await FormMgr.open(UIConfig.Vip)
        }, this)

        this.view.btn1.addClick(async () => {
            this.view.Info.active = true;
            this.updateBtnLableColour(0);
            await FormMgr.open(UIConfig.CultivatePanel)
        }, this)

        this.view.btn2.addClick(async () => {
            this.view.Info.active = true;
            this.updateBtnLableColour(1);
            await FormMgr.open(UIConfig.MarketPanel)
        }, this)

        this.view.btn3.addClick(async () => {
            this.view.Info.active = true;
            this.updateBtnLableColour(2);
            await FormMgr.backHall();
        }, this);

        this.view.btn4.addClick(async () => {
            this.view.Info.active = false;
            this.updateBtnLableColour(3);
            await FormMgr.open(UIConfig.SectPanel)
        }, this)

        this.view.btn5.addClick(async () => {
            this.view.Info.active = true;
            this.updateBtnLableColour(4);
            await FormMgr.open(UIConfig.PlayerPanel)
        }, this);







        this.view.Head.getComponent(ButtonPlus).addClick(async () => {
            // await FormMgr.open(UIConfig.PlayerInfoPanel)
            // await FormMgr.open(UIConfig.PlayerPanel)
            await FormMgr.open(UIConfig.MyLingShi)
        }, this)

        this.view.btn_add.getComponent(ButtonPlus).addClick(async () => {
            // await FormMgr.open(UIConfig.MyLingShi)
            await FormMgr.open(UIConfig.CurrencyExchange, 1)
        }, this)

        this.view.btn_convert.getComponent(ButtonPlus).addClick(async () => {
            await FormMgr.open(UIConfig.CurrencyExchange, 2)
        }, this)

        this.view.btn_give.getComponent(ButtonPlus).addClick(async () => {
            await FormMgr.open(UIConfig.TransferringCurrency)
        }, this)
    }

    updateBtnLableColour(btnIndex: number) {
        this.view.btn_vip.node.active = btnIndex == 2;
        this.view.player_nId.active = btnIndex != 2;
        this.view.player_nName.active = btnIndex != 2;
        for (let i = 0; i < this.view.btn_texts.length; i++) {
            this.view.btn_texts[i].color = i == btnIndex ? new cc.Color(255, 228, 131) : new cc.Color(255, 255, 255);
        }
    }
    // update (dt) {}
}
