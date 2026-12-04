import React from "react";

class Form extends React.Component {
  constructor(){
    super()
    this.state={
        data:{}
    }
    this.handleclick=this.handleclick.bind(this)
    }
    handlechange=(e)=>{
        this.setState({
            data:({...this.state.data,[e.target.name]:e.target.value})
        })
    }
    handleclick(){
        console.log(this.state.data)
    }

  render(){
    return(
      <div>
        <input type="text" name="name" placeholder="NAME" onChange={(e=>{this.handlechange(e)})}/><br/>

        <input type="password" name="password" placeholder="PASSWORD" onChange={(e=>{this.handlechange(e)})} /><br/>

        <button onClick={this.handleclick}>LOGIN</button>
        
      </div>
    )
  }
}

export default Form;