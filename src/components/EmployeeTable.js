import React, { useState } from "react";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("")
  const [count, setCount] = useState(101); // start counting from 101

  const addEmployee = () => {
    if (name === "") return;

    const newEmployee = { id: count, name: name ,subject: subject};
    setEmployees([...employees, newEmployee]); // update table
    console.log(newEmployee); // print in console

    setCount(count + 1); // increase count for next employee
    setName(""); // clear input
    setSubject(""); // clear input
  };

  return (
    <div>
      <h2>Employee Table</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject name"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <button onClick={addEmployee}>Add</button>

      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.subject}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
