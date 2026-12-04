import React from "react";
class Eventbinding extends React.Component{
    constructor(){
        super()
        this.handleclick1=this.handleclick1.bind(this)
    }
    handleclick(){
        alert("BYE")
    }
    handleclick1(){
        alert("HI")
    }
    render(){
        return(
            <div>
                <button onClick={()=>{alert("GOOD BYE")}}>HI</button>
                <button onClick={this.handleclick.bind(this)}>BYE</button>
                <button onClick={this.handleclick1}>GOOD BYE</button>
            </div>
        )
    }
}
export default Eventbinding




