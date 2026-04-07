import React, { useRef } from "react";

export default function Uncontrolled() {
  const inputRef = useRef();
  const handleClick = () => {
    alert("Tên sản phẩm: " + inputRef.current.value);
  };
  return (
    <div className="card p-3 mb-3 shadow">
      <h3>Uncontrolled Component</h3>
      <input
        type="text"
        ref={inputRef}
        className="form-control mb-2"
        placeholder="Nhập tên sản phẩm"
      />
      <button className="btn btn-success" onClick={handleClick}>
        Lấy dữ liệu
      </button>
    </div>
  );
}
