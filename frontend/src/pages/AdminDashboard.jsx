// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";

// export default function AdminDashboard() {
//   const { auth } = useContext(AuthContext);
//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
//           headers: { Authorization: `Bearer ${auth.token}` }
//         });
//         setStats(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchStats();
//   }, [auth]);

//   if (!stats) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>Admin Dashboard</h2>
//       <p>Total Users: {stats.totalUsers}</p>
//       <p>Total Stores: {stats.totalStores}</p>
//     </div>
//   );
// }


// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";


// export default function AdminDashboard() {
//   const { auth } = useContext(AuthContext);
//   const [users, setUsers] = useState([]);
//   const [stores, setStores] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // Fetch all users
//         const usersRes = await axios.get("http://localhost:5000/api/admin/users", {
//           headers: { Authorization: `Bearer ${auth.token}` },
//         });
//         setUsers(usersRes.data);

//         // Fetch all stores
//         const storesRes = await axios.get("http://localhost:5000/api/admin/stores", {
//           headers: { Authorization: `Bearer ${auth.token}` },
//         });
//         setStores(storesRes.data);

//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching admin data:", error);
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [auth.token]);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Admin Dashboard</h1>

//       <h2>All Users</h2>
//       <table border="1" cellPadding="10" style={{ marginBottom: "20px" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(u => (
//             <tr key={u.id}>
//               <td>{u.id}</td>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>{u.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <h2>All Stores</h2>
//       <table border="1" cellPadding="10">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Store Name</th>
//             <th>Owner</th>
//           </tr>
//         </thead>
//         <tbody>
//           {stores.map(s => (
//             <tr key={s.id}>
//               <td>{s.id}</td>
//               <td>{s.name}</td>
//               <td>{s.Owner?.name}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import styles from "../styles/Dashboard.module.css"

// export default function AdminDashboard() {
//   const { auth } = useContext(AuthContext);
//   const [stats, setStats] = useState({});
//   const [users, setUsers] = useState([]);
//   const [stores, setStores] = useState([]);
//   const [searchUser, setSearchUser] = useState("");
//   const [searchStore, setSearchStore] = useState("");
//   const [newUser, setNewUser] = useState({ name: "", email: "", address: "", password: "", role: "USER" });
//   const [newStore, setNewStore] = useState({ name: "", email: "", address: "", ownerId: "" });

//   useEffect(() => {
//     fetchStats();
//     fetchUsers();
//     fetchStores();
//   }, []);

//   const fetchStats = async () => {
//     const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
//       headers: { Authorization: `Bearer ${auth.token}` }
//     });
//     setStats(res.data);
//   };

//   const fetchUsers = async () => {
//     const res = await axios.get(`http://localhost:5000/api/admin/users?name=${searchUser}`, {
//       headers: { Authorization: `Bearer ${auth.token}` }
//     });
//     setUsers(res.data);
//   };

//   const fetchStores = async () => {
//     const res = await axios.get(`http://localhost:5000/api/admin/stores?name=${searchStore}`, {
//       headers: { Authorization: `Bearer ${auth.token}` }
//     });
//     setStores(res.data);
//   };

//   const handleAddUser = async () => {
//     await axios.post("http://localhost:5000/api/admin/users", newUser, {
//       headers: { Authorization: `Bearer ${auth.token}` }
//     });
//     fetchUsers();
//   };

//   const handleAddStore = async () => {
//     await axios.post("http://localhost:5000/api/admin/stores", newStore, {
//       headers: { Authorization: `Bearer ${auth.token}` }
//     });
//     fetchStores();
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Admin Dashboard</h1>

//       {/* Stats */}
//       <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
//         <div>Total Users: {stats.totalUsers}</div>
//         <div>Total Stores: {stats.totalStores}</div>
//         <div>Total Ratings: {stats.totalRatings}</div>
//       </div>

//       {/* Add User */}
//       <h2>Add User</h2>
//       <input placeholder="Name" onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
//       <input placeholder="Email" onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
//       <input placeholder="Address" onChange={(e) => setNewUser({ ...newUser, address: e.target.value })} />
//       <input type="password" placeholder="Password" onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
//       <select onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
//         <option value="USER">USER</option>
//         <option value="ADMIN">ADMIN</option>
//       </select>
//       <button onClick={handleAddUser}>Add User</button>

//       {/* Search Users */}
//       <h2>All Users</h2>
//       <input placeholder="Search User" value={searchUser} onChange={(e) => setSearchUser(e.target.value)} />
//       <button onClick={fetchUsers}>Search</button>

