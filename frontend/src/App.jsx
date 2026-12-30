
import { useEffect, useMemo, useState } from "react";
import api from "./api.js";

const emptyForm = {
  name: "",
  email: "",
  course: "",
  year: "1",
  phone: "",
};

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Load students from the deployed backend
  async function loadStudents(term = search) {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/students", {
        params: term ? { search: term } : {},
      });

      setStudents(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load students. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents("");
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadStudents(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const total = useMemo(() => students.length, [students]);

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function startEdit(student) {
    setEditingId(student._id);

    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      year: String(student.year),
      phone: student.phone || "",
    });

    setNotice("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  // Add or update student
  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const payload = {
        ...form,
        year: Number(form.year),
      };

      if (editingId) {
        await api.put(`/students/${editingId}`, payload);
        setNotice("Student updated successfully.");
      } else {
        await api.post("/students", payload);
        setNotice("Student added successfully.");
      }

      resetForm();
      await loadStudents(search);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save student."
      );
    } finally {
      setSaving(false);
    }
  }

  // Delete student
  async function deleteStudent(student) {
    if (
      !window.confirm(
        `Delete ${student.name}? This cannot be undone.`
      )
    ) {
      return;
    }

    setError("");
    setNotice("");

    try {
      await api.delete(`/students/${student._id}`);

      setNotice("Student deleted successfully.");

      await loadStudents(search);

      if (editingId === student._id) {
        resetForm();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete student."
      );
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">MERN STACK • CRUD PROJECT</p>
          <h1>Student Management</h1>
          <p className="subtitle">
            Create, view, update and delete student records.
          </p>
        </div>

        <div className="total">
          <strong>{total}</strong>
          <span>Students shown</span>
        </div>
      </header>

      {error && (
        <div className="alert error" role="alert">
          {error}
        </div>
      )}

      {notice && (
        <div className="alert success" role="status">
          {notice}
        </div>
      )}

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">STUDENT DETAILS</p>
            <h2>
              {editingId ? "Update student" : "Add a student"}
            </h2>
          </div>

          {editingId && (
            <button
              className="button secondary"
              type="button"
              onClick={resetForm}
            >
              Cancel edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              minLength="2"
              maxLength="80"
              required
              placeholder="e.g. Ananya Rao"
            />
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              maxLength="120"
              required
              placeholder="student@example.com"
            />
          </label>

          <label>
            Course
            <input
              name="course"
              value={form.course}
              onChange={handleChange}
              maxLength="80"
              required
              placeholder="e.g. Information Technology"
            />
          </label>

          <label>
            Year of study
            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              required
            >
              {[1, 2, 3, 4, 5, 6].map((year) => (
                <option key={year} value={year}>
                  Year {year}
                </option>
              ))}
            </select>
          </label>

          <label>
            Phone number <span className="muted">(optional)</span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              maxLength="20"
              placeholder="e.g. 9876543210"
            />
          </label>

          <div className="form-actions">
            <button
              className="button primary"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Save changes"
                : "Add student"}
            </button>

            <button
              className="button secondary"
              type="button"
              onClick={resetForm}
            >
              Clear
            </button>
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading list-heading">
          <div>
            <p className="eyebrow">RECORDS</p>
            <h2>Student list</h2>
          </div>

          <input
            className="search"
            aria-label="Search students"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, email or course..."
          />
        </div>

        {loading ? (
          <p className="empty">
            Loading student records...
          </p>
        ) : students.length === 0 ? (
          <p className="empty">
            No students found. Add a student using the form above.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td data-label="Name">
                      <strong>{student.name}</strong>
                    </td>

                    <td data-label="Email">
                      {student.email}
                    </td>

                    <td data-label="Course">
                      {student.course}
                    </td>

                    <td data-label="Year">
                      Year {student.year}
                    </td>

                    <td data-label="Phone">
                      {student.phone || "—"}
                    </td>

                    <td data-label="Actions">
                      <div className="actions">
                        <button
                          className="button small secondary"
                          onClick={() => startEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="button small danger"
                          onClick={() => deleteStudent(student)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer>
        Student Management System · React · Express · MongoDB
      </footer>
    </main>
  );
}
