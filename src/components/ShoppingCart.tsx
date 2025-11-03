import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  Card,
  CardMedia,
  CardContent,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from "@mui/material";
import { Add, Remove, Delete } from "@mui/icons-material";

interface Product {
  id: number;
  name: string;
  price: string; 
  img: string;
  quantity: number;
}

const ShoppingCart: React.FC = () => {
  const [cart, setCart] = useState<Product[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);

  const [openDialog, setOpenDialog] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // Lấy dữ liệu  khi load trang
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  // Hàm cập nhật lại localStorage khi có thay đổi
  const updateLocalStorage = (newCart: Product[]) => {
    localStorage.setItem("cart", JSON.stringify(newCart));
    setCart(newCart);
  };

  
  const handleIncrease = (id: number) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateLocalStorage(newCart);
  };

  
  const handleDecrease = (id: number) => {
    const newCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateLocalStorage(newCart);
  };

  
  const handleRemove = (id: number) => {
    const newCart = cart.filter((item) => item.id !== id);
    updateLocalStorage(newCart);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/\D/g, ""), 10); 
      return total + price * item.quantity;
    }, 0);
  };

  
  const getShippingFee = () => {
    switch (shippingMethod) {
      case "fast":
        return 30000;
      case "express":
        return 60000;
      default:
        return 0;
    }
  };

  
  const handleApplyVoucher = () => {
    const code = voucher.trim().toUpperCase();
    if (code === "GIAM10") {
      setDiscount(0.1); // giảm 10%
      alert("🎉 Áp dụng voucher thành công! Giảm 10%");
    } else if (code === "FREESHIP") {
      setDiscount(0);
      setShippingMethod("standard");
      alert("🚚 Miễn phí vận chuyển tiêu chuẩn!");
    } else {
      setDiscount(0);
      alert("❌ Mã voucher không hợp lệ!");
    }
  };

  const subtotal = getTotal();
  const shippingFee = getShippingFee();
  const discountAmount = subtotal * discount;
  const finalTotal = subtotal + shippingFee - discountAmount;
  
  // 🆕 Hàm mở dialog xác nhận thanh toán
  const handleOpenDialog = () => {
    if (cart.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }
    setOpenDialog(true);
  };

  // 🆕 Hàm xác nhận thanh toán
  const handleConfirmPayment = () => {
    localStorage.removeItem("cart");
    setCart([]);
    setOpenDialog(false);
    setOpenSnackbar(true);
  };

  if (cart.length === 0) {
    return (
      <>
      <Box sx={{ p: 4, textAlign: "center", mt: "50px" }}>
        <Typography variant="h5" gutterBottom>
          🛒 Giỏ hàng trống
        </Typography>
        <Button variant="contained" color="primary" href="/home" sx={{ mt: 2 }}>
          Mua sắm ngay
        </Button>
      </Box>
       <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success">Thanh toán thành công! 🎉 Cảm ơn bạn!</Alert>
      </Snackbar>
      </>
      
    );
  }

  return (
    <Box sx={{ p: 4, mt: "50px" }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        🛍️ Giỏ hàng của bạn
      </Typography>

      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Sản phẩm</TableCell>
              <TableCell align="center">Giá</TableCell>
              <TableCell align="center">Số lượng</TableCell>
              <TableCell align="center">Thành tiền</TableCell>
              <TableCell align="center">Xóa</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cart.map((item) => {
              const price = parseInt(item.price.replace(/\D/g, ""), 10);
              const total = price * item.quantity;
              return (
                <TableRow key={item.id}>
                  <TableCell>
                    <Card sx={{ display: "flex", alignItems: "center", boxShadow: "none" }}>
                      <CardMedia
                        component="img"
                        image={item.img}
                        alt={item.name}
                        sx={{ width: 80, height: 80, borderRadius: 2 }}
                      />
                      <CardContent>
                        <Typography variant="subtitle1">{item.name}</Typography>
                      </CardContent>
                    </Card>
                  </TableCell>

                  <TableCell align="center">{item.price}</TableCell>

                  <TableCell align="center">
                    <IconButton onClick={() => handleDecrease(item.id)}>
                      <Remove />
                    </IconButton>
                    {item.quantity}
                    <IconButton onClick={() => handleIncrease(item.id)}>
                      <Add />
                    </IconButton>
                  </TableCell>

                  <TableCell align="center">
                    {total.toLocaleString("vi-VN")} VND
                  </TableCell>

                  <TableCell align="center">
                    <IconButton color="error" onClick={() => handleRemove(item.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          💳 Phương thức thanh toán
        </Typography>
        <RadioGroup
          row
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <FormControlLabel value="cash" control={<Radio />} label="Tiền mặt" />
          <FormControlLabel value="bank" control={<Radio />} label="Chuyển khoản" />
          <FormControlLabel value="momo" control={<Radio />} label="Ví MoMo" />
        </RadioGroup>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          🚚 Phương thức vận chuyển
        </Typography>
        <RadioGroup
          row
          value={shippingMethod}
          onChange={(e) => setShippingMethod(e.target.value)}
        >
          <FormControlLabel value="standard" control={<Radio />} label="Tiêu chuẩn (0 VND)" />
          <FormControlLabel value="fast" control={<Radio />} label="Nhanh (30.000 VND)" />
          <FormControlLabel value="express" control={<Radio />} label="Hỏa tốc (60.000 VND)" />
        </RadioGroup>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          🎟️ Voucher giảm giá
        </Typography>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            label="Nhập mã voucher"
            variant="outlined"
            size="small"
            value={voucher}
            onChange={(e) => setVoucher(e.target.value)}
          />
          <Button variant="contained" onClick={handleApplyVoucher}>
            Áp dụng
          </Button>
        </Box>
      </Box>

      
      <Box
        sx={{
          mt: 4,
          p: 2,
          backgroundColor: "#f9f9f9",
          borderRadius: 2,
        }}
      >
        <Typography>
          Tạm tính: {subtotal.toLocaleString("vi-VN")} VND
        </Typography>
        <Typography>Phí vận chuyển: {shippingFee.toLocaleString("vi-VN")} VND</Typography>
        {discount > 0 && (
          <Typography color="success.main">
            Giảm giá: -{discountAmount.toLocaleString("vi-VN")} VND
          </Typography>
        )}
        <Typography variant="h6" sx={{ fontWeight: 600, mt: 1 }}>
          Tổng cộng: {finalTotal.toLocaleString("vi-VN")} VND
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
          <Button variant="contained" href="/home" sx={{mr:3}}>
            ← Tiếp tục mua hàng
          </Button>
          <Button variant="contained" color="success" onClick={handleOpenDialog}>
            Thanh toán
          </Button>
        </Box>
      </Box>
      
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Xác nhận thanh toán</DialogTitle>
        <DialogContent>
          <Typography>
            Xác nhận thanh toán đơn hàng với tổng cộng{" "}
            <strong>{finalTotal.toLocaleString("vi-VN")} VND</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Hủy</Button>
          <Button variant="contained" color="success" onClick={handleConfirmPayment}>
            Xác nhận
          </Button>
        </DialogActions>
      </Dialog>

      
    </Box>
  );
};

export default ShoppingCart;
