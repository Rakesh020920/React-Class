import axios from "axios";
import React from "react";

class Axiosdelete extends React.Component {
  constructor(){
    super()
  }
    handleclick=()=>{
    axios.delete('https://fakestoreapi.com/products/17')
    .then((res)=>{
        console.log("responce",res.data)
    })
    .catch((err)=>{
        console.log("error",err)
    })
}
render(){
    return(
      <div>
        <button onClick={this.handleclick}>DELETE</button>
      </div>
    )
  }
}

export default Axiosdelete;