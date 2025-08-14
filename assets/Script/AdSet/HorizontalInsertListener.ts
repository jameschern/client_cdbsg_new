interface HorizontalInsertListener {
    onHorizontalInsertShow():void;

    onHorizontalInsertClick():void;

    onHorizontalInsertClose():void;

    onHorizontalInsertError(errorCode: string, errorMessage: string):void;
}