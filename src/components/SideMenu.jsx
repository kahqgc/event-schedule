import { useState } from "react";
import ConfirmButton from "../buttons/ConfirmButton";
import DeleteButton from "../buttons/DeleteButton";
import "./SideMenu.css";
import EditButton from "../buttons/EditButton";


export default function SideMenu({ signedUpSessions, setSignedUpSessions, handleEditSessionIndex, onClose }) {
  const [minimized, setMinimized] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/signups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signedUpSessions),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const serverData = await response.json();
      console.log("All sessions save:", serverData);
      alert("You're On The List! See You There!");
    } catch (error) {
      console.log("Error saving events:", error);
      alert("Error saving events");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className={`side-menu ${minimized ? "minimized" : ""}`}>
      {/*buttons at top*/}
      <div className="side-menu-header">
        <button onClick={() => setMinimized(true)}>-</button>
        <button onClick={() => setMinimized(false)}>+</button>
        <button className="close" onClick={onClose}>
          X
        </button>
      </div>

      {!minimized && (
        <>
          <div className="side-menu-content">
            <h2>Added Events</h2>
              <ul>
                {signedUpSessions.map((sess, index) => (
                  <li key={index}>
                    <strong>{sess.title}</strong> - {sess.time} <br />
                    {sess.name && (
                      <>
                        Name: {sess.name}
                        <br />
                        Email: {sess.email}
                        <br />
                        Phone: {sess.phone}
                        <br />
                        Tickets: {sess.tickets}
                      </>
                    )}
                    <br />
                    <DeleteButton 
                    onClick={() => {
                        const updated = [...signedUpSessions]; //make copy of array
                        updated.splice(index, 1);
                        setSignedUpSessions(updated);
                    }}/> 
                    <EditButton onClick={()=> handleEditSessionIndex(index)}/>
                  </li>
                ))}
              </ul>
          </div>
          <div className="side-menu-footer">
          <ConfirmButton
            onClick={handleConfirm}
            loading={loading}
          />
          </div>
        </>
      )}
    </div>
  );
}
