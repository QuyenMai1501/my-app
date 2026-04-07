import React from "react";

export default function Props() {
  return (
    <div>
      <Product
        name="Laptop Dell"
        price={15000000}
        inStock={true}
        categories={["Laptop", "Văn phòng"]}
        info={{ origin: "USA" }}
      />
    </div>
  );
}

function Product({ name, price, inStock, categories, info }) {
  return (
    <div className="card p-3 mb-3 shadow">
      <h3 className="text-primary">{name}</h3>
      <p>
        Giá: <span className="text-danger">{price.toLocaleString()} VNĐ</span>
      </p>
      <p>
        Còn hàng:{" "}
        <span className={inStock ? "text-success" : "text-danger"}>
          {inStock ? "Có" : "Hết"}
        </span>
      </p>
      <p>
        Danh mục:{" "}
        <span className="badge bg-info text-dark">{categories.join(", ")}</span>
      </p>
      <p>
        Xuất xứ: <span className="fw-bold">{info.origin}</span>
      </p>
    </div>
  );
}
