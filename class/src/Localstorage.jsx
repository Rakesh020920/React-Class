import React from "react"   

class Localstorage extends React.Component {
  constructor(){
    super()
    this.state={
        name:"",
        password:""
    }
}
    handleNamechange=(e)=>{
        this.setState({name:e.target.value})
    }
    handlePasswordchange=(e)=>{
        this.setState({password:e.target.value})
    }
    setItem=()=>{
        localStorage.setItem("Name",this.state.name)
        localStorage.setItem("Password",this.state.password)
    }
    getItem=()=>{
        const getName=localStorage.getItem("Name")
        const getPassword=localStorage.getItem("Password")
        console.log("Name:",getName)
        console.log("Password",getPassword)
    }
    removeItem=()=>{
        localStorage.removeItem("Name")
    }
    clearAll=()=>{
        localStorage.clear()
    }

render(){
    return(
      <div>
        <input type="text" name="name" placeholder="NAME" onChange={this.handleNamechange}/><br/>
        <input type="password" name="password" placeholder="PASSWORD" onChange={this.handlePasswordchange}/><br/>

        <button onClick={this.setItem}>SET ITEM</button><br/>
        <button onClick={this.getItem}>GET ITEM</button><br/>
        <button onClick={this.removeItem}>REMOVE ITEM</button><br/>
        <button onClick={this.clearAll}>CLEAR</button><br/>
        {this.state.name} {this.state.password}
      </div>
    )
  }
}
export default Localstorage