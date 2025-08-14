// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemMail extends cc.Component {

    @property(cc.Label)
    mailTitle: cc.Label = null;

    @property(cc.Label)
    mailExpiredTime: cc.Label = null;

    @property(cc.Label)
    mailTime: cc.Label = null;

    @property(cc.Node)
    bgUnread: cc.Node = null;

    @property(cc.Node)
    bgRead: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }


    setData(data) {
        this.bgRead.active = this.bgUnread.active = false
        this.mailTitle.string = data.title;
        this.mailExpiredTime.string = data.expirationTime + "后过期";
        this.mailTime.string = data.sendTime;

        let btn = this.getComponent(ButtonPlus);
        btn.addClick(() => {
            FormMgr.open(UIConfig.MailInfoPanel, data)
        }, this)
        if (!data.isRead) {
            this.bgUnread.active = true
            // this.node.opacity = 255;
        } else {
            this.bgRead.active = true
            // this.node.opacity = 125;
        }

    }
    // update (dt) {}
}
