const nutGat = document.getElementById("nut-gat");
const trangThai = document.getElementById("trang-thai");

function capNhatGiaoDien() {
    const laCheDoToi = document.body.classList.contains("toi");
    nutGat.setAttribute("aria-checked", String(laCheDoToi));
    trangThai.textContent = laCheDoToi
        ? "Trạng thái hiện tại: Chế độ Tối"
        : "Trạng thái hiện tại: Chế độ Sáng";
}

nutGat.addEventListener("click", () => {
    document.body.classList.toggle("toi");
    capNhatGiaoDien();
});

capNhatGiaoDien();
