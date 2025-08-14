
import { AdSetMgr } from "../AdSet/AdSetMgr";
import { DataModalMgr } from "./DataModalMgr";

/**
 * 掌管逻辑层
 */
class GameMgr {

    public inited = false;
    public dataModalMgr: DataModalMgr = null;
    public AdSetMgr: AdSetMgr = null;
    public isEmit: boolean = true;
    public cpS: number = 2;
    public async init(uiRoot: cc.Node) {
        this.dataModalMgr = new DataModalMgr();
        this.AdSetMgr = new AdSetMgr();
        this.inited = true;
    }

    onGameShow() {

    }
    onGameHide() {

    }

}

export default new GameMgr();