import { useMemo } from "react";

function StudentCount({ students }) {

  const totalStudents = useMemo(() => {
    return students.length;
  }, [students]);

  return (
    <h2>Total Students : {totalStudents}</h2>
  );

}

export default StudentCount;