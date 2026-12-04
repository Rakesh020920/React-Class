import React from "react";
import axios from 'axios';

class Axiospost extends React.Component {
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
    handleclick=()=>{
        const{id,title,description,category,price}=this.state
        const data={id,title,description,category,price}
        console.log(data)

        axios.post('https://fakestoreapi.com/products',data)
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
        <input type="text" name="id" placeholder="ID" value={this.state.id} onChange={this.handlechange}/><br/>

        <input type="text" name="title" placeholder="TITLE" value={this.state.title} onChange={this.handlechange}/><br/>

        <input type="text" name="description" placeholder="DESCRIPTION" value={this.state.description} onChange={this.handlechange}/><br/>

        <input type="text" name="category" placeholder="CATEGORY" value={this.state.category} onChange={this.handlechange}/><br/>

        <input type="text" name="price" placeholder="PRICE" value={this.state.price} onChange={this.handlechange}/><br/><br/>

        <button onClick={this.handleclick}>SUBMIT</button>
    </div>
    )
  }
}

export default Axiospost;