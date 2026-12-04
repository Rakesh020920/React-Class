import React from "react";
import MountB from "./MountB";

class MountA extends React.Component {
  constructor(){
    super()
    console.log("constructor A called")
  }
  static getDerivedStateFromProps(){
    console.log("getderivedStateFromProps A called")
    
  }
  componentDidMount(){
    console.log("ComponentDidMount A called")
  }

  render(){
    console.log("Render A called")
    return(
      <div>
        MountA
        <MountB/>
       </div>
    )
  }
}

export default MountA;