import './App.css';

import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolmentList/EnrolmentList';

import useEnrolmentViewModel from './viewmodels/useEnrolmentViewModel';

function App() {

  const vm = useEnrolmentViewModel();

  return (
    <div className="App">

      <div className="programs">

        <ul className="ulEnrol">

          <li className="parentLabels">

            <input
              type="radio"
              value="UG"
              name="programGroup"
              checked={vm.program === 'UG'}
              onChange={() => vm.setProgram('UG')}
            />

            Grado

            <input
              type="radio"
              className="radioSel"
              value="PG"
              name="programGroup"
              checked={vm.program === 'PG'}
              onChange={() => vm.setProgram('PG')}
            />

            Postgrado

          </li>

          <li>
            Matriculaciones actuales ({vm.program}):{' '}
            {vm.selectedEnrolments}
          </li>

        </ul>

      </div>

      <EnrolmentForm
        chosenProgram={vm.program}
        editingStudent={vm.editingStudent}
        accion={vm.accion}
        pendiente={vm.pendiente}
        error={vm.estado.error}
        welcomeMessage={vm.estado.message}
        onCancel={vm.cancelEditing}
      />

      <EnrolList
        students={vm.students}
        onStudentRemoved={vm.removeStudent}
        onStudentEditing={vm.editStudent}
      />

    </div>
  );
}

export default App;