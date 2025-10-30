import React from "react";

const Footer = () => {
  return (
    <div>
      <div id="footer"></div>

      <footer>
        <div className="container-footer row l-12 m-12 c-12">
          <div className="footer-listitem col l-10 m-10 c-10 l-o-1 m-o-2 c-o-2">
            <div className="footer-col l-2-4 m-6 c12">
              <h4>VỀ CHÚNG TÔI</h4>
              <div className="footer-col-content">
                <ul>
                  <li>
                    <a href="#">Giới thiệu về công ty</a>
                  </li>
                  <li>
                    <a href="#">Quy chế hoạt động</a>
                  </li>
                  <li>
                    <a href="#">Câu hỏi thường gặp</a>
                  </li>
                  <li>
                    <a href="#">Tra cứu bảo hành</a>
                  </li>
                  <li>
                    <a href="#">Địa chỉ các chi nhánh</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-col l-2-4 m-6 c12">
              <h4>CHÍNH SÁCH</h4>
              <div className="footer-col-content">
                <ul>
                  <li>
                    <a href="#">Chính sách bảo hành</a>
                  </li>
                  <li>
                    <a href="#">Chính sách đổi trả</a>
                  </li>
                  <li>
                    <a href="#">Chính sách bảo mật</a>
                  </li>
                  <li>
                    <a href="#">Chính sách trả góp</a>
                  </li>
                  <li>
                    <a href="#">Quy định về hỗ trợ kỹ thuật</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-col l-2-4 m-6 c12">
              <h4>DANH MỤC SẢN PHẨM</h4>
              <div className="footer-col-content">
                <ul>
                  <li>
                    <a href="#">Iphone</a>
                  </li>
                  <li>
                    <a href="#">Samsung</a>
                  </li>
                  <li>
                    <a href="#">Huwei</a>
                  </li>
                  <li>
                    <a href="#">Oppo</a>
                  </li>
                  <li>
                    <a href="#">Nokia</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-col l-2-4 m-6 c12">
              <h4>TỔNG ĐÀI MIỄN PHÍ</h4>
              <div className="footer-col-content">
                <ul>
                  <li>
                    <a href="#">Tư vấn mua hàng</a>
                  </li>
                  <li>
                    <a href="#">Hỗ trợ kỹ thuật (Miền Bắc)</a>
                  </li>
                  <li>
                    <a href="#">Hỗ trợ kỹ thuật (Miền Trung)</a>
                  </li>
                  <li>
                    <a href="#">Hỗ trợ kỹ thuật (Miền Nam)</a>
                  </li>
                  <li>
                    <a href="#">Góp ý, khiếu nại</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-col l-2-4 m-6 c12">
              <h4>THEO DÕI CHÚNG TÔI</h4>
              <div className="footer-col-content">
                <div className="social-links">
                  <a href="#">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
