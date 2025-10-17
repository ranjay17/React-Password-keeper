import React, { useContext, useState, useEffect } from "react";
import AppContext from "../context/AppContext";
import axios from "axios";
import "./PasswordForm.css";

const PasswordForm = () => {
  const [title, setTitle] = useState("");
  const [password, setPassword] = useState("");

  const { setPasswordList, setShowForm, editingPassword } =
    useContext(AppContext);

  useEffect(() => {
    if (editingPassword) {
      setTitle(editingPassword.title);
      setPassword(editingPassword.password);
    } else {
      setTitle("");
      setPassword("");
    }
  }, [editingPassword]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingPassword) {
        await axios.put(
          `https://crudcrud.com/api/b4dce43c2380482286be5ed761b829f1/password/${editingPassword._id}`,
          { title, password }
        );

        setPasswordList((prev) =>
          prev.map((p) =>
            p._id === editingPassword._id ? { ...p, title, password } : p
          )
        );
      } else {
        const res = await axios.post(
          "https://crudcrud.com/api/b4dce43c2380482286be5ed761b829f1/password",
          { title, password }
        );
        setPasswordList((prev) => [res.data, ...prev]);
      }

      setShowForm(false);
    } catch (error) {
      console.log("Error submitting password:", error);
    }
  };

  return (
    <div className="password-form">
      <form className="password-form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button type="submit" className="add-btn">
            {editingPassword ? "Update" : "Add"}
          </button>
          <button
            type="button"
            className="close-btn"
            onClick={() => setShowForm(false)}
          >
            X
          </button>
        </div>
      </form>
    </div>
  );
};

export default PasswordForm;
