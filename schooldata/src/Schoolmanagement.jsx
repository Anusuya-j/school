import React, { useState } from 'react';

const Schoolmanagement = () => {
  const initialSchool = { id: null, name: '', location: '', contact: '' };
  const [schools, setSchools] = useState([]);
  const [currentSchool, setCurrentSchool] = useState(initialSchool);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
    
    const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentSchool({ ...currentSchool, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentSchool.name || !currentSchool.location || !currentSchool.contact) {
      setError("All fields are required.");
      return;
    }
    setError(null);
    setLoading(true);

    if (currentSchool.id) {
      updateSchool();
    } else {
      createSchool();
    }
  };

  const createSchool = () => {
    const newSchool = {
      ...currentSchool,
      id: Date.now(),
    };
    setSchools([...schools, newSchool]);
    setCurrentSchool(initialSchool);
    setLoading(false);
  };

  const updateSchool = () => {
    setSchools(
      schools.map((s) => (s.id === currentSchool.id ? currentSchool : s))
    );
    setCurrentSchool(initialSchool);
    setLoading(false);
  };

  const deleteSchool = (id) => {
    setSchools(schools.filter((s) => s.id !== id));
    setCurrentSchool(initialSchool);
  };

  const handleEdit = (school) => {
    setCurrentSchool(school);
  };

  return (
    <div className="container mt-4">
      <h2>🏫 School Management System</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>School Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={currentSchool.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Location</label>
          <input
            type="text"
            name="location"
            className="form-control"
            value={currentSchool.location}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Contact Number</label>
          <input
            type="text"
            name="contact"
            className="form-control"
            value={currentSchool.contact}
            onChange={handleChange}
          />
        </div>

        {error && <p className="text-danger">{error}</p>}

        <button type="submit" className="btn btn-primary me-2" disabled={loading}>
          {currentSchool.id ? 'Update School' : 'Add School'}
        </button>

        {currentSchool.id && (
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleteSchool(currentSchool.id)}
          >
            Delete School
          </button>
        )}
      </form>

      <h3 className="mt-4">📋 School List</h3>
      {schools.length === 0 ? (
        <p>No schools added yet.</p>
      ) : (
        <ul className="list-group">
          {schools.map((school) => (
            <li key={school.id} className="list-group-item">
              <strong>{school.name}</strong> - {school.location} - {school.contact}
              <div className="mt-2">
                <button
                  className="btn btn-warning me-2"
                  onClick={() => handleEdit(school)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteSchool(school.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Schoolmanagement;
