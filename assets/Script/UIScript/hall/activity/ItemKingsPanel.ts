// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemKingsPanel extends cc.Component {

    @property([cc.SpriteFrame])
    headKuangSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(4);

    @property([cc.Color])
    coinColor: cc.Color[] = Array<cc.Color>(2);

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_id: cc.Label = null;

    @property(cc.Label)
    lab_coin: cc.Label = null;

    @property(ButtonPlus)
    btn_receive: ButtonPlus = null;

    @property(cc.Sprite)
    spr_headImg: cc.Sprite = null;

    @property(cc.Sprite)
    spr_headKuang: cc.Sprite = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        this.lab_name.string = data.name;
        this.lab_id.string = data.userNo;
        this.lab_coin.string = data.profitBalance;
        this.spr_headKuang.spriteFrame = this.headKuangSpriteFrame[data.roleId];

        if (data.profitBalance > 0) {
            this.lab_coin.node.color = this.coinColor[1];
            this.btn_receive.node.active = true;
        } else {
            this.lab_coin.node.color = this.coinColor[0];
            this.btn_receive.node.active = false;
        }

        CocosHelper.loadImage(data.headImageUrl, this.spr_headImg);

        this.node.getComponent(ButtonPlus).addClick(() => {
            FormMgr.open(UIConfig.KingsInfoPanel, data.userId);
        }, this)

        this.btn_receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReveiceKingsInfo, { userId: data.userId });
        }, this)
    }

    // update (dt) {}
}
