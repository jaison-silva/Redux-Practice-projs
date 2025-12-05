import react, { useState } from "react";
import reactDOM from "react-dom/client";
import { store } from "./store";
import { Provider } from "react-redux";
import { useDispatch, useSelector } from "react-redux";
import { addToDo, removeToDo } from "./reducers";

function AddToDo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addToDoHandler = (e) => {
    e.preventDefault();
    dispatch(addToDo(input));
    setInput("");
  };
  return (
    <div>
      <form onSubmit={addToDoHandler} style={formStyles}>
        <label htmlFor="inputField" style={labelStyles}>
          Enter Text:
        </label>
        <input
          type="text"
          id="inputField"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={inputStyles}
          placeholder="Type something..."
        />
        <button type="submit" style={buttonStyles}>
          Submit
        </button>
      </form>
    </div>
  );
}

const App = () => {
  return (
    <div>
        {console.log(store)}
      <AddToDo />
    </div>
  );
};

const root = reactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);





// Inline styles for demonstration
const formStyles = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    maxWidth: "300px",
    margin: "50px auto",
    backgroundColor: "#f9f9f9",
  };
  
  const labelStyles = {
    marginBottom: "10px",
    fontWeight: "bold",
  };
  
  const inputStyles = {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };
  
  const buttonStyles = {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };
  