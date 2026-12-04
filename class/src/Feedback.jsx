import React from "react";
import './feedback.css'

class Feedback extends React.Component {
  constructor(){
    super()
    this.state={
        count:0,
        count1:0,
        count2:0
    }
}
    handleclick=()=>{
        this.setState({count:this.state.count+1})
    }
    handleclick1=()=>{
        this.setState({count1:this.state.count1+1})
    }
    handleclick2=()=>{
        this.setState({count2:this.state.count2+1})
    }
    submitclick=()=>{
        this.setState({count:0,count1:0,count2:0})
    }


  render(){
    // console.log(this.state)
    return(
      <div className="feedback-box">
        <h2>ENTER YOUR FEEDBACK</h2>

        <button onClick={this.handleclick}>HAPPY 😄</button>
        <button onClick={this.handleclick1}>NEUTRAL 😐</button>
        <button onClick={this.handleclick2}>SAD 😞</button><br/><br/>
        
        <button onClick={this.submitclick}>SUBMIT</button><br/><br/>

        <div>😄 HAPPY BUTTON Clicked {this.state.count} Times</div>
        <div>😐 NEUTRAL BUTTON Clicked {this.state.count1} Times</div>
        <div>😞 SAD BUTTON Clicked {this.state.count2} Times</div>

      </div>
    )
  }
}

export default Feedback