import { useEffect, useRef, useState, useActionState } from 'react';
import './EnrolmentForm.css';

import type { Student } from '../../entities/Student';

interface EnrolmentFormProps {
  chosenProgram: string;
  currentEnrolments: number;
  editingStudent?: Student;
  onChangeEnrolments: (updateEnrolments: number) => void;
  onStudentChanged: (student: Student) => void;
}

type Estado = {
  error: string | null;
};

function EnrolmentForm(props: EnrolmentFormProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const lastNameInputRef = useRef<HTMLInputElement>(null);

  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [btnTitle, setBtnTitle] = useState('Registrar');
  const [editingStudentID, setEditingStudentID] = useState<string>();

  // Acción que recibe los datos del formulario
  const registrar = async (
    _anterior: Estado,
    datos: FormData
  ): Promise<Estado> => {
    const firstName = String(datos.get('fname') ?? '').trim();
    const lastName = String(datos.get('lname') ?? '').trim();

    // Validación del nombre
    if (firstName.length < 3) {
      return { error: 'El nombre debe tener al menos 3 caracteres' };
    }

    // Solo contamos las altas, no las actualizaciones
    if (editingStudentID === undefined) {
      props.onChangeEnrolments(props.currentEnrolments + 1);
    }

    props.onStudentChanged({
      id: editingStudentID,
      firstName,
      lastName,
      program: props.chosenProgram
    });

    setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);

    // Preparamos el formulario para una nueva matrícula
    setEditingStudentID(undefined);
    setBtnTitle('Registrar');

    return { error: null };
  };

  // useActionState devuelve el estado, la acción y si está pendiente
  const [estado, accion, pendiente] = useActionState(registrar, {
    error: null
  });

  // Cuando seleccionamos un estudiante para editar, rellenamos los campos
  useEffect(() => {
    if (props.editingStudent) {
      setEditingStudentID(props.editingStudent.id);
      setBtnTitle('Actualizar');

      if (nameInputRef.current) {
        nameInputRef.current.value = props.editingStudent.firstName;
      }

      if (lastNameInputRef.current) {
        lastNameInputRef.current.value = props.editingStudent.lastName;
      }

      nameInputRef.current?.focus();
    }
  }, [props.editingStudent]);

  // Limpia los campos y vuelve al modo de registro
  const limpiar = () => {
    if (nameInputRef.current) {
      nameInputRef.current.value = '';
    }

    if (lastNameInputRef.current) {
      lastNameInputRef.current.value = '';
    }

    setEditingStudentID(undefined);
    setBtnTitle('Registrar');
    nameInputRef.current?.focus();
  };

  return (
    <div>
      <form className="enrolForm" action={accion}>
        <h1>Datos del estudiante - {props.chosenProgram}</h1>

        <label>Nombre:</label>
        <input
          type="text"
          name="fname"
          ref={nameInputRef}
        />

        <label>Apellidos:</label>
        <input
          type="text"
          name="lname"
          ref={lastNameInputRef}
        />

        <button type="submit" disabled={pendiente}>
          {pendiente ? 'Registrando...' : btnTitle}
        </button>

        <button
          type="button"
          onClick={limpiar}
        >
          Cancelar
        </button>

        {estado.error && (
          <p className="message">{estado.error}</p>
        )}

        <label id="studentMsg" className="message">
          {welcomeMessage}
        </label>
      </form>
    </div>
  );
}

export default EnrolmentForm;