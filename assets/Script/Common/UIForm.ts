import AdapterMgr from "../Manager/AdapterMgr";
import FormMgr from "../Manager/FormMgr";
import { EventCenter } from "../Net/EventCenter";
import CocosHelper from "../Utils/CocosHelper";
import { ModalType } from "./Struct";
import { FormType, ModalOpacity } from "./SysDefine";
import UIBase from "./UIBase";


export class UIScreen extends UIBase {
    formType = FormType.Screen;
    willDestory = true;

    public async closeSelf(): Promise<boolean> {
        return await FormMgr.close({ prefabUrl: this.fid, type: this.formType });
    }
}

export class UIWindow extends UIBase {
    formType = FormType.Window;
    modalType = new ModalType(ModalOpacity.OpacityHigh,true);                // 阴影类型
    willDestory = true;

    /** 显示效果 */
    public async showEffect() {
        this.node.scale = 0;
        this.node.opacity = 0;
        await CocosHelper.runTweenSync(this.node, cc.tween().to(0.3, { scale: 1,opacity:255 }, cc.easeBackOut()));
    }

    public async hideEffect(){
        await CocosHelper.runTweenSync(this.node, cc.tween().to(0.2, { scale: 0},cc.easeBackIn()));
    }
    public async closeSelf(): Promise<boolean> {
        return await FormMgr.close({ prefabUrl: this.fid, type: this.formType });
    }
}

export class UIWindowScreen extends UIWindow {
    formType = FormType.Window;
    modalType = new ModalType();                // 阴影类型
    willDestory = true;
    /** 显示效果 */
    public async showEffect() {
        if(this.view["closeBtn"]){
            this.view["closeBtn"].node.opacity = 0;
        }
        this.node.y = -cc.view.getFrameSize().height*2;
        await CocosHelper.runTweenSync(this.node, cc.tween().to(0.3, { y: 0 },cc.easeCubicActionOut()));
    }

    public async onAfterShow(){
        if(this.view["closeBtn"]){
            await CocosHelper.runTweenSync(this.view["closeBtn"].node, cc.tween().to(0.3, { opacity: 255 }));
        }
    }

    public async closeSelf(): Promise<boolean> {
        return await FormMgr.close({ prefabUrl: this.fid, type: this.formType });
    }
    public async hideEffect(){
        EventCenter.emit("showHallIcons");
    }
}

export class UIFixed extends UIBase {
    formType = FormType.Fixed;
    modalType = new ModalType();
    willDestory = false;
    public async closeSelf(): Promise<boolean> {
        return await FormMgr.close({ prefabUrl: this.fid, type: this.formType });
    }
    
    public async hideEffect(){
        EventCenter.emit("showHallIcons");
    }
}

export class UITips extends UIBase {
    formType = FormType.Tips;
    willDestory = true;
    public async closeSelf(): Promise<boolean> {
        return await FormMgr.close({ prefabUrl: this.fid, type: this.formType });
    }
}

// @ts-ignore
cc.UIScreen = UIScreen;
// @ts-ignore
cc.UIWindow = UIWindow;
// @ts-ignore
cc.UIFixed = UIFixed;
// @ts-ignore
cc.UITips = UITips;
