
import FormMgr from "../Manager/FormMgr";
import GameMgr from "../Manager/GameMgr";
import RedPointMgr from "../Manager/RedPointMgr";
import { EventCenter } from "../Net/EventCenter";
import { EventType } from "../Net/EventType";
import UIConfig from "../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Scene extends cc.Component {

    public static inst: Scene = null;
    private ndBlock: cc.Node = null;

    onLoad() {
        this.initBlockNode();
    }

    public initBlockNode() {
        this.ndBlock = new cc.Node("block");
        this.ndBlock.addComponent(cc.BlockInputEvents);
        this.node.addChild(this.ndBlock, cc.macro.MAX_ZINDEX);
    }

    public async start() {
        Scene.inst = this;
        // AdapterMgr.inst.adapteByType(AdapterType.StretchHeight | AdapterType.StretchWidth, this.node);
        await this.onGameInit();
        this.registerEvent();

        // this.schedule(() => {
        //     cc.log("loader._cache:" + Object.keys(cc.loader._cache).length)
        // }, 1)
    }
    /** 游戏初始化 */
    public async onGameInit() {
        await GameMgr.init(this.node);
        GameMgr.AdSetMgr.initSdk();
        //@ts-ignore
        window.AdSetMgr = GameMgr.AdSetMgr;
        GameMgr.AdSetMgr.showSplash();
        GameMgr.AdSetMgr.preLoadReward();
        // GameMgr.AdSetMgr.preLoadInsert();
        RedPointMgr.init();
    }

    /** 初始化事件 */
    private registerEvent() {
        cc.game.on(cc.game.EVENT_SHOW, this.onGameShow, this);
        cc.game.on(cc.game.EVENT_HIDE, this.onGameHide, this);
    }

    private onGameShow() {
        // FormMgr.close(UIConfig.UIAdBg);
        EventCenter.emit(EventType.GameShow);
        // console.log("前台")
    }
    private onGameHide() {
        // FormMgr.close(UIConfig.UIAdBg);
        EventCenter.emit(EventType.GameHide);
        // cc.director.pause();
        // console.log("后台")
    }

    /** 设置是否阻挡游戏触摸输入 */
    private _block = 0;
    public setInputBlock(bool: boolean) {
        if (!this.ndBlock) {
            cc.warn("未启用 block input");
            return;
        }
        bool ? ++this._block : --this._block;
        this.ndBlock.active = this._block > 0;
    }
}