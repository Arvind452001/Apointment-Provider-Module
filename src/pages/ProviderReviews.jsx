// import { useEffect, useState } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import Sidebar from "../components/Sidebar";
// import PageTitle from "../components/PageTitle";
// import axios from "axios";

// export default function ProviderReviews() {
//   const [reviews, setReviews] = useState([]);
//   const [avgRating, setAvgRating] = useState(0);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchReviews();
//   }, []);

//   const fetchReviews = async () => {
//     try {
//       setLoading(true);

//       const res = await axios.get("/api/provider/reviews");

//       setReviews(res.data.data);
//       setAvgRating(res.data.averageRating);
//       setTotal(res.data.totalReviews);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Header />

//       <PageTitle
//         title="My Reviews"
//         breadcrumbs={[
//           { label: "Home", link: "/" },
//           { label: "Reviews", active: true },
//         ]}
//       />

//       <div className="user-dashboard pt-100 pb-60">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-3">
//               <Sidebar />
//             </div>

//             <div className="col-lg-9">
//               <div className="account-info radius-md">
//                 <div className="title mb-3">
//                   <h5>Reviews</h5>
//                 </div>

//                 {/* 🔥 Summary */}
//                 <div className="mb-4">
//                   <h4>⭐ {avgRating} / 5</h4>
//                   <p>{total} Reviews</p>
//                 </div>

//                 {/* 🔥 List */}
//                 {loading ? (
//                   <p>Loading...</p>
//                 ) : reviews.length === 0 ? (
//                   <p>No reviews yet</p>
//                 ) : (
//                   reviews.map((review) => (
//                     <div
//                       key={review._id}
//                       className="border p-3 mb-3 rounded"
//                     >
//                       <div className="d-flex justify-content-between">
//                         <strong>
//                           {review.userId?.username || "User"}
//                         </strong>

//                         <span>⭐ {review.rating}</span>
//                       </div>

//                       <p className="mb-1">{review.comment}</p>

//                       <small className="text-muted">
//                         {new Date(
//                           review.createdAt
//                         ).toLocaleDateString()}
//                       </small>
//                     </div>
//                   ))
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// }

import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";

export default function ProviderReviews() {
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);

  // 🔥 Dummy Data
  useEffect(() => {
    const dummyReviews = [
      {
        _id: "1",
        rating: 5,
        comment: "Excellent service, very professional!",
        createdAt: "2026-04-10",
        userId: { username: "Arvind" },
      },
      {
        _id: "2",
        rating: 4,
        comment: "Good experience, will come again.",
        createdAt: "2026-04-11",
        userId: { username: "Rahul" },
      },
      {
        _id: "3",
        rating: 3,
        comment: "Average service, can improve.",
        createdAt: "2026-04-12",
        userId: { username: "Neha" },
      },
      {
        _id: "4",
        rating: 5,
        comment: "Amazing work! Highly recommended.",
        createdAt: "2026-04-13",
        userId: { username: "Priya" },
      },
    ];

    setReviews(dummyReviews);

    // ⭐ Average rating calculate
    const avg =
      dummyReviews.reduce((acc, r) => acc + r.rating, 0) /
      dummyReviews.length;

    setAvgRating(avg.toFixed(1));
  }, []);

  return (
    <>
      <Header />

      <PageTitle
        title="My Reviews"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Reviews", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row">
            {/* Sidebar */}
            <div className="col-lg-3">
              <Sidebar />
            </div>

            {/* Main */}
            <div className="col-lg-9">
              <div className="account-info radius-md">
                <div className="title mb-3">
                  <h5>Reviews</h5>
                </div>

                {/* 🔥 Summary */}
                <div className="mb-4">
                  <h4>⭐ {avgRating} / 5</h4>
                  <p>{reviews.length} Reviews</p>
                </div>

                {/* 🔥 List */}
                {reviews.length === 0 ? (
                  <p>No reviews yet</p>
                ) : (
                  reviews.map((review) => (
                    <div
                      key={review._id}
                      className="border p-3 mb-3 rounded shadow-sm"
                    >
                      <div className="d-flex justify-content-between">
                        <strong>
                          {review.userId?.username || "User"}
                        </strong>

                        <span style={{ color: "#f59e0b" }}>
                          {"⭐".repeat(review.rating)}
                        </span>
                      </div>

                      <p className="mb-1">{review.comment}</p>

                      <small className="text-muted">
                        {new Date(
                          review.createdAt
                        ).toLocaleDateString()}
                      </small>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}