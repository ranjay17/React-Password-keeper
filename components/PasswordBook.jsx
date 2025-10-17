import React, { useContext } from "react";
import AppContext from "../context/AppContext";
import axios from "axios";
import "./PasswordBook.css";

const PasswordBook = ({ filteredList }) => {
  const { passwordList, setPasswordList, setShowForm, setEditingPassword } =
    useContext(AppContext);

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://crudcrud.com/api/b4dce43c2380482286be5ed761b829f1/password/${id}`
      );
      setPasswordList(passwordList.filter((pass) => pass._id !== id));
    } catch (error) {
      console.log("Error deleting password:", error);
    }
  };

  const handleEdit = (pass) => {
    setEditingPassword(pass);
    setShowForm(true);
  };

  return (
    <div className="password-book">
      <h1 className="password-heading">All Passwords</h1>

      {filteredList.length === 0 ? (
        <p className="no-password-text">No Passwords Found</p>
      ) : (
        <ul className="password-list">
          {filteredList.map((pass) => (
            <li key={pass._id} className="password-item">
              <div className="password-details">
                <span className="password-title">{pass.title}</span>
                <span className="password-value">{pass.password}</span>
              </div>
              <div className="password-buttons">
                <button className="edit-btn" onClick={() => handleEdit(pass)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(pass._id)}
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

export default PasswordBook;
