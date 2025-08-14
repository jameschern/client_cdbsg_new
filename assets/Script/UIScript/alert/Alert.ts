import ButtonPlus from "../../Common/Components/ButtonPlus";
import { ModalType } from "../../Common/Struct";
import { SysDefine } from "../../Common/SysDefine";
import UIModalScript from "../../Common/UIModalScript";
import ModalMgr from "../../Manager/ModalMgr";
import CocosHelper from "../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Alert extends cc.Component {
    static async popUp(type:number,msg: string,callBack:Function=null) {
        try {
            let prefab = await CocosHelper.loadResSync<cc.Prefab>("Forms/Windows/alert/Alert", cc.Prefab);
            let node:cc.Node = cc.instantiate(prefab);
            let parent = cc.find(SysDefine.SYS_UIROOT_NAME + "/" + SysDefine.SYS_POPUP_NODE);
            node.zIndex = cc.macro.MAX_ZINDEX;
            if (!parent) return;
            parent.addChild(node);
            let content = CocosHelper.findChildInNode("content",node).getComponent(cc.Label);
            if (content) content.string = msg;
            let closeBtn = CocosHelper.findChildInNode("closeBtn",node).getComponent(ButtonPlus);
            let sureBtn = CocosHelper.findChildInNode("sureBtn",node).getComponent(ButtonPlus);

            if(type == 0){
                closeBtn.node.active = true;
            }else if(type == 1){
                closeBtn.node.active = false;
            }else{
                closeBtn.node.active = false;
                sureBtn.node.active = false;
            }
            closeBtn.addClick(()=>{
                if (callBack != null) {
                    callBack.apply(callBack, [false]);
                }
                node.removeFromParent();
                node.destroy();
            },this)

            sureBtn.addClick(()=>{
                if (callBack != null) {
                    callBack.apply(callBack, [true]);
                }
                node.removeFromParent();
                node.destroy();
            },this)

            let newNode = new cc.Node();
            let maskNode = newNode.addComponent(UIModalScript);
            maskNode.init();
            maskNode.node.active = true;
            let maskType = new ModalType();
            maskNode.showModal(maskType.opacity, maskType.easingTime, maskType.isEasing);
            CocosHelper.findChildInNode("bg",node).addChild(newNode);

            node.getComponent(Alert).showAnim();
        } catch (error) {
            return;
        }
    }
    public showAnim() {
        let contentNode = CocosHelper.findChildInNode("contentNode",this.node);
        contentNode.scale = 0;
        contentNode.opacity = 0;
        CocosHelper.runTweenSync(contentNode, cc.tween().to(0.3, { scale: 1,opacity:255 }, cc.easeBackInOut()));
    }
}