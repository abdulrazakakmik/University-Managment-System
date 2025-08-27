// StudentList.jsx
import useFetch from '../../hooks/useFetch';

export default function StudentsList({ selectedStudent, setSelectedStudent, setMessageList }) {
  const { data: students, loading, error } = useFetch('/getStudents');

  return (
    <div className="w-full max-w-md p-4 mx-auto my-4  dark:text-white bg-white dark:bg-[#1F2937] border-r rounded-xl shadow-md">
      <h3 className="text-2xl font-semibold mb-4 text-center dark:text-white">Students</h3>

      {loading && <p className="text-gray-500 text-center">Loading students...</p>}
      {error && <p className="text-red-500 text-center">Failed to load students.</p>}

      <div className="space-y-3 ">
        {students?.map((student) => {
          const isSelected = selectedStudent?.student_id === student.student_id;

          return (
            <div
              key={student.student_id}
              onClick={() => {
                setSelectedStudent(student);
                setMessageList([]);
              }}
              className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 dark:text-white bg-white dark:bg-[#1F2937] 
                ${isSelected ? 'bg-blue-100 border-blue-500' : 'bg-gray-50 hover:bg-blue-50 border-gray-300'}`}
            >
              <p className="text-lg font-medium">{student.student_name}</p>
              <p className="text-sm">ID: {student.student_id}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
