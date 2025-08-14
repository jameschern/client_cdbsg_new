
export class CultivateMgr {
    public seats = [];//修炼莲台列表
    public seatPos = [
        [-296,320],[-103,236],[91,236],[284,320],
        [-296,3],[-103,-78],[91,-78],[284,3],
        [-296,-313],[-103,-394],[91,-394],[284,-313]
    ];//莲台位置
    public seat_playerId = [28,27,29]//莲台人物id
    private static _instance: CultivateMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new CultivateMgr();
        }
        return this._instance;
    }
    
    getCurSeatInfo(seatIndex:number) {
        for(let i:number = 0; i <this.seats.length; i++) {
            if(this.seats[i].seatIndex == seatIndex) {
                return this.seats[i];
            }
        }
        return null;
    }

    getRoleIndex(itemId:number):number{
        let index:number = 0;
        if(itemId == 27) {
            index = 0;
        } else if(itemId == 28) {
            index = 1;
        } else {
            index = 2;
        }
        return index;
    }

}

