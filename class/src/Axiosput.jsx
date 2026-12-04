import axios from "axios";
import React from "react";

class Axiosput extends React.Component {
  constructor(){
    super()
    this.state={
        id:"",
        title:"",
        description:"",
        category:"",
        price:""
    }
}
  handlechange=(e)=>{
        this.setState({[e.target.name]:e.target.value})
    }

  handleupdate=()=>{
    const{id,title,description,category}=this.state
    const updateData={id,title,description,category}

    axios.put(`https://fakestoreapi.com/products/${id}`,updateData)
    .then((res)=>{
        console.log("put responce",res.data)
        alert("Product updated successfully")
    })
    .catch((err)=>{
        console.log("put error",err)
    })
}

  render(){
    return(
      <div>
        <input type="text" name="id" placeholder="ID" value={this.state.id} onChange={this.handlechange}/><br/>

        <input type="text" name="title" placeholder="TITLE" value={this.state.title} onChange={this.handlechange}/><br/>

        <input type="text" name="description" placeholder="DESCRIPTION" value={this.state.description} onChange={this.handlechange}/><br/>

        <input type="text" name="category" placeholder="CATEGORY" value={this.state.category} onChange={this.handlechange}/><br/>

        <input type="text" name="price" placeholder="PRICE" value={this.state.price} onChange={this.handlechange}/><br/><br/>

        <button onClick={this.handleupdate}>UPDATE</button>
      </div>
    )
  }
}

export default Axiosput;