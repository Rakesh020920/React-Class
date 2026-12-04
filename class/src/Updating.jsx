import React from "react";

class Updating extends React.Component {
  constructor(props){
    super(props)
    this.state={
      counter:0
    }
    console.log("Constructor Called")
  }
  static getDerivedStateFromProps(nextProps,prevState){
    console.log("getDerivedStateFromProps called")
    return null
  }
  componentDidMount(){
    console.log("componentDidMount called")
  }
  shouldComponentUpdate(nextProps,nextState){
    console.log("shouldComponentUpdate called")
    return true
  }
  getSnapshotBeforeUpdate(prevProps,prevState){
    console.log("getSnapshotBeforeUpdate called")
    return null
  }
  componentDidUpdate(prevProps,prevState,snapshot){
    console.log("componentDidUpdate called")
  }
  componentWillUnmount(){
    console.log("componentWillUnmount called")
  }
  render(){
    console.log("render called")
    return(
      <div>
      <h1>Component Lifecycle Example</h1>
      <p>Counter:{this.state.counter}</p>
      <button onClick={this.incrementCounter}>Increment</button>
      </div>
    )
  }
  incrementCounter=()=>{
    this.setState((prevState)=>({
      counter:prevState.counter+1
    }))
  }
}

export default Updating;