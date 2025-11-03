import React from "react";
import { TiUser, TiShoppingCart } from "react-icons/ti";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SearchIcon from "@mui/icons-material/Search";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, getToken, getUsers, logout } from "../utils/auth";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";
const Header = () => {
   const navigate = useNavigate();
  const token = getToken();
   const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <div>
      <div id="header">
        {/* <!--begin nav--> */}
        <ul id="nav">
          <li>
            <Link to="/home">Trang Chủ</Link>{" "}
          </li>
           {!token ? (
            <>
              <li>
                <Link to="/login">
                  Tài Khoản <TiUser size={24} />
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <a href="" onClick={handleLogout}>Đăng xuất</a>
              </li>
            </>
          )}
          <li>
            <Link to="/cart">
              Giỏ hàng <TiShoppingCart size={24} />
            </Link>
          </li>
          <li>
            <Link to="">
              <i className="nav-down ti-arrow-circle-down"></i>
              Danh mục <ArrowDropDownIcon />
            </Link>
            <ul className="listdanhmuc">
              <li>
                <Link to="/hot-products">Sản phẩm hot</Link>
              </li>
              <li>
                <Link to="/phones">Điện thoại</Link>{" "}
              </li>
              <li>
                <Link to="/laptops">Laptop</Link>{" "}
              </li>
            </ul>
          </li>
        </ul>
        {/* <!--end nav--> */}
        {/* <!--start search--> */}
        <div className="search-button">
          <div className="search-icon ti-search<">
            <SearchIcon />
          </div>
        </div>
        {/* <!--end search--> */}
        
        
        {token && user && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ color: "#fff", fontWeight: 500 }}>
               {user.username}
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "6px",
                padding: "6px 12px",
                cursor: "pointer",
              }}
            >
              Đăng xuất
            </button>
          </div>
        )}

        <div id="mobile-menu" className="mobile-menu-button">
          <i className="menu-icon ti-menu"></i>
        </div>
      </div>
    </div>
  );
};

export default Header;
