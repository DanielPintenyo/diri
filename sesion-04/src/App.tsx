
import { useState, type ChangeEvent } from 'react';
import './App.css';

import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolmentList/EnrolmentList';

import type { Student } from './entities/Student';

function App() {

  const [program, setProgram] = useState("UG");

  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);

  // Nuevo estado para almacenar el estudiante
  const [student, setStudent] = useState<Student>();
  const [editingStudent, setEditingStudent] = useState<Student>();

  const handleChangeEnrolments = (updateEnrolments: number) => {
    program === "UG"
      ? setUGEnrolments(updateEnrolments)
      : setPGEnrolments(updateEnrolments);
  };

  const handleChangeProgram = (event: ChangeEvent<HTMLInputElement>) => {
    setProgram(event.target.value);
  };

  // Recibimos el estudiante desde EnrolmentForm
  const handleStudentChanged = (student: Student) => {
    setStudent(student);
  };

  const handleStudentRemoved = (student: Student): void => {
    student.program === "UG" ? setUGEnrolments(ugEnrolments - 1) :
    setPGEnrolments(pgEnrolments - 1);
  };

  const selectedEnrolments = (): number => {
    return program === "UG" ? ugEnrolments : pgEnrolments;
  };

  return (
    <div className="App">

      <div className="programs">
        <ul className="ulEnrol">

          <li className="parentLabels">

            <input
              type="radio"
              value="UG"
              name="programGroup"
              checked={program === "UG"}
              onChange={handleChangeProgram}
            />
            Grado

            <input
              type="radio"
              className="radioSel"
              value="PG"
              name="programGroup"
              checked={program === "PG"}
              onChange={handleChangeProgram}
            />
            Postgrado

          </li>

          <li>
            Matriculaciones actuales ({program}): {selectedEnrolments()}
          </li>

        </ul>
      </div>

      <EnrolmentForm
        chosenProgram={program}
        onChangeEnrolments={handleChangeEnrolments}
        currentEnrolments={selectedEnrolments()}
        onStudentChanged={handleStudentChanged}
        editingStudent={editingStudent}
      />

      <EnrolList student={student} onStudentRemoved={handleStudentRemoved}
      onStudentEditing={setEditingStudent}/>

    </div>
  );
}

export default App;
