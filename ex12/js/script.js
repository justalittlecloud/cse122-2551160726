const formLich = document.getElementById("formlich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const elNam = document.getElementById("nam-hien-thi");
const elThang = document.getElementById("thang-hien-thi");
const elNgay = document.getElementById("ngay-hien-thi");
const elThu = document.getElementById("thu-hien-thi");
const elChao = document.getElementById("loi-chao");

const formatterThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    elChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elChao.textContent = "Chào buổi chiều!";
  } else {
    elChao.textContent = "Chào buổi tối!";
  }
}

function vietHoaChuDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function hienThiLich(ngay, thang, nam) {
  const dateObj = new Date(nam, thang - 1, ngay);

  // Kiểm tra ngày có hợp lệ (ví dụ chặn 30/02)
  const hopLe =
    dateObj.getFullYear() === nam &&
    dateObj.getMonth() === thang - 1 &&
    dateObj.getDate() === ngay;

  if (!hopLe) {
    elThu.textContent = "Ngày không hợp lệ";
    return;
  }

  elNam.textContent = String(nam);
  elThang.textContent = `Tháng ${thang}`;
  elNgay.textContent = String(ngay);
  elThu.textContent = vietHoaChuDau(formatterThu.format(dateObj));
}

// Khởi tạo theo ngày hiện tại khi mở trang
const homNay = new Date();
const ngayMacDinh = homNay.getDate();
const thangMacDinh = homNay.getMonth() + 1;
const namMacDinh = homNay.getFullYear();

inputNgay.value = ngayMacDinh;
inputThang.value = thangMacDinh;
inputNam.value = namMacDinh;

capNhatLoiChao();
hienThiLich(ngayMacDinh, thangMacDinh, namMacDinh);

formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  capNhatLoiChao();
  hienThiLich(ngay, thang, nam);
});
