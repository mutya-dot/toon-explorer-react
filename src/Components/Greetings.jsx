import React, { useState, useEffect } from "react";
import { toTitleCase } from "../Utils/FormatText";

const Greetings = ({ pageTitle = "Home", name = "Toon Explorer" }) => {
  const [fName, setFName] = useState("Conan Edogawa");
  const [lName, setLName] = useState("Kudo");
  const [contactNumber, setContactNumber] = useState("+63 917 123 4567");

  useEffect(() => {
    document.title = `${toTitleCase(pageTitle)} | Cartoon Characters`;
  }, [pageTitle]);

  return (
    <div>
      <h1>Welcome To {toTitleCase(pageTitle)} Page!</h1>
      <h3>Greetings From: {toTitleCase(name)}</h3>

      {pageTitle === "Home" && (
        <div>
          <label htmlFor="fname-input">Featured Character: </label>
          <input
            id="fname-input"
            type="text"
            value={fName}
            onChange={(event) => setFName(event.target.value)}
          />
          <h2>{toTitleCase(fName)}</h2>
        </div>
      )}

      {pageTitle === "About" && (
        <div>
          <label htmlFor="lname-input">Detective Alias: </label>
          <input
            id="lname-input"
            type="text"
            value={lName}
            onChange={(event) => setLName(event.target.value)}
          />
          <h2>{toTitleCase(lName)}</h2>
        </div>
      )}

      {pageTitle === "Contact" && (
        <div>
          <label htmlFor="contact-input">Contact Number: </label>
          <input
            id="contact-input"
            type="text"
            value={contactNumber}
            onChange={(event) => setContactNumber(event.target.value)}
          />
          <h2>{contactNumber}</h2>
        </div>
      )}
    </div>
  );
};

export default Greetings;