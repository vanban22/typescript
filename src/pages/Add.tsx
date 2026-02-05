import { useState } from "react";
import React from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import type { TaskAdd } from "./Tasks";

function Add() {
  const nav = useNavigate();

  const [form, setForm] = useState<TaskAdd>({
    title: "",
    dueDate: "",
    priority: "",
    status: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!form.title.trim()) return toast.error("Title không được để trống");

      const { data } = await axios.post(`http://localhost:3000/tasks`, form);
      if (data) {
        toast.success("Thêm mới thành công");
        nav("/list");
      }
    } catch (error) {
      console.log(error);
      toast.error("Thêm mới thất bại");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Thêm task</h2>

        <Link to="/admin/task" className="px-3 py-1 text-xl bg-gray-500 text-white rounded hover:bg-gray-600" >
          Quay lại
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4 text-xl">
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
            onChange={(e) =>
              setForm({ ...form, priority: e.target.value })
            }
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
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Lưu
        </button>
      </form>
    </div>
  );
}

export default Add;
