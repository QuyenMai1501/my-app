export default function ShowProduct() {
  // Tạo một hàm random ảnh cho mỗi lần render
  const getRandomImg = () => `https://picsum.photos/200/150?random=${Math.floor(Math.random() * 1000)}`;

  const sp = [
    { id: 1, ten: "sp1", mota: "mô tả 0123456", gia: 1000 },
    { id: 2, ten: "sp2", mota: "mô tả 0123456", gia: 2000 },
    { id: 3, ten: "sp3", mota: "mô tả 0123456", gia: 3000 },
    { id: 4, ten: "sp4", mota: "mô tả 0123456", gia: 4000 },
  ];

  return (
    <div className="row mt-4 px-3">
      {sp.map((item) => (
        <div className="col-md-3 mb-4" key={item.id}>
          <div className="card h-100 shadow">
            <img
              alt={item.ten}
              className="card-img-top"
              src={getRandomImg()}
              style={{ objectFit: "cover", height: 150 }}
            />
            <div className="card-body">
              <h5 className="card-title">{item.ten}</h5>
              <p className="card-text">{item.mota}</p>
              <h5 className="card-title text-danger">
                {item.gia.toLocaleString()} VND
              </h5>
              <a className="btn btn-primary w-100" href="#">
                Xem chi tiết
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}