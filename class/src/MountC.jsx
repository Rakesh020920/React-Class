import React from "react";
import axios from "axios"

class MountC extends React.Component {
  constructor(){
    super()
    this.state={
        data:[]
    }
  }
  
  componentDidMount(){
    console.log("ComponentDidMount C called")
    axios.get('https://fakestoreapi.com/products')
    .then((res)=>{
        console.log("responce",res)
        this.setState({data:res.data})
    })
    .catch((err)=>{
        console.log("error",err)
    })
   }

  render(){
    return(
      <div>
        <h1 align="center">LIFE CYCLE</h1>
        <table border="1">
            <thead>
                <tr>
                <th>TITLE</th>
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                </tr>
            </thead>
            <tbody>
                {this.state.data.map((val)=>(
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

export default MountC