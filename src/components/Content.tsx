import React, { useEffect, useState } from "react";
import ContentSlider from "../assets/img copy/content-slider/Frame_2085665063_4_701be4b27f.png";
import Footer from "./Footer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
// import SliderImg from "../assets/img copy/slider1/screenshot-2024-09-10-at-013605-2300.png.webp";
import SliderImg2 from "../assets/img copy/content-slider/product_a62ea97252.png";
import { Laptop } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
interface Product {
  img: string;
  price: string;
  name: string;
}
 


const Content = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [laptops, setLaptops] = useState<Product[]>([]);
  const [phones, setPhones] = useState<Product[]>([]);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchData = async (
      url: string,
      setter: React.Dispatch<React.SetStateAction<Product[]>>
    ) => {
      const res = await fetch(url);
      const data = await res.json();
      setter(data);
    };

    fetchData("http://localhost:3009/products", setProducts);
    fetchData("http://localhost:3009/laptops", setLaptops);
    fetchData("http://localhost:3009/phones", setPhones);
  }, []);
   
  
  const handleAddToCart = (product: Product) => {
    
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    const index = stored.findIndex((item: Product) => item.id === product.id);

    if (index !== -1) {
      stored[index].quantity = (stored[index].quantity || 1) + 1;
    } else {
      stored.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(stored));
    alert("🛒 Sản phẩm đã được thêm vào giỏ hàng!");
  };

  
  const handleBuyNow = (product: Product) => {
    handleAddToCart(product);
    navigate("/cart"); 
  };
  

  return (
    <div>
      <div id="slider">
        <Slider
          dots={true}
          infinite={true}
          speed={500}
          autoplay={true}
          slidesToShow={1}
          slidesToScroll={1}
        >
          <div className="slider-content">
            <img src={SliderImg2} alt="Slider 1" />
            <h3 className="content-day">RA MẮT NGÀY 29/9</h3>
            <p className="content-text">Đặt trước ngay tại Datdz1st</p>
          </div>
          <div className="slider-content">
            <img src={SliderImg2} alt="Slider 2" />
            <h3 className="content-day">SIÊU GIẢM GIÁ</h3>
            <p className="content-text">Lên đến 50% toàn bộ sản phẩm</p>
          </div>
          <div className="slider-content">
            <img src={SliderImg2} alt="Slider 3" />
            <h3 className="content-day">HÀNG MỚI VỀ</h3>
            <p className="content-text">Khám phá bộ sưu tập mới</p>
          </div>
        </Slider>
      </div>
      <div id="content">
        <div id="content-section">
          <div className="section-slider">
            <div className="section-slider-img">
              <img src={ContentSlider} alt="" />
            </div>
          </div>
          <div className="list-item row">
            {products.map((product, index) => (
              <div className="item-DienThoai col l-2-4 m-6 c-12" key={index}>
                <div className="responsive-dienthoai">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="img-DienThoai"
                  />
                  <p className="gia-DienThoai">{product.price}</p>
                  <p className="name-DienThoai">{product.name}</p>
                  <div className="muavathemsanpham">
                    
                    <a href="" className="icon-mua" onClick={(e) =>{e.preventDefault;handleBuyNow(product)} }>
                        Mua <i className="ti-shopping-cart"></i>
                      </a>
                    <a href="" className="icon-themsanpham" onClick={(e) => {e.preventDefault();handleAddToCart(product)}}  >
                      Thêm <i className="ti-plus"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="xemthem-SanPhamHot">
            <Link to="/hot-products">Xem thêm</Link>
          </div>
          {/* <!-- end sản phẩm hot --> */}

          {/* <!-- star bán điện thoại --> */}
          <div className="banDienThoai">
            <div className="content-banDienThoai">
              <h1>ĐIỆN THOẠI CHÍNH HÃNG</h1>
            </div>
            <div className="list-item-banDienThoai row">
              {phones.map((item, index) => (
                <div
                  className="item-banDienThoai col l-2-4 m-6 c-12"
                  key={index}
                >
                  <div className="responsive-banDienThoai">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="img-banDienThoai"
                    />
                    <p className="gia-banDienThoai">{item.price}</p>
                    <p className="name-banDienThoai">{item.name}</p>
                    <div className="muavathemsanpham">
                      <a href="" className="icon-mua" onClick={(e) =>{e.preventDefault;handleBuyNow(item)}} >
                        Mua <i className="ti-shopping-cart"></i>
                      </a>
                      <a href="" className="icon-themsanpham" onClick={(e) => {e.preventDefault();handleAddToCart(item)}}>
                        Thêm <i className="ti-plus"></i>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="xemthem-DienThoai">
            <Link to="/phones">Xem thêm</Link>{" "}
          </div>

          <div className="banLapTop">
            <div className="content-banLapTop">
              <h1>LAPTOP CHÍNH HÃNG</h1>
            </div>
             <div className="list-item-banLapTop row">
             {laptops.map((item, index) => (
              <div className="item-banLapTop col l-3 m-6 c-12" key={index}>
                <div className="responsive-banLapTop">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="img-banLapTop"
                  />
                  <p className="gia-banLapTop">{item.price}</p>
                  <p className="name-banLapTop">{item.name}</p>
                  <div className="muavathemsanpham">
                    <a href="#" className="icon-mua" onClick={(e) =>{e.preventDefault;handleBuyNow(item)}}>
                      Mua <i className="ti-shopping-cart"></i>
                    </a>
                    <a href="#" className="icon-themsanpham" onClick={(e) => {e.preventDefault();handleAddToCart(item)}}>
                      Thêm <i className="ti-plus"></i>
                    </a>
                  </div>
                </div>
              </div>
             ))}
           </div>
        </div>
          <div className="xemthem-LapTop">
            <Link to="/laptops">Xem thêm</Link>{" "}
          </div>
        
      </div>
    <Footer />
  </div>
</div>
  );
};

export default Content;
