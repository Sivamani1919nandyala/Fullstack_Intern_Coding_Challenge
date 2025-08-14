// import { useState } from "react";
// import axios from "axios";

// export default function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", address: "", password: "", role: "USER" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/api/auth/signup", form);
//       alert("Signup successful! Please login.");
//     } catch (err) {
//       alert(err.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Signup</h2>
//       <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" />
//       <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
//       <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
//       <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" />
//       <select name="role" value={form.role} onChange={handleChange}>
//         <option value="USER">User</option>
//         <option value="OWNER">Owner</option>
//       </select>
//       <button type="submit">Signup</button>
//       <p>Already Member please sign in? <a href="/">Login now</a></p>
//     </form>
//   );
// }


import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import styles from "../styles/Auth.module.css";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "USER",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      alert("Signup successful! Please login.");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2 className={styles.authTitle}>Signup Form</h2>
        <div className={styles.tabButtons}>
          <Link to="/" className={styles.tabButton}>
            Login
          </Link>
          <button className={`${styles.tabButton} ${styles.active}`}>
            Signup
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={styles.authInput}
            placeholder="Full Name"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={styles.authInput}
            placeholder="Email Address"
            required
          />
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            className={styles.authInput}
            placeholder="Address"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className={styles.authInput}
            placeholder="Password"
            required
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className={styles.authInput}
          >
            <option value="USER">User</option>
            <option value="OWNER">Owner</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button type="submit" className={styles.authButton}>
            Signup
          </button>
        </form>
        <p className={styles.bottomText}>
          Already a member? <Link to="/">Login now</Link>
        </p>
      </div>
    </div>
  );
}
