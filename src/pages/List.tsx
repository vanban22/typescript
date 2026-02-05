import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import type { ITasks } from "./Tasks";

const API_URL: string = "http://localhost:3000/tasks";

function List() {
  const [tasks, setTasks] = useState<ITasks[]>([]);

  useEffect(() => {
    const getAllTask = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/tasks`);
        if (data) {
          setTasks(data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getAllTask();
  }, []);


  const handleDelete = async (id: string): Promise<void> => {
    try {
      if (!id) return;
      if (window.confirm("Bạn có muốn xóa?")) {
        await axios.delete(`${API_URL}/${id}`);

        setTasks((prev: ITasks[]): ITasks[] => {
          return prev.filter((item: ITasks) => item.id !== id);
        });

        toast.success("Xóa thành công");
      }
    } catch (error) {
      console.log(error);
      toast.error("Xóa thất bại");
    }
  };

  return (
    <div className="max-w-10xl mx-auto bg-white rounded-lg shadow">
      <div className="p-4 border-b flex justify-between">
        <h2 className="text-2xl font-semibold">Danh sách task</h2>
        <Link
          to="/add"
          className="px-3 py-1 text-xl bg-green-500 text-white rounded hover:bg-green-600"
        >
          Thêm mới
        </Link>
      </div>

      <div className="overflow-x-auto">
  <table className="min-w-full border-collapse">
    <thead className="bg-gray-50">
      <tr>
        <th className="px-4 py-3 text-left text-xl font-medium text-gray-600">#</th>
        <th className="px-4 py-3 text-left text-xl font-medium text-gray-600">title</th>
        <th className="px-4 py-3 text-left text-xl font-medium text-gray-600">dueDate</th>
        <th className="px-4 py-3 text-left text-xl font-medium text-gray-600">priority</th>
        <th className="px-4 py-3 text-left text-xl font-medium text-gray-600">status</th>
        <th className="px-4 py-3 text-left text-xl font-medium text-gray-600">action</th>
      </tr>
    </thead>

    <tbody className="divide-y text-xl">
      {tasks.map((item, index) => (
        <tr key={item.id} className="hover:bg-gray-50">
          <td className="px-4 py-3">{index + 1}</td>
          <td className="px-4 py-3">{item.title}</td>
          <td className="px-4 py-3">{item.dueDate}</td>
          <td className="px-4 py-3">{item.priority}</td>
          <td className="px-4 py-3">{item.status ? "true" : "false"}</td>

          <td className="px-4 py-3">
            <div className="flex gap-2">
              <Link
                to={`/details/${item.id}`}
                className="px-3 py-1 text-xl bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Chi tiết
              </Link>

              <Link
                to={`/edit/${item.id}`}
                className="px-3 py-1 text-xl bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Sửa
              </Link>

              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1 text-xl bg-red-500 text-white rounded hover:bg-red-600"
              >
                Xóa
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

    </div>
  );
}

export default List;
