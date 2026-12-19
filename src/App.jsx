import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import Employees from "./components/Employees";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <nav className="navbar navbar-dark bg-primary shadow">
        <div className="container">
          <a className="navbar-brand" href="/">
            Employee Management System
          </a>
        </div>
      </nav>
      <Employees />
    </>
  );
}

export default App;
