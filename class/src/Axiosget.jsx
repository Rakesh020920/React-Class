import React from "react";
import axios from 'axios'

class Axiosget extends React.Component {
  constructor(){
    super()
    this.state={
        arr:[]
    }
  }

  render(){
    return(
      <div>
        <center><button onClick={()=>{
            axios.get('https://dummyjson.com/products')
            .then((res)=>{
                console.log("responce:",res)
                this.setState({arr:res.data.products})
            })
            .catch((err)=>{
                console.log("error",err)
            })
        }}>SHOW DATA</button></center>

        <table border="1">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
                {this.state.arr.map((val)=>(
                    <tr key={val.id}>
                        <td>{val.title}</td>
                        <td>{val.description}</td>
                        <td>{val.category}</td>
                        <td>{val.price}</td>
                    </tr>
                ))}
                </tbody>
        </table>
      </div>
    )
  }
}

export default Axiosget