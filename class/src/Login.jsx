import React from "react";

class Login extends React.Component {
  constructor(props){
    super(props)
  }

  render(){
    return(
      <div>
        <h1>LOGIN</h1>
        <input type="text" name="name" placeholder="NAME" /><br/>
        <input type="password" name="password" placeholder="PASSWORD" /><br/>

        <button>LOGIN</button>
        <button onClick={()=>{this.props.checklogin()}}>REGISTER</button>
        
      </div>
    )
  }
}

export default Login;