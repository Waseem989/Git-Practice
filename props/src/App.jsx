import './App.css'
import StudentCard from './component/StudentCard'


function App() {
  const students = [
    { id: 1, name: "Ali", age: 21, course: "React" },
    { id: 2, name: "Sara", age: 23, course: "JavaScript" },
    { id: 3, name: "Ahmed", age: 22, course: "Node.js" },
    { id: 4, name: "Usman", age: 24, course: "Python" }
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl">
        <header className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-violet-600">
            Student Directory
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Meet the students
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
