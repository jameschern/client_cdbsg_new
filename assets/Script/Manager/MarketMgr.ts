
export class MarketMgr {
    public storesList = {};//仙灵商店和材料商店
    public tradingId = 0;//取消添加求购出售id
    
    private static _instance: MarketMgr = null;
    
    public static get ins() {
        if (this._instance == null) {
            this._instance = new MarketMgr();
        }
        return this._instance;
    }
    
    marketIsBuy() {

    }

}

