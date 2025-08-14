interface RewardListener {
    onRewardShow(key: string):void;

    onRewardClick():void;

    onRewardClose(key: string):void;

    onRewardVideoEnd(key: string):void;

    onRewardVideoStart():void;

    onRewardVerify(key: string, arg: number):void;

    onServiceResponse(code: number):void;

    onRewardError(errorCode: string, errorMessage: string):void;

}

