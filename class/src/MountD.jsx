import React from "react";

class MountD extends React.Component {
  constructor(){
    super()
    this.state={
        color:"Red"
    }
  }
  componentDidMount(){
    console.log("componentDidMount is called")
  }

  render(){
    return(
      <div>
        <button onClick={()=>{
            this.setState({
                color:"Orange"
            })
        }}>{this.state.color}</button>
      </div>
    )
  }
}

export default MountD;