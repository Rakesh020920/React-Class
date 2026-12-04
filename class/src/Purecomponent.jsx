import React from "react";

class Purecomponent extends React.PureComponent {
  constructor(props){
    super(props)
  }

  render(){
    console.log(this.props)
    return(
      <div>
      Hello{this.props.name}
      </div>
    )
  }
}

export default Purecomponent;