import { useEffect, useRef } from 'react';
import './EnrolmentForm.css';

import type { Student } from '../../entities/Student';

interface EnrolmentFormProps {
  chosenProgram: string;
  editingStudent?: Student;

  accion: (datos: FormData) => void;
  pendiente: boolean;
  error: string | null;
  welcomeMessage: string;

  onCancel: () => void;
}

function EnrolmentForm(props: EnrolmentFormProps) {

  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const lastNameInputRef = useRef<HTMLInputElement>(null);

  // Rellenar los campos cuando se selecciona un estudiante para editar
  useEffect(() => {
    if (props.editingStudent) {
      if (nameInputRef.current) {
        nameInputRef.current.value =
          props.editingStudent.firstName;
      }

      if (lastNameInputRef.current) {
        lastNameInputRef.current.value =
          props.editingStudent.lastName;
      }

      nameInputRef.current?.focus();
    }
  }, [props.editingStudent]);

  const limpiar = () => {
    formRef.current?.reset();
    props.onCancel();
    nameInputRef.current?.focus();
  };

  return (
    <div>

      <form
        ref={formRef}
        className="enrolForm"
        action={props.accion}
      >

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

        <button type="submit" disabled={props.pendiente}>
          {props.pendiente
            ? 'Registrando...'
            : props.editingStudent
              ? 'Actualizar'
              : 'Registrar'}
        </button>

        <button
          type="button"
          onClick={limpiar}
        >
          Cancelar
        </button>

        {props.error && (
          <p className="message error">
            {props.error}
          </p>
        )}

        {props.welcomeMessage && (
          <p id="studentMsg" className="message">
            {props.welcomeMessage}
          </p>
        )}

      </form>

    </div>
  );
}

export default EnrolmentForm;