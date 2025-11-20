"use client";
// /app/slow/loading.jsx

// this fails to work!

import PacmanLoader from "react-spinners/PacmanLoader";

export default function Loading() {
  return (
    <div className="flex h-screen w-full justify-center pt-20">
      <PacmanLoader loading={true} color="#ffffff" />
    </div>
  );
}

/*   commented to add different loading page
export default function Loading() {
  return (
    <div>
      <p className="text-green-400">Loading your slow page...</p>
    </div>
  );
}  */
