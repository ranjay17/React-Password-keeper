import { useState } from "react";
import "./App.css";
import Body from "./components/Body";
import AppContext from "./context/AppContext";

const App = () => {
  const [showForm, setShowForm] = useState(false);
  const [passwordList, setPasswordList] = useState([]);
  const [editingPassword, setEditingPassword] = useState(null);
  return (
    <AppContext.Provider
      value={{
        showForm,
        setShowForm,
        passwordList,
        setPasswordList,
        editingPassword,
        setEditingPassword,
      }}
    >
      <Body />
    </AppContext.Provider>
  );
};

export default App;
