interface InsertListener {
    onInsertShow():void;

    onInsertClick():void;

    onInsertClose():void;

    onInsertError(errorCode: string, errorMessage: string):void;
}