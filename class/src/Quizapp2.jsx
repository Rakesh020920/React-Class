import React from "react";

class Quizapp2 extends React.Component {
  constructor(){
    super()
    this.state={
        answer:{},
        score:""
    }
}

questions = [
  {
    id: 1,
    qn: "What is the capital of India?",
    option: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    ca: "New Delhi"
  },
  {
    id: 2,
    qn: "Which planet is known as the Red Planet?",
    option: ["Earth", "Mars", "Venus", "Jupiter"],
    ca: "Mars"
  },
  {
    id: 3,
    qn: "Who is known as the Father of the Nation in India?",
    option: ["Jawaharlal Nehru", "Subhash Chandra Bose", "Mahatma Gandhi", "Bhagat Singh"],
    ca: "Mahatma Gandhi"
  },
  {
    id: 4,
    qn: "Which is the largest ocean in the world?",
    option: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    ca: "Pacific Ocean"
  },
  {
    id: 5,
    qn: "What is the national animal of India?",
    option: ["Lion", "Tiger", "Elephant", "Leopard"],
    ca: "Tiger"
  },
  {
    id: 6,
    qn: "Which language runs in the browser?",
    option: ["Python", "Java", "JavaScript", "C++"],
    ca: "JavaScript"
  },
  {
    id: 7,
    qn: "What does HTML stand for?",
    option: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Hyper Tool Markup Language"
    ],
    ca: "Hyper Text Markup Language"
  },
  {
    id: 8,
    qn: "Which company developed React?",
    option: ["Google", "Microsoft", "Meta", "Amazon"],
    ca: "Meta"
  },
  {
    id: 9,
    qn: "Which hook is used for state management in React?",
    option: ["useEffect", "useRef", "useState", "useMemo"],
    ca: "useState"
  },
  {
    id: 10,
    qn: "What does CSS stand for?",
    option: [
      "Creative Style Sheets",
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    ca: "Cascading Style Sheets"
  }
];

   handlechange=(id,e)=>{
    const selectedvalue=e.target.value;
    console.log("question id",id, "selected answer",selectedvalue)
    this.setState(()=>({
        answer:{
            ...this.state.answer,
            [id]:selectedvalue
        }
    }
    ))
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
    this.setState({score:correctAns})
   }


  render(){
    return(
      <div>
        <nav><h1>QUIZ APP</h1></nav>
        
        <h3>GENERAL KNOWLEAGE</h3>
        <div>
  {this.questions.map((val) => (
    <div key={val.id}>
      <h3>{val.id}. {val.qn}</h3>

      {val.option.map((option, index) => (
        <div key={index}>
          <input
            type="radio"
            name={val.id}
            value={option}
            onChange={(e) => this.handlechange(val.id, e)}
          />
          <label>{option}</label>
        </div>
      ))}
    </div>
  ))}
</div>
        <div>
            <button onClick={this.handleclick}>SUBMIT</button>
        </div>
        <div>
            <h3>your score:({this.state.score})</h3>
        </div>
      </div>
    
    )
  }
  }

export default Quizapp2;