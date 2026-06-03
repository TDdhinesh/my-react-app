function MostUsedConditionRender(){

    let checkLogin = false;

    return (
        <>
        {checkLogin && (<><h1>Login Done</h1> </>)}
        {!checkLogin && (<><h1>Please Login</h1> </>)}

        </>
    )
};

export default MostUsedConditionRender;

