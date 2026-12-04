import React from "react";
import Purecomponent from "./Purecomponent";

class Counter1 extends React.Component {
  constructor(props){
    super(props)
    this.state={
        count:0
    }
  }
   handleClick=()=>{
        console.log(this)
        alert("Increment Done...")
    }
    handleClick1=()=>{
        console.log(this)
        alert("Decrement Done...")
    }

  render(){
   let name="this is my first class component program"
    return(
      <div>
        <button onClick={()=>{this.handleClick()
            this.setState(
                {
                    count:this.state.count+1
                }
            )
        }}>INCREMENT</button>

        {this.state.count}

        <button onClick={()=>{this.handleClick1()
            this.setState(
                {
                    count:this.state.count-1
                }
            )
        }}>DECREMENT</button>

        <Purecomponent name={name}/>
      </div>
    )
  }
}

export default Counter1;