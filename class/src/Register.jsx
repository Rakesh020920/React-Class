import React from "react";

class Register extends React.Component {
  constructor(){
    super()
  }

  render(){
    return(
      <div>
        <h1>REGISTER</h1>
        <input type="text" name="name" placeholder="NAME" /><br/>
        <input type="password" name="password" placeholder="PASSWORD" /><br/>
        <input type="email" name="email" placeholder="EMAIL ID" /><br/>

        <button onClick={()=>{this.props.checklogin()}}>LOGIN</button>
        <button>REGISTER</button>
      </div>
    )
  }
}

export default Register;