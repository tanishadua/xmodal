import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.length !== 10) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return
    }
    if (dob) {
      const today = new Date();
      const selectedDate = new Date(dob);
      if (selectedDate > today) {
        alert("invalid date of birth. date of birth cannot be in the future.");
        return;
      }
    }
    //e.target.submit();
    console.log({
      username,email,phone,dob
    })
    setUsername("")
    setEmail("")
    setPhone("")
    setDob("")
  };
  const openModal = () => {
    setShowForm(true);
  };
  const closeModal = () => {
    setShowForm(false)
  }
  return (
    <div className="modal">
      <h1>User Details Modal</h1>
      <button onClick={openModal}>Open Form</button>

      {showForm && ( <div className="modal-overlay" onClick={closeModal}>
        <div className="modal-content" onClick={(e)=>e.stopPropagation()}> 
          <h2>Fill Details</h2>
          <form onSubmit={handleSubmit}>
            <label>Username:</label> <br />
            <input
              id="username"
              type="text"
              value={username}
              required
              onChange={(e) => setUsername(e.target.value)} 
            />
            <br />
            <label>Email Address:</label> <br />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <br />
            <label>Phone Number:</label> <br />
            <input
              id="phone"
              type="tel"
              value={phone}
              required
              onChange={(e) => setPhone(e.target.value)}
            />
            <br />
            <label>Date of Birth:</label> <br />
            <input
              id="dob"
              type="date"
              value={dob}
              required
              onChange={(e) => setDob(e.target.value)}
            />
            <br />
            <button className="submit-button" type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
      )}
    </div>
  );
}

export default App;