//       <table border="1" cellPadding="10">
//         <thead>
//           <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th></tr>
//         </thead>
//         <tbody>
//           {users.map(u => (
//             <tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Add Store */}
//       <h2>Add Store</h2>
//       <input placeholder="Store Name" onChange={(e) => setNewStore({ ...newStore, name: e.target.value })} />
//       <input placeholder="Email" onChange={(e) => setNewStore({ ...newStore, email: e.target.value })} />
//       <input placeholder="Address" onChange={(e) => setNewStore({ ...newStore, address: e.target.value })} />
//       <input placeholder="Owner ID" onChange={(e) => setNewStore({ ...newStore, ownerId: e.target.value })} />
//       <button onClick={handleAddStore}>Add Store</button>

//       {/* Search Stores */}
//       <h2>All Stores</h2>
//       <input placeholder="Search Store" value={searchStore} onChange={(e) => setSearchStore(e.target.value)} />
//       <button onClick={fetchStores}>Search</button>

//       <table border="1" cellPadding="10">
//         <thead>
//           <tr><th>ID</th><th>Store Name</th><th>Owner</th></tr>
//         </thead>
//         <tbody>
//           {stores.map(s => (
//             <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.Owner?.name}</td></tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


// 2nd

import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import styles from "../styles/Dashboard.module.css";

export default function AdminDashboard() {
  const { auth } = useContext(AuthContext);
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [searchUser, setSearchUser] = useState("");
  const [searchStore, setSearchStore] = useState("");
  const [newUser, setNewUser] = useState({ name: "", email: "", address: "", password: "", role: "USER" });
  const [newStore, setNewStore] = useState({ name: "", email: "", address: "", ownerId: "" });

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchStats = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    setStats(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get(`http://localhost:5000/api/admin/users?name=${searchUser}`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    setUsers(res.data);
  };

  const fetchStores = async () => {
    const res = await axios.get(`http://localhost:5000/api/admin/stores?name=${searchStore}`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    setStores(res.data);
  };

  const handleAddUser = async () => {
    await axios.post("http://localhost:5000/api/admin/users", newUser, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    fetchUsers();
  };

  const handleAddStore = async () => {
    await axios.post("http://localhost:5000/api/admin/stores", newStore, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    fetchStores();
  };

  return (
    <div className={styles.page}>
      <h1>Admin Dashboard</h1>

      {/* Stats */}
      <div className={styles.a}>
      <table className={styles.statsTable}>
  <thead>
    <tr>
      <th>Total Users</th>
      <th>Total Stores</th>
      <th>Total Ratings</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>{stats.totalUsers}</td>
      <td>{stats.totalStores}</td>
      <td>{stats.totalRatings}</td>
    </tr>
  </tbody>
</table>
</div>

      {/* Add User */}
      <h2>Add User</h2>

      <div className={styles.formGrid}>
  <input
    className={styles.input}
    placeholder="Name"
    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
  />
  <input
    className={styles.input}
    placeholder="Email"
    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
  />
</div>

<div className={styles.formGrid}>
  <input
    className={styles.input}
    placeholder="Address"
    onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
  />
  <input
    className={styles.input}
    type="password"
    placeholder="Password"
    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
  />
</div>

<select
  className={styles.select}
  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
>
  <option value="USER">USER</option>
  <option value="ADMIN">ADMIN</option>
  <option value="OWNER">OWNER</option>
</select><br></br>
<div className={styles.btnContainer}>
<button className={styles.btnPrimary} onClick={handleAddUser}>
  Add User
</button>
</div>


      {/* Search Users */}
      <h2>All Users</h2>
      <div className={styles.searchContainer}>
      <input className={styles.input} placeholder="Search User" value={searchUser} onChange={(e) => setSearchUser(e.target.value)} />
      <button className={styles.btnSecondary} onClick={fetchUsers}>Search</button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>
          ))}
        </tbody>
      </table>

      {/* Add Store */}
      <h2>Add Store</h2>

      <div className={styles.formGrid}>
  <input
    className={styles.input}
    placeholder="Store Name"
    onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
  />
  <input
    className={styles.input}
    placeholder="Email"
    onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
  />
</div>

<div className={styles.formGrid}>
  <input
    className={styles.input}
    placeholder="Address"
    onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
  />
  <input
    className={styles.input}
    placeholder="Owner ID"
    onChange={(e) => setNewStore({ ...newStore, ownerId: e.target.value })}
  />
</div>
<div className={styles.btnContainer}>
<button className={styles.btnPrimary} onClick={handleAddStore}>
  Add Store
</button>
</div>


      {/* Search Stores */}
      <h2>All Stores</h2>
      <div className={styles.searchContainer}>
      <input className={styles.input} placeholder="Search Store" value={searchStore} onChange={(e) => setSearchStore(e.target.value)} />
      <button className={styles.btnSecondary} onClick={fetchStores}>Search</button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr><th>ID</th><th>Store Name</th><th>Owner</th></tr>
        </thead>
        <tbody>
          {stores.map(s => (
            <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.owner?.name}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
