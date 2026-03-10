import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

const App = () => {
  const createEmptyUser = () => ({
    id: uuidv4(),
    name: "",
    age: "",
    email: "",
    phone: "",
  });

  const [users, setUsers] = useState([]);
  const [userInfo, setUserInfo] = useState(createEmptyUser);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { value, name } = e.target;
    setUserInfo((currInfo) => ({ ...currInfo, [name]: value }));
  };

  const resetForm = () => {
    setUserInfo(createEmptyUser());
    setIsEditing(false);
  };

  const addData = () => {
    const trimmedUser = {
      ...userInfo,
      name: userInfo.name.trim(),
      email: userInfo.email.trim(),
      phone: userInfo.phone.trim(),
    };

    if (
      !trimmedUser.name ||
      !trimmedUser.age ||
      !trimmedUser.email ||
      !trimmedUser.phone
    ) {
      return;
    }

    if (isEditing) {
      setUsers((currUsers) =>
        currUsers.map((user) => (user.id === trimmedUser.id ? trimmedUser : user))
      );
    } else {
      setUsers((currUsers) => [...currUsers, trimmedUser]);
    }

    resetForm();
  };

  const editData = (id) => {
    const selectedUser = users.find((user) => user.id === id);
    if (!selectedUser) return;

    setUserInfo(selectedUser);
    setIsEditing(true);
  };

  const deleteData = (id) => {
    setUsers((currUsers) => currUsers.filter((user) => user.id !== id));

    if (userInfo.id === id) {
      resetForm();
    }
  };

  return (
    <div className="app-shell">
      <div className="container">
        <section className="form-panel">
          <p className="eyebrow">User Manager</p>
          <h1>{isEditing ? "Edit user" : "Add a new user"}</h1>
          <p className="subtext">
            Capture and manage user records with a cleaner CRUD workflow.
          </p>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Enter full name"
              value={userInfo.name}
              name="name"
              onChange={handleChange}
            />
            <input
              type="number"
              min="1"
              placeholder="Enter age"
              value={userInfo.age}
              name="age"
              onChange={handleChange}
            />
            <input
              type="email"
              placeholder="Enter email"
              value={userInfo.email}
              name="email"
              onChange={handleChange}
            />
            <input
              type="tel"
              placeholder="Enter phone number"
              value={userInfo.phone}
              name="phone"
              onChange={handleChange}
            />
          </div>

          <div className="button-row">
            <button className="primary-btn" onClick={addData}>
              {isEditing ? "Update User" : "Add User"}
            </button>
            {isEditing && (
              <button className="secondary-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </section>

        <section className="table-panel">
          <div className="table-header">
            <div>
              <p className="eyebrow">Records</p>
              <h2>Saved users</h2>
            </div>
            <span className="count-badge">{users.length} total</span>
          </div>

          <div className="dataTable">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((user) => {
                    return (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.age}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td className="action-cell">
                          <button
                            className="table-btn edit-btn"
                            onClick={() => editData(user.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="table-btn delete-btn"
                            onClick={() => deleteData(user.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No users added yet. Fill the form to create your first row.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
