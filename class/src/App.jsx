// syntax //
// import React from "react";
// import Syntax from "./Syntax";
// class App extends React.Component{
//   constructor(){
//     super()
//   }
//   render(){
//     return(
//       <div>
//         <Syntax/>
//       </div>
//     )
//   }
// }
// export default App


// Props //
// import React from "react";
// import Props from "./Props";
// class App extends React.Component{
//   constructor(){
//     super()
//   }
//   render(){
//     let name="Hello Javascript"
//     return(
//       <div>
//         <Props name={name}/>
//       </div>
//     )
//   }
// }
// export default App


// Eventbinding //
// import React from "react";
// import Eventbinding from "./Eventbinding";
// class App extends React.Component{
//   constructor(){
//     super()
//   }
//   render(){
//     return(
//       <div>
//         <Eventbinding/>
//       </div>
//     )
//   }
// }
// export default App


// onchange //
// import React from "react";
// import Onchange from "./Onchange";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Onchange/>
//       </div>
//     )
//   }
// }

// export default App;


// Counter // useState //
// import React from "react";
// import Counter from "./Counter";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Counter/>
//       </div>
//     )
//   }
// }

// export default App;



// Form //
// import React from "react"
// import Form from "./Form"

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Form/>
//       </div>
//     )
//   }
// }

// export default App


// localstorage //
// import React from "react";
// import Localstorage from "./Localstorage";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Localstorage/>
//       </div>
//     )
//   }
// }

// export default App;


// conditionalrendering //
// import React from "react";
// import Login from "./Login";
// import Register from "./Register";

// class App extends React.Component {
//   constructor(){
//     super()
//     this.state={               // conditionalrendering //
//       login:true
//     }
//   }
//   checklogin=()=>{             // method as props //
//     this.setState({
//       login:!this.state.login
//     })
//   }

//   render(){
//     return(
//       <div>
//         {this.state.login?<Login checklogin={this.checklogin}/>:<Register checklogin={this.checklogin}/>}
//       </div>
//     )
//   }
// }

// export default App;


// task //

// import React from "react";
// import Skill from "./Skill";
// import Eduction from "./Eduction";
// import Subject from "./Subject";
// import Hobby from "./Hobby";

// class App extends React.Component {
//   constructor(){
//     super()
//     this.state={
//       page:0
//     }
//   }
//   handleskill=()=>{
//     this.setState({page:0})
//   }
//   handleeduction=()=>{
//     this.setState({page:1})
//   }
//   handlesubject=()=>{
//     this.setState({page:2})
//   }
//   handlehobby=()=>{
//     this.setState({page:3})
//   }


//   render(){
//     return(
//       <div>
//         <button onClick={this.handleskill}>SKILL</button>
//         <button onClick={this.handleeduction}>EDUCTION</button>
//         <button onClick={this.handlesubject}>SUBJECT</button>
//         <button onClick={this.handlehobby}>HOBBY</button>

//         {this.state.page==0?<Skill/>:null}
//         {this.state.page==1?<Eduction/>:null}
//         {this.state.page==2?<Subject/>:null}
//         {this.state.page==3?<Hobby/>:null}
//       </div>
//     )
//   }
// }

// export default App;


// Get api //
// import React from "react";
// import Axiosget from "./Axiosget";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Axiosget/>
//       </div>
//     )
//   }
// }

// export default App;


// Delete api //
// import React from "react";
// import Axiosdelete from "./Axiosdelete";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Axiosdelete/>
//       </div>
//     )
//   }
// }

// export default App;


// Post api //
// import React from "react";
// import Axiospost from "./Axiospost";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Axiospost/>
//       </div>
//     )
//   }
// }

// export default App;


// Put api //
// import React from "react";
// import Axiosput from "./Axiosput";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Axiosput/>
//       </div>
//     )
//   }
// }

// export default App;


// Feedback // task //
// import React from "react";
// import Feedback from "./Feedback";
// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Feedback/>
//       </div>
//     )
//   }
// }

// export default App;



// Quizapp //
// import React from "react";
// // import Quizapp from "./Quizapp"
// import Quizapp2 from "./Quizapp2";

// class App extends React.Component {
//   constructor(){
//     super()
//   }
  
//   render(){
//     return(
//       <div>
//         {/* <Quizapp/> */}
//         <Quizapp2/>
//       </div>
//     )
//   }
// }

// export default App;


// class component //
// import React from "react";
// import Counter1 from "./Counter1";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Counter1/>
//       </div>
//     )
//   }
// }

// export default App;


// lifecycle //
// import React from "react";
// import MountA from "./MountA"

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <MountA/>
//       </div>
//     )
//   }
// }

// export default App;


// Mount C //
// import React from "react";
// import MountC from "./MountC";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <MountC/>
//       </div>
//     )
//   }
// }

// export default App;


// mountD //
// import React from "react";
// import MountD from "./MountD";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <MountD/>
//       </div>
//     )
//   }
// }

// export default App;


// Unmonting //
// import React from "react";
// import Unmonting from "./Unmounting";

// class App extends React.Component {
//   constructor(){
//     super()
//     this.state={
//       show:false
//     }
//   }
  
//   handleclick=()=>{
//     this.setState({show:!this.state.show})
//   }

//   render(){
//     console.log(this.state.show)
//     return(
//       <div>
//         {this.state.show?(
//           <Unmonting hide={this.handleclick}/>
//         ):(
//           <button onClick={this.handleclick}>SHOW</button>
//         )}
//       </div>
//     )
//   }
// }

// export default App;


// Updating //
// import React from "react";
// import Updating from "./Updating";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//     <div>
//       <Updating/>
//     </div>
//     )
//   }
// }

// export default App;


// import React from "react";
// import Onchange from "./Onchange";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <Onchange/>
//       </div>
//     )
//   }
// }

// export default App;


// import React from "react";
// import TodoApp from "./Todoapp";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         <TodoApp/>
//       </div>
//     )
//   }
// }

// export default App;

// import React from "react";
// // import TodoApp from "./Todoapp";
// import Feedback from "./Feedback";

// class App extends React.Component {
//   constructor(){
//     super()
//   }

//   render(){
//     return(
//       <div>
//         {/* <TodoApp/> */}
//         <Feedback/>
//       </div>
//     )
//   }
// }

// export default App;


import React from 'react'
import Expense from './Expense'

function App() {
  return (
    <div><Expense/></div>
  )
}

export default App