function EventComponent(){

function handleClick(){
    alert('Clicked from Outer function')
}


function handleChange(e){
    alert('Typed' + e.target.value)
}

function handleSubmit(e){

    // To prevent page load after the form submission
    e.preventDefault();
    alert('Form Submitted')
}
    return <>
    
    <button onClick={()=>{alert('Inline Event Clicked')}}>Click Inline</button>
    <br />
    <button onClick={handleClick}>Click Separate Function</button>
    <br />
    <input type="text" onChange={handleChange}/>

    <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
    </form>
    </>
}

export default EventComponent;