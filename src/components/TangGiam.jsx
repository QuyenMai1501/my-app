import React, { useState } from "react";

export default function TangGiam() {
  const [count, setCount] = useState(0);

  const giam = () => setCount(count - 1);
  const tang = () => setCount(count + 1);

  return (
    <div className="card p-3 mb-3 shadow text-center">
      <h3>Ví dụ State + Event</h3>
      <h1 className="display-4">{count}</h1>
      <button className="btn btn-primary mx-2" onClick={tang}>
        Tăng
      </button>
      <button className="btn btn-danger mx-2" onClick={giam}>
        Giảm
      </button>
    </div>
  );
}
