import { useEffect, useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import { LogOut, Plus, CheckCircle2, Circle } from "lucide-react";
import TaskModal from "../components/TaskModal";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const { user, logout } = useContext(AuthContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (err) {
      console.error("Fetch failed");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}`, { status });
      fetchTasks();
    } catch (err) {
      console.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-100">
        <h1 className="text-xl font-semibold tracking-tight">TaskMaster</h1>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user.role}</p>
          </div>
          <button
            onClick={logout}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
          >
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
            <p className="text-gray-500 mt-1">Manage and track your team tasks.</p>
          </div>
          {user.role === "admin" && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-all shadow-sm"
            >
              <Plus size={16} /> Create Task
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="group p-6 bg-white border border-gray-200 rounded-2xl hover:border-gray-900 transition-all hover:shadow-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-md ${
                  task.status === "done" 
                    ? "bg-green-50 text-green-600" 
                    : "bg-orange-50 text-orange-600"
                }`}>
                  {task.status}
                </span>
                {task.status === "done" ? (
                  <CheckCircle2 size={18} className="text-green-500" />
                ) : (
                  <Circle size={18} className="text-gray-300" />
                )}
              </div>

              <h3 className="font-semibold text-gray-900 mb-2">{task.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6 line-clamp-2">
                {task.description}
              </p>

              <div className="pt-4 border-t border-gray-50">
                <select
                  value={task.status}
                  onChange={(e) => updateStatus(task._id, e.target.value)}
                  className="w-full bg-transparent text-xs font-medium text-gray-500 outline-none cursor-pointer hover:text-gray-900"
                >
                  <option value="todo">Mark as Todo</option>
                  <option value="in-progress">In-Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onTaskCreated={fetchTasks}
        />
      </main>
    </div>
  );
};

export default Dashboard;