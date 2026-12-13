
const API_URL = "https://student-api-h30w.onrender.com/api/students";

// Get all students
export const getAllStudents = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  return await response.json();
};

// Create a new student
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
    throw new Error(result.message || "Failed to create student");
  }

  return result;
};
