// import { useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";


// export default function Navbar() {
//   const { auth, logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/"); // redirect to login
//   };

//   return (
//     <nav style={styles.nav}>
//       <div>
//         <Link to="/" style={styles.link}>Home</Link>
//         {auth.user?.role === "ADMIN" && <Link to="/admin" style={styles.link}>Admin Dashboard</Link>}
//         {auth.user?.role === "OWNER" && <Link to="/owner" style={styles.link}>Owner Dashboard</Link>}
//         {auth.user?.role === "USER" && <Link to="/user" style={styles.link}>User Dashboard</Link>}
//       </div>

//       <div>
//         {auth.token ? (
//           <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
//         ) : (
//           <>
//             <Link to="/" style={styles.link}>Login</Link>
//             <Link to="/signup" style={styles.link}>Signup</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// const styles = {
//   nav: {
//     padding: "10px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     background: "#333",
//     color: "white"
//   },
//   link: {
//     color: "white",
//     marginRight: "10px",
//     textDecoration: "none"
//   },
//   logoutBtn: {
//     background: "red",
//     color: "white",
//     padding: "5px 10px",
//     border: "none",
//     cursor: "pointer"
//   }
// };


// import { Link, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import styles from "../styles/Navbar.module.css";

// export default function Navbar() {
//   const { auth, logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className={styles.navbar}>
//       <Link to="/" className={styles.logo}>
//         Store Rating App
//       </Link>

//       <div className={styles.navLinks}>
//         {auth?.role === "ADMIN" && (
//           <Link to="/admin" className={styles.navLink}>
//             Admin Dashboard
//           </Link>
//         )}
//         {auth?.role === "OWNER" && (
//           <Link to="/owner" className={styles.navLink}>
//             Owner Dashboard
//           </Link>
//         )}
//         {auth?.role === "USER" && (
//           <Link to="/user" className={styles.navLink}>
//             User Dashboard
//           </Link>
//         )}

//         {auth?.token ? (
//           <button onClick={handleLogout} className={styles.logoutBtn}>
//             Logout
//           </button>
//         ) : (
//           <>
//             {/* <Link to="/login" className={styles.navLink}>
//               Login
//             </Link>
//             <Link to="/signup" className={styles.navLink}>
//               Signup
//             </Link> */}
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import styles from "../styles/Navbar.module.css";
import { FiLogOut } from "react-icons/fi"; // Using react-icons for logout icon

export default function Navbar() {
  const { auth, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        <img
          src="https://img.freepik.com/premium-vector/store-shopping-online-related-icons_24911-9747.jpg" // <-- URL of your logo
          alt="Store Rating App"
          className={styles.logoImg}
        />
      </Link>

      <div className={styles.navLinks}>
        {auth?.role === "ADMIN" && (
          <Link to="/admin" className={styles.navLink}>
            Admin Dashboard
          </Link>
        )}
        {auth?.role === "OWNER" && (
          <Link to="/owner" className={styles.navLink}>
            Owner Dashboard
          </Link>
        )}
        {auth?.role === "USER" && (
          <Link to="/user" className={styles.navLink}>
            User Dashboard
          </Link>
        )}

        {auth?.token ? (
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <FiLogOut style={{ marginRight: "5px" }} />
            Logout
          </button>
        ) : null}
      </div>
    </nav>
  );
}
