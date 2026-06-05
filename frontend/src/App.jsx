import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMjExZmEzNWI5YWIxMDQ2MzU3OWYyNyIsImlhdCI6MTc4MDU2NjUyMCwiZXhwIjoxNzgxMTcxMzIwfQ.m0uQp5kXzzAA-0uPRVqZrNv2ZCfe-HWXXjv0MAMCy6o";

  useEffect(() => {
    fetchProjects();
    fetchTasks();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/projects",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "auto",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#2563eb",
        }}
      >
        TaskFlow Pro
      </h1>

      <p
        style={{
          textAlign: "center",
          fontSize: "18px",
          marginBottom: "40px",
          color: "#555",
        }}
      >
        Manage Projects, Tasks, Team Members and Comments
      </p>

      {projects.map((project) => (
        <div
          key={project._id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "15px",
            padding: "25px",
            marginBottom: "30px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            backgroundColor: "#fff",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
            }}
          >
            {project.name}
          </h2>

          <p>
            <strong>Description:</strong> {project.description}
          </p>

          <p>
            <strong>Owner:</strong> {project.owner?.name}
          </p>

          <h3>👥 Team Members</h3>

          {project.members?.length > 0 ? (
            project.members.map((member) => (
              <div
                key={member._id}
                style={{
                  padding: "5px 0",
                }}
              >
                👤 {member.name} ({member.email})
              </div>
            ))
          ) : (
            <p>No Members</p>
          )}

          <hr style={{ margin: "20px 0" }} />

          <h3>📋 Tasks</h3>

          {tasks
            .filter(
              (task) =>
                task.project &&
                task.project._id === project._id
            )
            .map((task) => (
              <div
                key={task._id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "15px",
                  marginBottom: "15px",
                  backgroundColor: "#f9fafb",
                }}
              >
                <h4>{task.title}</h4>

                <p>{task.description}</p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        task.status === "Completed"
                          ? "green"
                          : task.status === "In Progress"
                          ? "orange"
                          : "gray",
                    }}
                  >
                    {task.status}
                  </span>
                </p>

                <h4>💬 Comments</h4>

                {task.comments?.length > 0 ? (
                  task.comments.map((comment) => (
                    <p key={comment._id}>
                      💬 {comment.text}
                    </p>
                  ))
                ) : (
                  <p>No Comments</p>
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default App;