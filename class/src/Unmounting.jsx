import React from "react";

class Unmonting extends React.Component {
  constructor(props){
    super(props)
  }
  componentWillUnmount(){
    console.log("component will unmount...")
  }

  render(){
    return(
      <div>
        <button onClick={this.props.hide}>HIDE</button>
        <h1>HELLO</h1>
      </div>
    )
  }
}
export default Unmonting;