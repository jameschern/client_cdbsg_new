import RedPointMgr from "../../Manager/RedPointMgr";

const { ccclass, property } = cc._decorator;

export enum RedPointType {
    Main = 0,
    Task = 100,
    Friend = 200,
    FriendOnclickReward = 201,
    Notice = 300,
    Rank = 400,
    RankPower = 401,
    RankPoint = 402,
    RankPopularity = 403,
    RankPvp = 404,
    RankInvite = 405,
    Mail = 500,
    MailOnclickReward = 501,
    City = 600,
    Wild = 700,
    Challenge = 800,
    Cards = 900,
    Card = 901,
    CardInfo = 902,
    CardLvUp = 903,
    CardEquip = 904,
    CardEquipweapon = 905,
    CardEquipjacket = 906,
    CardEquipbelt = 907,
    CardEquipShoes = 908,
    CardEquiphorse = 909,
    CardEquipartifact = 910,
    CardStar = 911,
    CardStarUP = 912,
    Bag = 1000,
    Mission = 1100,
    MissionOnClickReward = 1101,
    QuickHangUpBonus = 1200,
    GreetCard = 1300,
    GreetCardRank = 1301,
    GreetCardRankReward = 1302,
    PlayerInfo = 1401,
    Achievements = 1402,
    Recruitment = 1501,
    GeneralRecruitment = 1502,
    FamousRecruitment = 1503,
    Smithy = 1601,
    SmithyId = 1602,
    SmithyWeaponId = 1606,
    SmithyJacketId = 1607,
    SmithyBeltId = 1608,
    SmithyShoesId = 1609,

    Horses = 1701,
    Horse = 1702,
    HorseInfo = 1703,
    HorseLvUp = 1704,
    HorseStar = 1705,
    HorseStarUP = 1706,
}

@ccclass
export default class RedPointNode extends cc.Component {

    @property({ type: cc.Enum(RedPointType) })
    redPointType: RedPointType = RedPointType.Main;

    public _redPointId = 0;
    public cardId = 0;
    public _tree = null;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.node.opacity = 0;
        RedPointMgr.register(this.redPointType, this.node);
    }

    init(tree, redPointId) {
        this._redPointId = redPointId;
        this._tree = tree;
    }
    start() {

    }

    onShow() {
        if (!this._tree) {
            return;
        }
        if ((this.redPointType >= 901 && this.redPointType < 1000) || (this.redPointType == 1602) || (this.redPointType >= 1702 && this.redPointType < 1800)) {
            let index = this._tree.data.indexOf(this.cardId);
            if (index < 0) {
                this.node.opacity = 0;
            } else {
                this.node.opacity = 255;
            }
            return;
        }
        this.node.opacity = this._tree._isShow;
    }

    onDestroy(): void {
        RedPointMgr.unRegister(this.redPointType, this.node, this._redPointId);
    }
}


// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

// import RedPointMgr from "../../Manager/RedPointMgr";

// export enum RedPointType {
//     Main = 0,
//     Task = 100,
//     Friend = 200,
//     FriendOnclickReward = 201,
//     Notice = 300,
//     Rank = 400,
//     Mail = 500,
//     MailOnclickReward = 501,
//     City = 600,
//     Wild = 700,
//     Challenge = 800,
//     Cards = 900,
//     Card = 901,
//     CardInfo = 902,
//     CardLvUp = 903,
//     CardEquip = 904,
//     CardEquipweapon = 905,
//     CardEquipjacket = 906,
//     CardEquipbelt = 907,
//     CardEquipShoes = 908,
//     CardEquiphorse = 909,
//     CardEquipartifact = 910,
//     CardStar = 911,
//     CardStarUP = 912,
//     Bag = 1000,
//     Mission = 1100,
//     MissionOnClickReward = 1101,
// }
// cc.Enum(RedPointType);
// const { ccclass, property } = cc._decorator;
// @ccclass
// export default class RedPointNode extends cc.Component {

//     @property()
//     _redPointType = RedPointType.Main;

//     private _redPointId = 0;
//     public cardId = 0;
//     private _tree = null;

//     onLoad(): void {
//         cc.log(this._redPointType)
//         this.node.opacity = 0;
//         RedPointMgr.register(this._redPointType, this.node);
//     }

//     initTreeInfo(tree, redPointId) {
//         if (redPointId) {
//             this._redPointId = redPointId;
//         }
//         this._tree = tree;
//     }

//     get redPointId() {
//         return this._redPointId;
//     }

//     onShow() {
//         if (this._redPointType >= 901 && this._redPointType < 1000) {
//             let index = this._tree._data.indexOf(this.cardId);
//             if (index < 0) {
//                 this.node.opacity = 0;
//             } else {
//                 this.node.opacity = 255;
//             }
//             return;
//         }
//         this.node.opacity = this._tree._isShow;
//     }

//     protected onDestroy(): void {
//         RedPointMgr.unRegister(this._redPointType, this.node);
//     }
// }
