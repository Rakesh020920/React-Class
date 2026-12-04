import React from "react";
class Props extends React.Component{
  constructor(Props){
    super(Props)
  }
  render(){
    return(
      <div>
        <h1>Hello React JS</h1>
        {this.props.name}
      </div>
    )
  }
}
export default Props