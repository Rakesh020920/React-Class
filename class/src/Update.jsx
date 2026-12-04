import React from "react";

class Update extends React.Component {
  constructor(){
    super()
     this.state={
        count:0
    }
  }

  render(){
    return(
      <div>
        <button onClick={()=>{
            this.setState({
                count:this.state.count+1
            })
        }}>INCREMENT</button>
        
        {this.state.count}

        <button onClick={()=>{
            this.setState({
                count:this.state.count-1
            })
        }}>DECREMENT</button>
        
      </div>
    )
  }
}

export default Update;