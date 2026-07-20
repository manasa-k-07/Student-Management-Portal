function StudentCard({ student }) {

  return (

    <div className="cards">
      
      <h3>Name : {student.name}</h3>
      <h3>Email : {student.email}</h3>
      <h3>Course : {student.course}</h3>
    </div>

  );

}

export default StudentCard;