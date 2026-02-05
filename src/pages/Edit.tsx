import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { TaskAdd } from "./Tasks";

function Edit() {
  const { id } = useParams();
  const nav = useNavigate();

  const [form, setForm] = useState<TaskAdd>({
    title: "",
    dueDate: "",
    priority: "",
    status: false,
  });

  useEffect(() => {
    const getTaskById = async () => {
      try {
        if (!id) return;

        const { data } = await axios.get(`http://localhost:3000/tasks/${id}`);
        if (data) {
          setForm({
            title: data.title || "",
            dueDate: data.dueDate || "",
            priority: data.priority || "",
            status: !!data.status,
          });
        }
      } catch (error) {
        console.log(error);
        toast.error("Lấy dữ liệu sửa thất bại");
      }
    };

    getTaskById();
  }, [id]);

  const onSubmit = async (value: TaskAdd) => {
    if (!id) return;

    try {
      await axios.put(`http://localhost:3000/tasks/${id}`, value);
      toast.success("Cập nhật thành công");
      nav("/list");
    } catch {
      toast.error("Cập nhật thất bại");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Sửa task</h2>

        <Link
          to="/list"
          className="px-3 py-1 text-xl bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Quay lại
        </Link>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(form);
        }}
        className="p-4 space-y-4 text-xl"
      >
        <div>
          <label className="block mb-1">Title</label>
          <input
            className="border w-full p-2 rounded"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-1">DueDate</label>
          <input
            type="date"
            className="border w-full p-2 rounded"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-1">Priority</label>
          <select
            className="border w-full p-2 rounded"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="">-- Chọn mức độ --</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.checked })}
            />
            Status
          </label>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
        >
          Cập nhật
        </button>
      </form>
    </div>
  );
}

export default Edit;
