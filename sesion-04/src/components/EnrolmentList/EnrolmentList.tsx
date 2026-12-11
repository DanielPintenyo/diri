import { useEffect, useState } from "react";
import { MdEdit, MdDelete } from "react-icons/md"; 
import type { Student } from "../../entities/Student";
import "./EnrolmentList.css";

import {
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridBody,
  DataGridRow,
  DataGridCell,
  createTableColumn,
  type TableColumnDefinition,
} from "@fluentui/react-components";

interface EnrolListProps {
  student?: Student;
  onStudentRemoved: (student: Student) => void;
  onStudentEditing: (student: Student) => void;
}



function EnrolList(props: EnrolListProps) {

  const [items, setItems] = useState<Student[]>([]);

  const columns: TableColumnDefinition<Student>[] = [

  createTableColumn<Student>({
    columnId: "firstName",
    renderHeaderCell: () => "Nombre",
    renderCell: (item) => item.firstName,
  }),

  createTableColumn<Student>({
    columnId: "lastName",
    renderHeaderCell: () => "Apellidos",
    renderCell: (item) => item.lastName,
  }),

  createTableColumn<Student>({
    columnId: "program",
    renderHeaderCell: () => "Estudios",
    renderCell: (item) => item.program,
  }),

  createTableColumn<Student>({
        columnId: "actions",
        renderHeaderCell: () => "Acciones",
        renderCell: (item) => (
        <div>
        <MdEdit style={{ cursor: 'pointer', marginRight: '10px' }} onClick={() => handleEdit(item)} />
        <MdDelete style={{ cursor: 'pointer' }} onClick={() => handleDelete(item)} />
        </div>
        ),
    }), 
];

const handleDelete = (item: Student) => {
 setItems(prev => prev.filter(i => i.id !== item.id));
 props.onStudentRemoved(item);
}

const handleEdit = (item: Student) => {
 props.onStudentEditing(item);
}

  useEffect(() => {
    if (props.student) {
        const editado = props.student;
        if (editado.id === undefined) {
            const student: Student = { ...editado, id: crypto.randomUUID() };
            setItems(prev => [...prev, student]);
        } else {
            // reemplazamos el estudiante sin modificar la lista anterior
        setItems(prev => prev.map(s => (s.id === editado.id ? editado : s)));
        }
    }
  }, [props.student]);

  return (
    <div className="enrolList">

      <DataGrid
        items={items}
        columns={columns}
        getRowId={(item) => item.id!}
      >

        <DataGridHeader>
          <DataGridRow>
            {({ renderHeaderCell }) => (
              <DataGridHeaderCell>
                {renderHeaderCell()}
              </DataGridHeaderCell>
            )}
          </DataGridRow>
        </DataGridHeader>

        <DataGridBody<Student>>
          {({ item, rowId }) => (
            <DataGridRow<Student> key={rowId}>
              {({ renderCell }) => (
                <DataGridCell>
                  {renderCell(item)}
                </DataGridCell>
              )}
            </DataGridRow>
          )}
        </DataGridBody>

      </DataGrid>

    </div>
  );
}

export default EnrolList;
