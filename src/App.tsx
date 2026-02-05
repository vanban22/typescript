import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import AddTasks from "./pages/Add"
import DetailsTasks from "./pages/Detail"
import EditTasks from "./pages/Edit"
import ListTasks from "./pages/List"
import Layout from "./layouts/Layout"
function App() {

  return (
    <>
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<ListTasks />} />
          <Route path="list" element={< ListTasks />} />
          <Route path="add" element={< AddTasks />} />
          <Route path="details/:id" element={< DetailsTasks />} />
          <Route path="edit/:id" element={< EditTasks />} />
        </Route>

      </Routes>
      <Toaster />
    </>
  )
}

export default App
