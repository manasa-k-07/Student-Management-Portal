import { useState, useRef, useEffect } from "react";

function StudentForm({ addStudent }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  })
  
  const nameRef = useRef();

  useEffect(() => {
    nameRef.current.focus();
  }, [])

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    })}

  const handleSubmit = () => {
    addStudent(student);
    setStudent({
      name: "",
      email: "",
      course: ""
    })}

  return (

    <div>
      <h2>Student Form</h2>
      <input
        ref={nameRef}
        type="text"
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Submit
      </button>

    </div>

  );

}

export default StudentForm;