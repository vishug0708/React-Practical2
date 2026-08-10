function StudentCard(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>

      <p>Enrollment: {props.enrollment}</p>

      <p>Course: {props.course}</p>

      <p>Semester: {props.semester}</p>
    </div>
  );
}

export default StudentCard;