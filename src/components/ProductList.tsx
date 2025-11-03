import { Link } from "react-router-dom";
interface Product {
  img: string;
  name: string;
  price: string;
}

interface ProductListProps {
  title: string;
  data: Product[];
  type: "hot" | "phone" | "laptop";
  linkTo: string;
}


const ProductList: React.FC<ProductListProps> = ({ title, data, type, linkTo }) => {
  const config = {
    hot: {
      item: "item-DienThoai",
      wrapper: "responsive-dienthoai",
      img: "img-DienThoai",
      price: "gia-DienThoai",
      name: "name-DienThoai",
      xemThem: "xemthem-SanPhamHot",
      grid: "l-2-4",
    },
    phone: {
      item: "item-banDienThoai",
      wrapper: "responsive-banDienThoai",
      img: "img-banDienThoai",
      price: "gia-banDienThoai",
      name: "name-banDienThoai",
      xemThem: "xemthem-DienThoai",
      grid: "l-2-4",
    },
    laptop: {
      item: "item-banLapTop",
      wrapper: "responsive-banLapTop",
      img: "img-banLapTop",
      price: "gia-banLapTop",
      name: "name-banLapTop",
      xemThem: "xemthem-LapTop",
      grid: "l-3",
    },
  }[type];

  return (
    <>
      <div className={`content-${config.wrapper}`}>
        <h1>{title}</h1>
      </div>

      <div className={`list-item-${config.wrapper} row`}>
        {data.map((item, index) => (
          <div className={`item ${config.item} col ${config.grid} m-6 c-12`} key={index}>
            <div className={config.wrapper}>
              <img src={item.img} alt={item.name} className={config.img} />
              <p className={config.price}>{item.price}</p>
              <p className={config.name}>{item.name}</p>
              <div className="muavathemsanpham">
                <a href="#" className="icon-mua">
                  Mua <i className="ti-shopping-cart"></i>
                </a>
                <a href="#" className="icon-themsanpham">
                  Thêm <i className="ti-plus"></i>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={config.xemThem}>
        <Link to={linkTo}>Xem thêm</Link>
      </div>
    </>
  );
};

export default ProductList;