import React from "react"
class Onchange extends React.Component {
  constructor(){
    super()
    this.state={
        name:""
    }
}
  handlechange=(e)=>{
    this.setState({name:e.target.name})
    console.log(e.target.value)
}
render(){
    return(
    <div>
        <input type="text" name="name" placeholder="Enter your Name" onChange={this.handlechange} />
    </div>
    )
  }
}
export default Onchange