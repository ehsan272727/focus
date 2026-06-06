"use client";

import CircularProgress from "@mui/material/CircularProgress";

export default function Loading() {
  return (
    <div className="mt-5 flex justify-center">
      <CircularProgress aria-label="Loading..." />
    </div>
  );
}
