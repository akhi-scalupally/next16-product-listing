"use client";
import React from "react";

interface Props {
  handleNext: () => void;
  handlePrev: () => void;
  total: number;
  minCount: number;
  maxCount: number;
}

const Pagination = ({
  handlePrev,
  handleNext,
  minCount,
  total,
  maxCount,
}: Props) => {
  return (
    <div className="flex items-center justify-center gap-4">
      <button
        onClick={handlePrev}
        disabled={minCount <= 0}
        className={` ${
          minCount <= 0 ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        } py-2 px-4 rounded-xs bg-blue-600 text-white`}
      >
        Prev
      </button>
      <button
        onClick={handleNext}
        disabled={maxCount >= total}
        className={` ${
          maxCount >= total ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        } py-2 px-4 rounded-xs bg-blue-600 text-white`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
