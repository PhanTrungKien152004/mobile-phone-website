import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";

interface Product {
  img: string;
  price: string;
  name: string;
}
const HotProduct = () => {
    const [products, setProducts] = useState<Product[]>([]);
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
        
      }, []);
    return (
     <div>
        <div id="content">
          <div id="content-section">
            <div className="section-slider ">
                <div id="sanphamhotketnoi" className="section-slider-img">
                    <img src="" alt="" />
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
                    <a href="" className="icon-mua">
                      Mua <i className="icon-mua ti-shopping-cart"></i>
                    </a>
                    <a href="" className="icon-themsanpham">
                      Thêm <i className="ti-plus"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Footer />
    </div>
  </div>
    );
}; 
export default HotProduct;