import StudentCard from "./StudentCard";

function StudentList({ students }) {

  if (students.length === 0) {
    return <h2>No Records Found</h2>;
  }

  return (
    <div>
      <h2>Student Details</h2>
      {
        students.map((student, index) => (
          <StudentCard
            key={index}
            student={student}
          />

        )) }
    </div>

  );

}

export default StudentList;