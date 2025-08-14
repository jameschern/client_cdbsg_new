interface SplashListener{
    onSplashShow():void;

    onSplashError(errorCode:string,errorMessage:string):void;

    onSplashClick():void;

    onSplashClose():void;
}

