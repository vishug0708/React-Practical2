import "./App.css";
import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div>
      <h1 className="title">Student Profile Cards</h1>

      <StudentCard
        name="Vishu Gupta"
        enrollment="24032211039"
        course="BCA"
        semester="5"
      />

      <StudentCard
        name="Rahul Patel"
        enrollment="24032211040"
        course="BCA"
        semester="5"
      />

      <StudentCard
        name="Amit Shah"
        enrollment="24032211041"
        course="BCA"
        semester="5"
      />
    </div>
  );
}

export default App;