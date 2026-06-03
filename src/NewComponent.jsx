const NewComponent = () => {
    const name = 'Dhinesh'
    return (
        <>
            <h1 className="hello-text">Hello Everyone</h1>
            <h2 style={{ backgroundColor: "green" }}>I'm {name}</h2>
            <label htmlFor="userName">UserName</label>
            <input type="text" id="userName" />
            <button onClick={() => { console.log('Clicked!!!') }}>Click</button>
        </>
    )
};

export default NewComponent; 

