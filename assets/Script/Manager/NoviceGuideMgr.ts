// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { SysDefine } from "../Common/SysDefine";
import UIConfig from "../UIConfig";
import NoviceGuide from "../UIScript/alert/NoviceGuide";
import CocosHelper from "../Utils/CocosHelper";
import FormMgr from "./FormMgr";
import UIManager from "./UIManager";

const { ccclass, property } = cc._decorator;


export const NoviceCourseString = [
    {
        context: "已完成新手引导",
        isDelay: false,
    },
    {
        context: "点击背包，查看你的道具装备，开启你的第一步",
        isDelay: false,
        fid: UIConfig.BottomBtns.prefabUrl,
        target: "bg/bottombg/btns/_ButtonPlus$btn6",
        skew: -300,
    },
    {
        context: "点这里，查看可以合成什么吧",
        isDelay: false,
        fid: UIConfig.BagPanel.prefabUrl,
        target: "bg/ScrollView/New ToggleContainer/toggle3",
        skew: -300,
    },
    {
        context: "点击碎片，合成英雄",
        isDelay: false,
        fid: UIConfig.BagPanel.prefabUrl,
        target: "bg/ScrollView/view/content/ItemBag/item1",
        skew: 300,
    },
    {
        context: "点击合成获得属于自己的英雄",
        isDelay: false,
        fid: UIConfig.ItemInfo.prefabUrl,
        target: "_Node$itemInfoNode/btns/_ButtonPlus$AllUse",
        skew: 300,
    },
    {
        context: "点这里，开启你的冒险之旅",
        isDelay: false,
        fid: UIConfig.BottomBtns.prefabUrl,
        target: "bg/bottombg/btns/_ButtonPlus$btnHome",
        skew: 300,
    },
    {
        context: "开始挑战",
        isDelay: false,
        fid: UIConfig.Hall.prefabUrl,
        target: "bottomNodes/_ButtonPlus$Challenge",
        skew: 300,
    }, {
        context: "点击英雄上阵，即刻出战",
        isDelay: false,
        fid: UIConfig.CombatPanel.prefabUrl,
        target: "_Sprite$bg/_Node$ReadyNode/troops/btnsBg/ScrollView/view/content/ItemRole/item1/RoleCard",
        skew: 300,
    }, {
        context: "点这里，投身战斗吧",
        isDelay: false,
        fid: UIConfig.CombatPanel.prefabUrl,
        target: "_Sprite$bg/_Node$ReadyNode/troops/btnsBg/_ButtonPlus$fight",
        skew: 300,
    }, {
        context: "点击确定，返回主页面看看吧",
        isDelay: true,
        fid: UIConfig.CombatPanel.prefabUrl,
        target: "_Sprite$bg/_Node$ResultNode/btns/_ButtonPlus$back",
        skew: 300,
    }, {
        context: "点这里，招募更多英雄",
        isDelay: false,
        fid: UIConfig.Hall.prefabUrl,
        target: "_Node$LeftBtns/_ButtonPlus$Cardbtn",
        skew: 300,
    }, {
        context: "点击返回，回到主页面",
        isDelay: false,
        fid: UIConfig.SummonPanel.prefabUrl,
        target: "bg/_ButtonPlus$Close",
        skew: 300,
    }, {
        context: "点这里，查看你拥有多少武将",
        isDelay: false,
        fid: UIConfig.BottomBtns.prefabUrl,
        target: "bg/bottombg/btns/_ButtonPlus$btn5",
        skew: -300,
    },
    {
        context: "点这里，查看武将的详细信息",
        isDelay: false,
        fid: UIConfig.RolePanel.prefabUrl,
        target: "bg/ScrollView/view/content/ItemRole/item1/RoleCard",
        skew: 300,
    },
    {
        context: "点击升级，获得更强大的战力吧",
        isDelay: false,
        fid: UIConfig.RoleInfoPanel.prefabUrl,
        target: "bg/_Node$roleInfo/lvNode/_ButtonPlus$up",
        skew: -300,
    },
    {
        context: "点这里返回",
        isDelay: false,
        fid: UIConfig.RoleInfoPanel.prefabUrl,
        target: "bg/_ButtonPlus$close",
        skew: 300,
    },
    {
        context: "点这里，再次开启冒险吧",
        isDelay: false,
        fid: UIConfig.BottomBtns.prefabUrl,
        target: "bg/bottombg/btns/_ButtonPlus$btnHome",
        skew: 300,
    },
    {
        context: "再次挑战",
        isDelay: false,
        fid: UIConfig.Hall.prefabUrl,
        target: "bottomNodes/_ButtonPlus$Challenge",
        skew: 300,
    },
]

export enum NoviceCourseType {
    End = 0,
    Course1 = 1,
    Course2 = 2,
    Course3 = 3,
    Course4 = 4,
    Course5 = 5,
    Course6 = 6,
    Course7 = 7,
    Course8 = 8,
    Course9 = 9,
    Course10 = 10,
    Course11 = 11,
    Course12 = 12,
    Course13 = 13,
    Course14 = 14,
    Course15 = 15,
    Course16 = 16,
    Course17 = 17,
}


@ccclass
class NoviceGuideMgr {
    private _Course = NoviceCourseType.End;
    private _GuideNode = null;
    private _interval = null;
    private _isShow = false;

    async initGuide() {
        this._Course = NoviceCourseType.Course1;
        let prefab = await CocosHelper.loadResSync<cc.Prefab>("Forms/Windows/alert/NoviceGuide", cc.Prefab);
        let node: cc.Node = cc.instantiate(prefab);
        let parent = cc.find(SysDefine.SYS_UIROOT_NAME + "/" + SysDefine.SYS_POPUP_NODE);
        node.zIndex = cc.macro.MAX_ZINDEX;
        if (!parent) return;
        parent.addChild(node);
        node.active = false;
        this._GuideNode = node;
        this._interval = setInterval(() => {
            if (!NoviceCourseString[this._Course].isDelay && this._isShow == false) {
                this.checkGuideShow();
            }
        }, 200);
    }



    curGuideComplete() {
        this._GuideNode.active = false;
        this._Course++;
        if (this._Course > NoviceCourseType.Course17) {
            clearInterval(this._interval);
            this._Course = NoviceCourseType.End;
        }
        this._isShow = false;
    }

    checkGuideShow() {
        if (this._Course == NoviceCourseType.End) {
            return;
        }
        let parent = UIManager.getInstance().getForm(NoviceCourseString[this._Course].fid);
        if (parent) {
            let target = cc.find(NoviceCourseString[this._Course].target, parent.node);
            if (target) {
                setTimeout(() => {
                    this._GuideNode.getComponent(NoviceGuide).onShow(target, this._Course);
                }, 200)
                this._isShow = true;
            }
        }
    }

}


export default new NoviceGuideMgr();
