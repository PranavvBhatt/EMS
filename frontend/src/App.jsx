
import { BrowserRouter , Navigate, Route,Routes } from "react-router-dom"
import EmployeeManagmentApp from "./components/EmployeeManagmentApp.jsx";
import EmployeeDetails from "./components/EmployeeDetails.jsx";


function App() {
 

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="employee" />} />
        <Route path="/employee" element={< EmployeeManagmentApp />} />
        <Route path="/employee/:id" element={< EmployeeDetails />} />



       </Routes>
       </BrowserRouter>
  )
}

export default App
