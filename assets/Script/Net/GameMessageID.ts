export enum GameMessageID {
    PING = "999999",

    //挂机
    HangUpRewardInfo = "061boxInfo",
    HangUpRewardReceive = "061receiveBox",
    QuickHangUpInfo = "061afkInfo",
    QuickHangUpRewardReceive = "061afkReward",

    //邮件
    GET_ALL_MAILS_LIST = "008001",
    GET_ONE_MAIL = "008003",//领取一个邮件奖励
    // Delete_Mail = "008deleteReadMail",
    Delete_Mail = "008006",

    //pvp
    ArenaPanel = "064getPVPInfo",
    ArenaRefreshOpponent = "064refreshOpponent",
    ArenaBuy = "064buy",
    ArenaRecords = "064record",
    ArenaRewardPreview = "064rewardPreview",

    //背包
    GET_BAG_INFO = "001013",//获取背包数据
    UseItem = "001031",//使用道具

    //服务器主动推的消息
    UPDATE_USER_BACKPACK = "updateUserBackpack",
    UPDATE_ROLE_CARD = "updateRoleCard",
    UPDATE_ROLE_CARD_All = "updateRoleCardAll",
    UPDATE_GAME_CONFIG = "updateTableVersion",//
    UPDATE_EXCHANGE_SPACE = "updateConfig",//
    UPDATE_GAME_REDPOINT = "redReminder",//红点
    UPDATE_USER_CAPITAL = "updateUserCapital",
    UPDATE_USER_POWER = "updateUserPower",
    UPDATE_USER_CARDS = "updateUserCards",
    SEND_NOTICE = "sendNotice",

    //排行榜
    GET_RANK_LIST = "001003",//排行榜
    RankLike = "001topLike",//点赞
    GetTopInfo = "009getTopUserInfo",

    GET_USER_INFO = "001001",//获取user数据
    GET_PLAYER_INFO = "009myInfo",
    ApplyChannel = "009013",
    //武将
    CardInfo = "060cardInfo",
    Wear = "060wear",
    UnWear = "060unWear",
    CodeX = "060codex",
    ClickWear = "060clickWear",
    ClickUnWear = "060clickUnWear",
    LvUp = "060lvUp",
    UpStarsNeedInfo = "060ascendNeedInfo",
    UpStars = "060ascend",
    HorseUp = "060mount",
    HorseDown = "060unMount",
    ArtifactUp = "060wearArtifact",
    SplitCard = "060salvage",

    //战斗
    challenge = "061challenge",
    Battle = "061battle",

    //日常副本
    GetDailyInfo = "069getFbByType",
    GetSweepReward = "069sweep",

    //飞贴
    SerchUserInfo = "008004",
    GiftCard = "068send",
    GiftRankInfo = "068findTop",
    GiftRankReceive = "068receive",
    MyCardInfo = "068greetingCardList",
    SearchInfo = "068findUserRecord",

    //矿场
    JadeGetInfo = "067getInfo",
    JadeGatherAll = "067gatherAll",
    JadeOpenMine = "067openMine",
    JadeMining = "067mining",
    JadeGetInfoByIndex = "067getInfoByIndex",
    JadeGather = "067gather",

    //悬赏
    MissionReceive = "063receive",
    MissionReceiveAll = "063receiveAll",
    Dispatch = "063dispatch",
    MissionList = "063dispatchList",
    MissionRefresh = "063refresh",

    //商店
    ShopBuy = "066buy",
    GetShopInfo = "066getShopInfo",
    ShopRefresh = "066refresh",

    //合成
    Syn = "062syn",

    //抽卡
    DrawCard = "060drawCard",
    GetFreeInfo = "060getFreeInfo",

    //爬塔
    TowerSweep = "065sweep",
    ReceiveTowerReward = "065receiveStageReward",
    GetTowerInfo = "065getTowerInfo",
    GetTowerRewardInfo = "065stageReward",

    //交易行
    TradingUp = "003listing",
    GetTradingInfo = "003getTradingInfo",
    TradingBuy = "003buy",
    GetMyTradingInfo = "003getMyTradingInfo",
    TradingDown = "003deListing",
    GetTradingRecord = "003getTradingRecord",

    //设置
    ChangeRealInfo = "009001",//实名
    ChangeSocialInfo = "009002",//社交信息
    CancelAccount = "009003",//注销账号
    GetParentInfo = "009007",//
    SetParentInfo = "009006",//
    SetSocialInfo = "009002",
    GetAchievementsInfo = "006001",
    GetAchievementsReward = "006002",
    GetChangeRealInfoMoney = "009updateIdCardMoney",
    ChangeName = "001updateName",

    //红点
    RedPointShow = "redPointShow",
    RedPointHide = "redPointHide",

    //任务
    GetTaskInfo = "001016",
    GetTaskReward = "001024",
    GetTaskBoxReward = "001033",

    //战马
    GetHorseList = "070myPet",
    GetHorseInfo = "070petInfo",
    HorseLvUp = "070lvUp",
    HorseUpStar = "070ascend",
    HorseUpStarInfo = "070ascendNeedInfo",

    //云游天下
    GetTravelWorldInfo = "071getMyWanderInfo",
    GetTravelInfoNeedItem = "071getWanderInfoByType",
    GoTravel = "071openWander",
    GetMyBag = "071getMyBag",
    ReceiveMyBag = "071receiveMyBag",
    AddStrength = "071addPl",
    Dice = "071dice",

    //好友
    GetFriendInfo = "009004",
    SearchFriendInfo = "009005",
    GetFriendReward = "001receiveAdIncome",

    //vip
    VipWeek = "009week",
    VipMonth = "009month",
    VipInfo = "001vipPrice",

    GetAuthInfo = "023001",
    SendAuthCode = "023002",
    AlipayLoginOauth = "alipayLoginOauth",
    Cash = "002cash",
    CashOrder = "002cashOrder",
    ExChangeCoin = "002002",

    //福利
    TodayGift = "001todayGift",
    BuyGift = "001buyGift",

    //破军
    TripArmyGetGameInfo = "072getGameInfo",
    TripArmyBeginGame = "072beginGame",
    TripArmyChoice = "072choice",
    TripArmyRecord = "072record",

    //？
    PrizePoolInfo = "001getPrizePoolInfo",
    PrizePoolReceive = "001receivePrizePool",

    //bbsc
    GetPassInfo = "071getPassInfo",
    BuyPass = "071buyPass",
    ReceivePass = "071receivePass",
    BuyPass2 = "071buyPass2",
    ReceivePass2 = "071receivePass2",

    //xxhl
    GetPurseInfo = "017info",
    ReceivePurse = "017receive",

    //wzzs
    GetKingsInfo = "018005",
    GetKingsMemberInfo = "018006",
    KingsAddMember = "018004",
    ReveiceKingsInfo = "018007",

    //goodNumber
    // GetGoodNumberInfo = "001029",
    BuyGoodNumber = "001028",
    BuyGoodSprite = "018002",

    //flipCard
    GetFlipCardInfo = "073getGameInfo",
    GetFilpCardRankInfo = "073rank",
    BeginFlipCard = "073beginGame",
    FlipCard = "073checkCard",
    ReceiveFlipCardReward = "073receiveReward",
    GetFlipCardRecord = "073record",
    GetFlipCardRankInfo = "073rank",
    GetFlipCardRewardPreview = "073rewardPreview",

    //cdm
    CaiDengMiReceive = "001cdm",
    CaiDengMi = "caidengmi",

    //jjqb 军机情报
    GetMilitaryInfo = "004001", // 加入房间
    MilitaryForecast = "004002", // 投入
	MilitaryChangeRoom = "004003", // 更换房间
	MilitaryLeaveRoom = "004004", // 离开房间
    GetMilitaryRecordInfo = "004015", // 获取记录
    updateSgStatus = "updateSgStatus",
    updateSgInfo = "updateSgInfo",
	updateRoomDate = "updateRoomDate", // 更新房间数据
	updateGameStatus = "updateGameStatus", // 更新游戏状态
	updateGameDiyData = "updateGameDiyData", // 房间假数据
    //dts
    updateDts2Status = 'updateDts2Status', //更新游戏状态
    updateDts2Info = 'updateDts2Info',//更新投入
    dtsRank = "004014", // 获取记录
    getDTSAward='004020',//获取奖励
    //xxyy
    updateNhInfo ='updateNhInfo',//更新投入
    updateNhStatus='updateNhStatus',//更新状态

    //
    // GetQQQUN = "001QQQUN",
    GetJDCard = "001myJDCard",

    SKILL_HEARTBEAT = "skillheartbeat",//技能心跳


    GET_LIXIAN_REWARD = "001015",//领取离线收益
    BEGIN_WATCH_AD = "001026",//开始看广告
    GET_HAS_ITEM_NUM = "001027",//获取单个物品的数量
    T_X = "002001",//tx
    D_H = "002002",//兑换
    T_X_RECORD = "002007",//tx记录
    KICK_OUT = "0005",//重复登陆 封号等
    GET_WANFA_INFO = "004001",//获取游戏玩法数据
    GET_DUJIE_RECORD = "004005",//记录
    SELL_ITEM = "001047",//出售道具给系统;
    // SELL_ITEM = "001020",//出售道具给系统;
    // GET_SIGNIN_INFO = "001010",//获取签到数据
    // SIGN_IN = "001011",//签到
    BONUS_SIGN_IN = "001017",//累计签到
    GET_HISTORY_GONGGAO = "014001",//历史公告

    GET_COIN = "001022",//看广告获取铜钱

    USER_BAG_ITEM = "001031",//使用背包物品


    GET_ALL_MAILS = "008001",//获取所有邮件
    SEND_MAIL = "008002",//发邮件
    SERCH_USER_INFO = "008004",//搜索玩家信息
    SERCH_MAIL_RECORD = "008005",//查询邮件记录
    GET_CAPITAL_RECORD = "002006",//获取货币记录
    USER_LEVEL_UP = "007001",//升级
    USER_ATTACK = "007002",//攻击
    SEND_CHANGE_PHONENUM = "009014",//手机号
    SAVE_SHOUHUO_DIZHI = "001009",//保存收货地址
    ZHU_XIAO_ZHANG_HAO = "009003",//注销账号
    GET_MY_INFO = "002003",//获取我的信息
    GET_FRIENDS_BY_TYPE = "009004",//我的好友
    
    OPEN_QU_DAO = "009013",//开通渠道

    GET_FRIEND_REWARD = "002008",//我的好友奖励

    SOCKET_RECONNCETION = "socket_reconncetion",

    ITEM_NUM_CHANGE = "item_num_change",//购买，交易物品变动
    UPDATE_AD_COUNT = "updateAdCount",//更新广告次数
    UPDATE_USER_INFO = "updateUserInfo",//更新玩家数据



    /**********************************************************/
    STUDY_SKILLS = "001120", // 学习技能
    FREE_SKILLS = "001130", // 释放技能
    SKILL_RECORD = "001135", // 技能记录
    MY_SECT_INFO = "076001", // 我的 宗门
    LIST_SECT_MEMBERS = "076002", // 获取宗门成员列表 
    LIST_SECT_RANK = "076003", // 获取宗门排行榜
    SECT_SET_JOB = "076004", // 宗门设置职位
    SECT_LOOK_GET_DEVOTE = "076007", // 查看可领取的宗门贡献
    SECT_GET_DEVOTE = "076008", // 领取宗门贡献
    SECT_SEARCH = '076009',
    GET_CULTIVATE_INFO = "077001", // 获取修炼数据 
    CULTIVATE_PLACE_PLAYER = "077002", // 在指定莲台放置角色
    CULTIVATE_ADD_BRAWN = "077003", // 补充体力
    CULTIVATE_PILL_REVUP = "077004", // 使用聚灵丹丹加速产出
    CULTIVATE_GET_REWARD = "077005", // 领奖
    BEAUTIFUL_NUMBER = "001029", // 靓号
    BUY_BEAUTIFUL_NUMBER = "001028", // 购买靓号
    ADD_QQ_GROUP = "001QQQUN", // 加QQ群
    // ID_ATTESTATION = "009001", // 身份认证
    SET_SOCIALIZE_INFO = "009002", // 设置社交信息
    PROPERTY_INFO = "002006", // 资产货币 返回002006
    EXCHANGE_INFO = "002004", // 兑换信息 返回002004
    EXCHANGE_CONFIRM = "002005", // 兑换确认 返回200202
    CURRENCY_TRANSFER = "002007", // 货币转赠 返回200203
    GET_SIGNIN_INFO  = "074001", // 签到 074001
    SIGN_IN  = "074002", // 签到 返回150001
    TREASURE  = "075001", // 宝藏 返回160001 
    TASK_DETAILS  = "001016", // 获取每日任务详情 001016
    TASK_INFO  = "001023", // 获取每日任务信息（状态 返回001023
    RECEIVE_TASK_REWARD  = "001024", // 领取任务奖励 返回001024
    RECEIVE_ACTIVE_REWARD  = "001033", // 活跃度奖励（一键领取） 返回001033
    NOTICE_LIST  = "014001", // 公告列表 返回014001 
    NOTICE_DETAILS  = "014002", // 公告详情 返回014002
    NOTICE_READ  = "014003", // 标记公告已读 014003 
    MAIL_LIST  = "008001", // 查看邮件列表 返回008001 
    RECEIVE_MAIL_REWARD  = "008003", // 领取邮件附件 返回008003
    RECIPOENT_INFO  = "008004", // 查询收件人信息 返回008004
    MAIL_COMEANDGO  = "008005", // 查询玩家邮件往来 返回008005 
    DELETE_RED_MAIL  = "008deleteReadMail", // 宝藏 返回008deleteReadMail
    REFINE_INFO  = "001046", // 炼制 返回001046 
    BAG_INFO  = "001013", // 背包 返回001013
    MARKET_INFO  = "001037", // 获取市场信息 
    MARKET_TRADE_INFO  = "003007", // 获取交易市场信息 
    MARKET_TRADE_RECORD  = "003008", // 获取交易市场记录
    MARKET_TRADE_BUY  = "003005", // 交易市场购买
    MARKET_TRADE_WANT  = "003006", // 交易市场求购
    MARKET_MY_BUY_WANT  = "003009", // 交易市场求购
    MARKET_TRADE_CANCEL_BUY  = "003004", // 交易市场取消求购
    MARKET_TRADE_CANCEL_SELL  = "003002", // 交易市场取消出售
    MARKET_RELEASE_SELL  = "003001", // 发布出售
    MARKET_RELEASE_BUY  = "003003", // 发布求购
    MARKET_ITEM_BUY  = "001035", // 市场道具购买 
    RESTORE_TILI  = "001131", // 恢复体力
    RESTORE_LINGLI  = "001132", // 恢复灵力
    AD_ADD_EXP  = "001133", // 增加经验值
    GET_AD_COUNT  = "001134", // 获取广告次数
    GET_EXPERT_INFO  = "062001", // 获取达人信息
    APPLY_EXPERT  = "062002", // 申请达人
    OPEN_VIP  = "009030", // 开通vip
    GET_FRIEND_INFO = "009015",//获取好友数据
    GET_FRIEND_LIST = "009004",//获取好友列表数据
    SEARCH_FRIEND_INFO_ID = "009005",//查询单个好友

    


    GET_DOT_INFO = "020001", // 沙场点兵 获取沙场点兵房间信息
	JOIN_DOT     = "020002", // 沙场点兵 玩家报名参加沙场点兵游戏
	SIGN_DOT     = "020003", // 沙场点兵 玩家沙场点兵签到本次沙场点兵游戏
	GAIN_DOT     = "020004", // 沙场点兵 玩家领取上一期的灵石瓜分
	CLEAR_DOT    = "020005", // 沙场点兵 清除缓存中的userId
	DOT_RANK     = "020006", // 沙场点兵 排行榜
	DOT_RECORD   = "020007", // 沙场点兵 记录

    DEL_ACCOUNT = '009010',//注销账号
    TRANS_CURRENCY_RECORD = '07800001',
    CLOCK_IN_RANK = '020006',
    //local use
    updateSectList = 'updateSectList',
    XXYY_END = 'XXYY_END'
}
