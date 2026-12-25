const formViec = document.getElementById("form-viec");
const inputViec = document.getElementById("input-viec");
const danhSachViec = document.getElementById("danh-sach-viec");
const chanTrang = document.getElementById("chan-trang");

let tasks = [];

function capNhatThongKe() {
  const soChuaXong = tasks.filter((item) => !item.done).length;
  chanTrang.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

function renderTasks() {
  danhSachViec.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.done) {
      li.classList.add("done");
    }

    const viecChinh = document.createElement("div");
    viecChinh.className = "viec-chinh";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = task.text;

    viecChinh.appendChild(oKiem);
    viecChinh.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", () => {
      task.done = !task.done;
      renderTasks();
    });

    nutXoa.addEventListener("click", (event) => {
      event.stopPropagation();
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });

    li.appendChild(viecChinh);
    li.appendChild(nutXoa);
    danhSachViec.appendChild(li);
  });

  capNhatThongKe();
}

formViec.addEventListener("submit", (event) => {
  event.preventDefault();
  const noiDung = inputViec.value.trim();
  if (!noiDung) return;

  tasks.push({
    id: Date.now() + Math.random(),
    text: noiDung,
    done: false
  });

  inputViec.value = "";
  inputViec.focus();
  renderTasks();
});

renderTasks();
