import { useState, type ChangeEvent, type FormEvent } from 'react';
import './App.css'
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm'
function App() {
const [program, setProgram] = useState("UG");
const [enrolments, setEnrolments] = useState(0);

const handleChangeEnrolments = (updateEnrolments: number) => {
 setEnrolments(updateEnrolments);
};

 const handleChangeProgram = (event: FormEvent<HTMLLIElement>) => {
  const input = event.target as HTMLInputElement;
  setProgram(input.value); 
 };
 return (
  <div className="App">
      <div className="programs">
        <ul className="ulEnrol">
        <li className="parentLabels"
  onChange={handleChangeProgram}>
        <input
        type="radio"
        value="UG"
        name="programGroup"
        defaultChecked 
        />
        Grado
        <input
        type="radio"
        className="radioSel"
        value="PG"
        name="programGroup"
        />
        Postgrado
        </li>
        <li>Matriculaciones actuales: {enrolments}</li>
        </ul>
        </div>
        <EnrolmentForm chosenProgram={program} onChangeEnrolments={handleChangeEnrolments} currentEnrolments={enrolments} /> 
      </div>
  )
}
export default App