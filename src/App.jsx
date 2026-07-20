import { useState } from "react";
import "./App.css";
import StudentForm from "./Components/StudentForm";
import StudentList from "./Components/StudentList";
import StudentCount from "./Components/StudentCount";

function App() {

  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div>
      <h1>Student Portal</h1>
      <StudentForm addStudent={addStudent} />
      <StudentCount students={students} />
      <StudentList students={students} />
    </div>
  );
}

export default App;