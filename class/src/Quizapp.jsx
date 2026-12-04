import React from "react";

class Quizapp extends React.Component {
  constructor(){
    super()
    this.state={
      answer:{},
      score:""
    }
  }
  questions=[
  {
    id:1,
    qn: "What is the capital of India?",
    option: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    ca: "New Delhi"
  },
  {
    id:2,
    qn: "Which planet is known as the Red Planet?",
    option: ["Earth", "Mars", "Jupiter", "Saturn"],
    ca: "Mars"
  },
  {
    id:3,
    qn: "Who is known as the Father of the Nation in India?",
    option: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhash Chandra Bose", "Bhagat Singh"],
    ca: "Mahatma Gandhi"
  },
  {
    id:4,
    qn: "Which is the largest ocean in the world?",
    option: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    ca: "Pacific Ocean"
  },
  {
    id:5,
    qn: "Which language is used for styling web pages?",
    option: ["HTML", "CSS", "Java", "Python"],
    ca: "CSS"
  }
]

handlechange=(id,e)=>{
  const selectedvalue=e.target.value
  console.log("question id:",id,"selected answer:",selectedvalue)
  this.setState(()=>({
    answer:{
      ...this.state.answer,
      [id]: selectedvalue
    }
}))
}

handleclick=()=>{
  let correctAns=0
  this.questions.forEach((q)=>{
    if(this.state.answer[q.id] !== undefined){
      if(this.state.answer[q.id].toString() == q.ca.toString()){
        correctAns++
      }
    }
  })
  this.setState({score: correctAns})
}
  render(){
    return(
      <div>
        <div>
          <nav>
            <h1>QUIZ APP</h1>
          </nav>
        </div>

        <div>
          <div>
            <h2>GK QUIZ</h2>
          </div>

          <div>
            {this.questions.map((v)=>(
              <div key={v.id}>
                <div>
                  <h3>
                    {v.id}.{v.qn}
                  </h3>
                </div>
                <div>
                  {v.option.map((option,index)=>(
                    <div key={index}>
                      <input type="radio"
                      name={v.id}
                      value={option}
                      onChange={(e)=>this.handlechange(v.id,e)} />
                      <label>{option}</label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div>
            <button onClick={this.handleclick}>SUBMIT</button>
          </div>
          <div>
            <h3>your score:{this.state.score}</h3>
          </div>
        </div>
      </div>
    )
  }
}

export default Quizapp;