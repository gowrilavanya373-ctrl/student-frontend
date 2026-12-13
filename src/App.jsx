
import { useState, useEffect } from 'react'
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from './api/studentService'

import './App.css'

function App() {
  const [students, setStudents] = useState([])

  const [form, setForm] = useState({
    name: '',
    rollNumber: '',
    email: '',
    subject: '',
    marks: ''
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)

  // Fetch all students
  const loadStudents = async () => {
    try {
      setLoading(true)

      const result = await getAllStudents()

      // studentService already returns an array
      setStudents(Array.isArray(result) ? result : [])

    } catch (error) {
      console.error('Fetch error:', error)
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Reset form
  const resetForm = () => {
    setForm({
      name: '',
      rollNumber: '',
      email: '',
      subject: '',
      marks: ''
    })

    setEditingId(null)
  }

  // Register student
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSubmitting(true)
      setMessage('')

      const studentData = {
        name: form.name.trim(),
        rollNumber: form.rollNumber.trim(),
        email: form.email.trim(),
        marks: [
          {
            subject: form.subject.trim(),
            score: Number(form.marks)
          }
        ]
      }

      await createStudent(studentData)

      setMessage('Student registered successfully!')

      resetForm()
      await loadStudents()

    } catch (error) {
      console.error('Registration error:', error)
      setMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Select student for editing
  const handleEdit = (student) => {
    setEditingId(student._id)

    setForm({
      name: student.name || '',
      rollNumber: student.rollNumber || '',
      email: student.email || '',
      subject: '',
      marks: ''
    })

    setMessage('Editing student details.')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Update student
  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      setSubmitting(true)
      setMessage('')

      const studentData = {
        name: form.name.trim(),
        rollNumber: form.rollNumber.trim(),
        email: form.email.trim()
      }

      await updateStudent(editingId, studentData)

      setMessage('Student updated successfully!')

      resetForm()
      await loadStudents()

    } catch (error) {
      console.error('Update error:', error)
      setMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) return

    try {
      setMessage('')

      await deleteStudent(id)

      setMessage('Student deleted successfully!')

      if (editingId === id) {
        resetForm()
      }

      await loadStudents()

    } catch (error) {
      console.error('Delete error:', error)
      setMessage(error.message)
    }
  }

  // Search students
  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase().trim()

    return (
      (student.name || '').toLowerCase().includes(search) ||
      String(student.rollNumber || '').toLowerCase().includes(search) ||
      (student.email || '').toLowerCase().includes(search)
    )
  })

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <p>Register and manage student records</p>

      {/* Registration / Editing Form */}

      <form onSubmit={editingId ? handleUpdate : handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rollNumber"
          placeholder="Roll Number"
          value={form.rollNumber}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        {!editingId && (
          <>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="marks"
              placeholder="Marks"
              min="0"
              max="100"
              value={form.marks}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button type="submit" disabled={submitting}>
          {submitting
            ? 'Please wait...'
            : editingId
              ? 'Save Changes'
              : 'Register Student'}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              resetForm()
              setMessage('')
            }}
          >
            Cancel
          </button>
        )}

      </form>

      {/* Success / Error Messages */}

      {message && (
        <p className="message">{message}</p>
      )}

      {/* Registered Students */}

      <h2>Registered Students</h2>

      {/* Search Bar */}

      <input
        type="text"
        className="search-input"
        placeholder="Search by name, roll number or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Students Table */}

      {loading ? (

        <p>Loading students...</p>

      ) : (

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredStudents.length > 0 ? (

              filteredStudents.map((student) => {

                const marks = Array.isArray(student.marks)
                  ? student.marks
                  : []

                return (
                  <tr key={student._id}>

                    <td>{student.name}</td>

                    <td>{student.rollNumber}</td>

                    <td>{student.email}</td>

                    <td>
                      {marks.map(m => m.subject).join(', ')}
                    </td>

                    <td>
                      {marks.map(m => m.score).join(', ')}
                    </td>

                    <td>
                      <button
                        type="button"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(student._id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                )
              })

            ) : (

              <tr>
                <td colSpan="6">
                  No students found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      )}

      {/* Total Students */}

      <p>Total Students: {students.length}</p>

    </div>
  )
}

export default App
