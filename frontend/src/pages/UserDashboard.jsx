// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";

// export default function UserDashboard() {
//   const { auth } = useContext(AuthContext);
//   const [stores, setStores] = useState([]);
//   const [selectedStore, setSelectedStore] = useState(null);
//   const [rating, setRating] = useState("");

//   useEffect(() => {
//     const fetchStores = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/user/stores", {
//           headers: { Authorization: `Bearer ${auth.token}` }
//         });
//         setStores(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchStores();
//   }, [auth]);

//   const submitRating = async () => {
//     try {
//       await axios.post(
//         `http://localhost:5000/api/user/stores/${selectedStore}/rate`,
//         { rating: parseInt(rating) },
//         { headers: { Authorization: `Bearer ${auth.token}` } }
//       );
//       alert("Rating submitted!");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to submit rating");
//     }
//   };

//   return (
//     <div>
//       <h2>User Dashboard</h2>
//       <h3>Stores</h3>
//       <ul>
//         {stores.map((s) => (
//           <li key={s.id}>
//             {s.name} - {s.address}
//             <button onClick={() => setSelectedStore(s.id)}>Rate</button>
//           </li>
//         ))}
//       </ul>

//       {selectedStore && (
//         <div>
//           <h3>Rate Store</h3>
//           <input
//             type="number"
//             min="1"
//             max="5"
//             value={rating}
//             onChange={(e) => setRating(e.target.value)}
//           />
//           <button onClick={submitRating}>Submit</button>
//         </div>
//       )}
//     </div>
//   );
// }


import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function UserDashboard() {
  const { auth } = useContext(AuthContext);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [ratingInput, setRatingInput] = useState({}); // storeId -> rating

  // Fetch stores from backend
  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/stores", {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setStores(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching stores:", error);
      setLoading(false);
    }
  };

  // Submit or update rating
  const submitRating = async (storeId) => {
    try {
      await axios.post(
        `http://localhost:5000/api/user/stores/${storeId}/rate`,
        { rating: ratingInput[storeId] },
        { headers: { Authorization: `Bearer ${auth.token}` } }
      );
      alert("Rating submitted successfully!");
      fetchStores(); // refresh ratings
    } catch (error) {
      console.error("Error submitting rating:", error);
      alert("Failed to submit rating");
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  if (loading) return <p>Loading...</p>;

  // Filter stores by search
  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>

      <input
        type="text"
        placeholder="Search stores..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "5px", marginBottom: "20px" }}
      />

      {filteredStores.length === 0 ? (
        <p>No stores found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Store Name</th>
              <th>Owner</th>
              <th>Current Rating</th>
              <th>Give Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStores.map((store) => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.Owner?.name}</td>
                <td>{store.averageRating || "No rating yet"}</td>
                <td>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={ratingInput[store.id] || ""}
                    onChange={(e) =>
                      setRatingInput({
                        ...ratingInput,
                        [store.id]: e.target.value,
                      })
                    }
                    style={{ width: "50px" }}
                  />
                </td>
                <td>
                  <button onClick={() => submitRating(store.id)}>Submit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
