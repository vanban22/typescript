import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import type { ITasks } from "./Tasks";

function Detail() {
  const { id } = useParams();
  const [task, setTask] = useState<ITasks | undefined>();

  useEffect(() => {
    const getTaskById = async () => {
      try {
        if (!id) return;

        const { data } = await axios.get(`http://localhost:3000/tasks/${id}`);
        if (data) setTask(data);
      } catch (error) {
        console.log(error);
        toast.error("Lấy chi tiết thất bại");
      }
    };

    getTaskById();
  }, [id]);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Chi tiết task</h2>

        <div className="space-x-2">
          <Link
            to="/list"
            className="px-3 py-1 text-xl bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Quay lại
          </Link>


        </div>
      </div>

      <div className="p-4 text-xl">
        {task && (
          <div className="space-y-2">
            <p><b>Title:</b> {task.title}</p>
            <p><b>DueDate:</b> {task.dueDate}</p>
            <p><b>Priority:</b> {task.priority}</p>
            <p><b>Status:</b> {task.status ? "true" : "false"}</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Detail;
