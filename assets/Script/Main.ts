import { AdSetMgr } from "./AdSet/AdSetMgr";
import FormMgr from "./Manager/FormMgr";
import GameMgr from "./Manager/GameMgr";
import { NativeMgr } from "./Manager/NativeMgr";
import UIManager from "./Manager/UIManager";
import { EventCenter } from "./Net/EventCenter";
import { EventType } from "./Net/EventType";
import { GameMessageID } from "./Net/GameMessageID";
import UIConfig from "./UIConfig";
const { ccclass, property } = cc._decorator;

@ccclass
export default class Main extends cc.Component {

    async onLoad() {
        window.languageName = "zh";
        EventCenter.on(EventType.GameShow, this.e_show, this);
        EventCenter.on(EventType.GameHide, this.e_hide, this);
        await FormMgr.open(UIConfig.Login);
        this._hideNativeSplash();
    }

    private _hideNativeSplash() {
        if (CC_JSB) {
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                // 反射调用原生的隐藏方法
                // NativeMgr.callNativeClass("AppActivity", "hideSplash");
            }
        }
    }

    getPlayerHongBao(data) {
        // this.node.getChildByName("GetHongBao").getComponent(GetHongBaoPanel).onShow(data);
    }

    async e_show() {
        if (GameMgr.isEmit == false) {
            return;
        }
    }
    async e_hide() {
        if (GameMgr.isEmit == false) {
            return;
        }
        GameMgr.cpS = 1;
        let _is_show = UIManager.getInstance().checkFormShowing(UIConfig.LoadingAd.prefabUrl);
        if (_is_show) FormMgr.close(UIConfig.LoadingAd);
    }

}