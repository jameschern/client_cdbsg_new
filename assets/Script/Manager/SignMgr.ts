
export class SignMgr {
    public adNumber:number = 0;//广告数量
    public maxAdNumber:number = 0;//签到所需要广告数量
    public signInfo = [];//签到天数的数据
    public todayStatus:number = 0;//今日是否已经签到  1 已签到  0 未签到

    private static _instance: SignMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new SignMgr();
        }
        return this._instance;
    }
    
    

}

