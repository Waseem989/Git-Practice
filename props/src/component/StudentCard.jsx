const StudentCard = ({ student }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/70 bg-white shadow-lg shadow-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-300/70">
      <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500" />

      <div className="p-6">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-700">
            {student.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Student
            </p>
            <h2 className="truncate text-xl font-bold text-slate-900">
              {student.name}
            </h2>
          </div>
        </div>

        <dl className="space-y-3 border-t border-slate-100 pt-5">
          <div className="flex items-center justify-between">
            <dt className="text-sm font-medium text-slate-500">Age</dt>
            <dd className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
              {student.age}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-sm font-medium text-slate-500">Course</dt>
            <dd className="rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700">
              {student.course}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
};

export default StudentCard;
