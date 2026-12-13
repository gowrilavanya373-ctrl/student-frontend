
const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://student-api-h30w.onrender.com/api/students";

// GET all students
export const getAllStudents = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const result = await response.json();
  return result.data || [];
};

// CREATE student
export const createStudent = async (studentData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to register student");
  }

  return result.data;
};

// UPDATE student
export const updateStudent = async (id, studentData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update student");
  }

  return result.data;
};

// DELETE student
export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete student");
  }

  return result;
};
