import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {
  const [count, setCount] = useState(0)
const students = [
  { rollno: 1, name: "Aarav Kumar", rvceid: "RVCE25BCS001", section: "CSE-B" },
  { rollno: 2, name: "Riya Sharma", rvceid: "RVCE25BCS002", section: "CSE-B" },
  { rollno: 3, name: "Vihaan Mehta", rvceid: "RVCE25BCS003", section: "CSE-B" },
  { rollno: 4, name: "Ananya Rao", rvceid: "RVCE25BCS004", section: "CSE-B" },
  { rollno: 5, name: "Ishaan Verma", rvceid: "RVCE25BCS005", section: "CSE-B" },
  { rollno: 6, name: "Meera Nair", rvceid: "RVCE25BCS006", section: "CSE-B" },
  { rollno: 7, name: "Aditya Singh", rvceid: "RVCE25BCS007", section: "CSE-B" },
  { rollno: 8, name: "Saanvi Reddy", rvceid: "RVCE25BCS008", section: "CSE-B" },
  { rollno: 9, name: "Krish Patel", rvceid: "RVCE25BCS009", section: "CSE-B" },
  { rollno: 10, name: "Diya Shankar", rvceid: "RVCE25BCS010", section: "CSE-B" },
 
];

  return (
    <>
     <div>
    name:-{students[count].name}
    rvceid:-{students[count].rvceid}
    sec:-{students[count].section}
<button onClick={() => setCount(count + 1)}>Next</button>
     </div>
    </>
  )
}

export default App
