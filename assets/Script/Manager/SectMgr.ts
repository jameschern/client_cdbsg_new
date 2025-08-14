
export class SectMgr {
    public members = [];//宗门列表
    public clan = null;//我的宗门
    public referrer = null;//我的宗门信息
    public rankList = [];//宗门排行榜
    public roleArr = [" ","宗 主","副宗主","长 老","成员"]
    private static _instance: SectMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new SectMgr();
        }
        return this._instance;
    }
    
    

}

