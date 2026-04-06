import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tickets, setTickets] = useState([]);

  // 👨‍💻 Employees
  const employees = [
    { name: "Rahul", department: "Access", load: 2 },
    { name: "Priya", department: "HR", load: 1 },
    { name: "Amit", department: "Finance", load: 3 },
    { name: "Neha", department: "General", load: 0 },
  ];

  // 🧠 AI Analysis
  const analyzeTicket = (text) => {
    let category = "General";
    let severity = "Low";
    let action = "assign";

    const lowerText = text.toLowerCase();

    if (lowerText.includes("password") || lowerText.includes("login")) {
      category = "Access";
      severity = "High";
      action = "auto_resolve";
    } else if (lowerText.includes("salary") || lowerText.includes("payment")) {
      category = "Finance";
      severity = "Medium";
    } else if (lowerText.includes("leave")) {
      category = "HR";
      severity = "Low";
      action = "auto_resolve";
    }

    return { category, severity, action };
  };

  // 🤖 Auto Reply
  const getAutoReply = (category) => {
    if (category === "Access") {
      return "To reset your password, click on 'Forgot Password' on the login page.";
    } else if (category === "HR") {
      return "You can apply for leave in the HR portal under the leave section.";
    } else {
      return "Our team will get back to you soon.";
    }
  };

  // 👨‍💻 Assign Employee
  const assignEmployee = (category) => {
    const filtered = employees.filter(
      (emp) => emp.department === category
    );

    if (filtered.length === 0) return "Not Assigned";

    let selected = filtered[0];

    for (let emp of filtered) {
      if (emp.load < selected.load) {
        selected = emp;
      }
    }

    return selected.name;
  };

  // 📩 Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const aiResult = analyzeTicket(description);

    let reply = "";
    let status = "New";
    let assignedTo = "";

    if (aiResult.action === "auto_resolve") {
      reply = getAutoReply(aiResult.category);
      status = "Resolved";
    }

    if (aiResult.action === "assign") {
      assignedTo = assignEmployee(aiResult.category);
    }

    const newTicket = {
      id: Date.now(),
      title,
      description,
      status,
      category: aiResult.category,
      severity: aiResult.severity,
      action: aiResult.action,
      reply,
      assignedTo,
    };

    setTickets([...tickets, newTicket]);

    setTitle("");
    setDescription("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎫 Ticket System</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <textarea
          placeholder="Describe your issue"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br /><br />

        <button type="submit">Create Ticket</button>
      </form>

      <h2>📋 Tickets</h2>

      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{ticket.title}</h3>
          <p>{ticket.description}</p>
          <p>Status: {ticket.status}</p>
          <p>Category: {ticket.category}</p>
          <p>Severity: {ticket.severity}</p>
          <p>Action: {ticket.action}</p>

          {ticket.reply && (
            <p>
              <b>Reply:</b> {ticket.reply}
            </p>
          )}

          {ticket.assignedTo && (
            <p>
              <b>Assigned To:</b> {ticket.assignedTo}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;