import { useState, useRef } from "react";
import "./SubmitData.css";

export default function SubmitData() {
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState(null);

  const usernameRef = useRef();
  const firstnameRef = useRef();
  const lastnameRef = useRef();
  const genderRef = useRef();
  const hobbyRef = useRef([]);
  const roleRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const hobbies = hobbyRef.current
      .filter(el => el && el.checked)
      .map(el => el.value);

    setData({
      username: usernameRef.current.value,
      firstname: firstnameRef.current.value,
      lastname: lastnameRef.current.value,
      gender: genderRef.current.value,
      hobbies,
      role: roleRef.current.value
    });

    setSubmitted(true);
  };

  return (
    <div className="container">
      {
        !submitted ? (
          <form onSubmit={handleSubmit} className="form">
            <label>Username</label>
            <input type="text" ref={usernameRef} defaultValue="athiphat" />

            <label>Firstname</label>
            <input type="text" ref={firstnameRef} defaultValue="ATHIPHAT" />

            <label>Lastname</label>
            <input type="text" ref={lastnameRef} defaultValue="HIRUNADISUAN" />

            <label>Gender</label>
            <div className="inline">
              <label>
                <input type="radio" name="gender" value="Male" ref={genderRef} defaultChecked /> Male
              </label>
              <label>
                <input type="radio" name="gender" value="Female" /> Female
              </label>
              <label>
                <input type="radio" name="gender" value="Others" /> Others
              </label>
            </div>

            <label>Hobbies</label>
            <div className="column">
              {["Music", "Movies", "Plastic Models"].map((item, index) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    value={item}
                    ref={el => hobbyRef.current[index] = el}
                    defaultChecked={item !== "Plastic Models"}
                  />
                  {item}
                </label>
              ))}
            </div>

            <label>Role</label>
            <select ref={roleRef} defaultValue="General Staff">
              <option>General Staff</option>
              <option>Developer</option>
              <option>System Analyst</option>
            </select>

            <button type="submit">Submit</button>
          </form>
        ) : (
          <div className="result">
            <h2>Submitted Data</h2>
            <p>Username: {data.username}</p>
            <p>Firstname: {data.firstname}</p>
            <p>Lastname: {data.lastname}</p>
            <p>Gender: {data.gender}</p>
            <p>Hobbies: {data.hobbies.join(", ")}</p>
            <p>Role: {data.role}</p>

            <button onClick={() => setSubmitted(false)}>Back</button>
          </div>
        )
      }
    </div>
  );
}
