import React, { useState } from "react";

export default function Controlled() {
  const [name, setName] = useState("");
  return (
    <div className="card p-3 mb-3 shadow">
      <h3>Controlled Component</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="form-control mb-2"
        placeholder="Nhập tên sản phẩm"
      />
      <p>
        Tên sản phẩm: <strong>{name}</strong>
      </p>
    </div>
  );
}
