import { useContext, useEffect, useState } from "react";
import "./Body.css";
import AppContext from "../context/AppContext";
import Modal from "./Modal";
import PasswordBook from "./PasswordBook";
import axios from "axios";

const Body = () => {
  const { showForm, setShowForm, passwordList, setPasswordList } =
    useContext(AppContext);
  const [searchPass, setSearchPass] = useState("");

  useEffect(() => {
    const fetchPasswordList = async () => {
      try {
        const res = await axios.get(
          "https://crudcrud.com/api/b4dce43c2380482286be5ed761b829f1/password"
        );
        setPasswordList(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPasswordList();
  }, []);

  const handleAddPassword = () => setShowForm(true);
  const handleSearch = (event) =>
    setSearchPass(event.target.value.toLowerCase());

  const filteredPasswords = passwordList.filter((item) =>
    item.title.toLowerCase().includes(searchPass)
  );

  return (
    <div className="main-container">
      <div className="body-container">
        <h1>Password Keeper</h1>
        <p>Total Password: {passwordList.length}</p>
      </div>

      <div className="btn-div">
        <button className="add-btn" onClick={handleAddPassword}>
          Add New Password
        </button>
      </div>

      <div className="search">
        <label>Search: </label>
        <input
          className="search-input"
          value={searchPass}
          onChange={handleSearch}
        />
      </div>

      {showForm && <Modal />}

      <PasswordBook filteredList={filteredPasswords} />
    </div>
  );
};

export default Body;
