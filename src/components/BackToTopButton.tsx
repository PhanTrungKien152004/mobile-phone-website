import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTopButton = () => {
  const [showButton, setShowButton] = useState(false);
  //Cuon trang
  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setShowButton(window.scrollY > scrollableHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div>
      {showButton && (
        <Button
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            minWidth: "0",
            width: "50px",
            height: "50px",
            backgroundColor: "#df5e54",
            borderRadius: "50%",
            cursor: "pointer",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.7)",
            color: "white",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaArrowUp size={24} />
        </Button>
      )}
    </div>
  );
};

export default BackToTopButton;
