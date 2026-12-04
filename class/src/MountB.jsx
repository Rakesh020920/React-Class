import React from "react";

class MountB extends React.Component {
  constructor(){
    super()
    console.log("constructor B called")
  }
  static getDerivedStateFromProps(){
    console.log("getderivedStateFromProps B called")
    return null
  }
   componentDidMount(){
    console.log("ComponentDidMount B called")
  }

 render(){
    console.log("Render B called")
    return(
      <div>
        MountB
      </div>
    )
  }
}

export default MountB;