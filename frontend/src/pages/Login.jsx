// import { useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
//       console.log("Login response:", res.data);  // <-- Add this line
//       login({ id: res.data.userId, role: res.data.role }, res.data.token);

//       if (res.data.role === "ADMIN") navigate("/admin");
//       else if (res.data.role === "OWNER") navigate("/owner");
//       else navigate("/user");
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Login</h2>
//       <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
//       <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
//       <button type="submit">Login</button>
//       <p>Not a member? <a href="/signup">Signup now</a></p>
//     </form>
//   );
// }


import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import styles from "../styles/Auth.module.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      login({ id: res.data.userId, role: res.data.role }, res.data.token);

      if (res.data.role === "ADMIN") navigate("/admin");
      else if (res.data.role === "OWNER") navigate("/owner");
      else navigate("/user");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2 className={styles.authTitle}>Login Form</h2>
        <div className={styles.tabButtons}>
          <button className={`${styles.tabButton} ${styles.active}`}>Login</button>
          <Link to="/signup" className={styles.tabButton}>Signup</Link>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            className={styles.authInput}
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className={styles.authInput}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className={styles.authButton}>Login</button>
        </form>
        <p className={styles.bottomText}>
          Not a member? <Link to="/signup">Signup now</Link>
        </p>
      </div>
    </div>
  );
}
