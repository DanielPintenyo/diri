import { useState, useActionState } from 'react';
import type { Student } from '../entities/Student';

interface Estado {
  error: string | null;
  message: string;
}

function useEnrolmentViewModel() {

  const [program, setProgram] = useState('UG');

  const [students, setStudents] = useState<Student[]>([]);

  const [editingStudent, setEditingStudent] = useState<Student>();

  // Contadores calculados a partir de la lista
  const ugEnrolments = students.filter(
    student => student.program === 'UG'
  ).length;

  const pgEnrolments = students.filter(
    student => student.program === 'PG'
  ).length;

  const selectedEnrolments =
    program === 'UG' ? ugEnrolments : pgEnrolments;

  // Registrar o actualizar un estudiante
  const registrar = async (
    _anterior: Estado,
    datos: FormData
  ): Promise<Estado> => {

    const firstName = String(datos.get('fname') ?? '').trim();
    const lastName = String(datos.get('lname') ?? '').trim();

    if (firstName.length < 3) {
      return {
        error: 'El nombre debe tener al menos 3 caracteres',
        message: ''
      };
    }

    if (lastName.length === 0) {
      return {
        error: 'Los apellidos son obligatorios',
        message: ''
      };
    }

    if (editingStudent) {

      // Actualizar estudiante existente
      const updatedStudent: Student = {
        ...editingStudent,
        firstName,
        lastName,
        program
      };

      setStudents(prev =>
        prev.map(student =>
          student.id === editingStudent.id
            ? updatedStudent
            : student
        )
      );

      setEditingStudent(undefined);

    } else {

      // Crear estudiante nuevo
      const newStudent: Student = {
        id: crypto.randomUUID(),
        firstName,
        lastName,
        program
      };

      setStudents(prev => [...prev, newStudent]);
    }

    return {
      error: null,
      message: `Bienvenido/a ${firstName} ${lastName}`
    };
  };

  const [estado, accion, pendiente] = useActionState(
    registrar,
    { error: null, message: '' }
  );

  // Eliminar estudiante
  const removeStudent = (student: Student) => {
    setStudents(prev =>
      prev.filter(item => item.id !== student.id)
    );
  };

  // Seleccionar estudiante para editar
  const editStudent = (student: Student) => {
    setEditingStudent(student);
    setProgram(student.program);
  };

  // Cancelar edición
  const cancelEditing = () => {
    setEditingStudent(undefined);
  };

  return {
    program,
    setProgram,

    students,
    editingStudent,

    ugEnrolments,
    pgEnrolments,
    selectedEnrolments,

    accion,
    estado,
    pendiente,

    removeStudent,
    editStudent,
    cancelEditing
  };
}

export default useEnrolmentViewModel;