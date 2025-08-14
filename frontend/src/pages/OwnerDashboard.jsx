// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";

// export default function OwnerDashboard() {
//   const { auth } = useContext(AuthContext);
//   const [ratings, setRatings] = useState([]);
//   const [average, setAverage] = useState(null);

//   useEffect(() => {
//     const fetchRatings = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/owner/ratings", {
//           headers: { Authorization: `Bearer ${auth.token}` }
//         });
//         setRatings(res.data.ratings);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     const fetchAverage = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/owner/average-rating", {
//           headers: { Authorization: `Bearer ${auth.token}` }
//         });
//         setAverage(res.data.averageRating);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchRatings();
//     fetchAverage();
//   }, [auth]);

//   return (
//     <div>
//       <h2>Owner Dashboard</h2>
//       <p>Average Rating: {average || "N/A"}</p>
//       <h3>Ratings</h3>
//       <ul>
//         {ratings.map((r, i) => (
//           <li key={i}>
//             {r.User.name} ({r.User.email}): {r.rating} ⭐
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";


export default function OwnerDashboard() {
  const { auth } = useContext(AuthContext);
  const [ratings, setRatings] = useState([]);
  const [average, setAverage] = useState(null);
  const [storeName, setStoreName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOwnerData = async () => {
      try {
        // Get ratings for store
        const ratingsRes = await axios.get(
          "http://localhost:5000/api/owner/ratings",
          {
            headers: { Authorization: `Bearer ${auth.token}` },
          }
        );

        setStoreName(ratingsRes.data.store);
        setRatings(ratingsRes.data.ratings);

        // Get average rating
        const avgRes = await axios.get(
          "http://localhost:5000/api/owner/average-rating",
          {
            headers: { Authorization: `Bearer ${auth.token}` },
          }
        );

        setAverage(avgRes.data.averageRating);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching owner dashboard data:", error);
        setLoading(false);
      }
    };

    fetchOwnerData();
  }, [auth.token]);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Owner Dashboard</h1>
      <h2>Store: {storeName}</h2>
      <h3>Average Rating: {average || "No ratings yet"}</h3>

      <h2>Ratings</h2>
      {ratings.length === 0 ? (
        <p>No ratings yet</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Rating</th>
              <th>User Name</th>
              <th>User Email</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map((r, index) => (
              <tr key={index}>
                <td>{r.rating}</td>
                <td>{r.User.name}</td>
                <td>{r.User.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
