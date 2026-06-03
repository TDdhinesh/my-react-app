function ConditionOneRender(){

    let isLoggedIn= true;

    function checkLogin(isLoggedIn){
        if(isLoggedIn){
            return (<>
            <h1>Hi I'm from IF condition Login Done</h1>
            </>)
        }else{
            return (
                <>
                <h1>If Condition Please Login</h1>
                </>
            )
        }
    }

    return (
        <>
        {checkLogin(isLoggedIn)}
        {isLoggedIn ?<>
            <h1>Hi I'm from ternary operator Login Done</h1>
            </> : <>
                <h1>ternary operator Please Login</h1>
                </> }
        </>
    )
}

export default ConditionOneRender;