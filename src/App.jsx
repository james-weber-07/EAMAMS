import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {
  const [count, setCount] = useState(0)
  const [studentz, setstudentz] = useState([
    { rollno: 1, name: "Aarav Kumar", rvceid: "RVCE25BCS001", section: "CSE-B", attendence: "" },
    { rollno: 2, name: "Riya Sharma", rvceid: "RVCE25BCS002", section: "CSE-B", attendence: "" },
    { rollno: 3, name: "Vihaan Mehta", rvceid: "RVCE25BCS003", section: "CSE-B", attendence: "" },
    { rollno: 4, name: "Ananya Rao", rvceid: "RVCE25BCS004", section: "CSE-B", attendence: "" },
    { rollno: 5, name: "Ishaan Verma", rvceid: "RVCE25BCS005", section: "CSE-B", attendence: "" },
    { rollno: 6, name: "Meera Nair", rvceid: "RVCE25BCS006", section: "CSE-B", attendence: "" },
    { rollno: 7, name: "Aditya Singh", rvceid: "RVCE25BCS007", section: "CSE-B" },
    { rollno: 8, name: "Saanvi Reddy", rvceid: "RVCE25BCS008", section: "CSE-B" },
    { rollno: 9, name: "Krish Patel", rvceid: "RVCE25BCS009", section: "CSE-B" },
    { rollno: 10, name: "Diya Shankar", rvceid: "RVCE25BCS010", section: "CSE-B" },

  ])
  // const students = [
  //   { rollno: 1, name: "Aarav Kumar", rvceid: "RVCE25BCS001", section: "CSE-B",attendence:"" },
  //   { rollno: 2, name: "Riya Sharma", rvceid: "RVCE25BCS002", section: "CSE-B",attendence:"" },
  //   { rollno: 3, name: "Vihaan Mehta", rvceid: "RVCE25BCS003", section: "CSE-B",attendence:"" },
  //   { rollno: 4, name: "Ananya Rao", rvceid: "RVCE25BCS004", section: "CSE-B",attendence:"" },
  //   { rollno: 5, name: "Ishaan Verma", rvceid: "RVCE25BCS005", section: "CSE-B",attendence:"" },
  //   { rollno: 6, name: "Meera Nair", rvceid: "RVCE25BCS006", section: "CSE-B",attendence:"" },
  //   { rollno: 7, name: "Aditya Singh", rvceid: "RVCE25BCS007", section: "CSE-B" },
  //   { rollno: 8, name: "Saanvi Reddy", rvceid: "RVCE25BCS008", section: "CSE-B" },
  //   { rollno: 9, name: "Krish Patel", rvceid: "RVCE25BCS009", section: "CSE-B" },
  //   { rollno: 10, name: "Diya Shankar", rvceid: "RVCE25BCS010", section: "CSE-B" },

  // ];
   let x=studentz.length
  useEffect(() => {
    console.log(studentz);
  }, [studentz]);
  return (
    <>
      <div id="container">
        <button onClick={() => {if(count>0)setCount(count - 1);}}>BACK</button>
        <button onClick={() => { const updated = [...studentz]; updated[count] = { ...updated[count], attendence: "absent" }; setstudentz(updated);  if (count<x-1) { //x-1 because array starts from 0 index
            setCount(count + 1);
          }
          else{
            alert("ALL STUDENTS ATTENDENCE MARKED .SUBMIT TO PROCEED");
          } }}>ABSENT</button>
        <div id="info">
          <div>Name :- {studentz[count].name}</div>
          <div>RVCE-ID :- {studentz[count].rvceid}</div>
          <div>Section :- {studentz[count].section}</div>
        </div>
        <button onClick={() => {
          const updated = [...studentz];
          updated[count] = { ...updated[count], attendence: "present" };
          setstudentz(updated);
           if (count<x-1) { //x-1 because array starts from 0 index
            setCount(count + 1);
          }
          else{
            alert("ALL STUDENTS ATTENDENCE MARKED .SUBMIT TO PROCEED");
          }
        }}>PRESENT</button>
        <button>submit</button>
      </div>
    </>
  )
}

export default App
