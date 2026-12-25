const clockEl = document.getElementById("dong-ho");
const greetingEl = document.getElementById("loi-chao");

function layTenAnhSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;
  return `0${chuc}.gif` && [
    `images/0${chuc}.gif`,
    `images/0${donVi}.gif`
  ];
}

function capNhatLoiChao(gio) {
  if (gio < 12) {
    greetingEl.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    greetingEl.textContent = "Chào buổi chiều!";
  } else {
    greetingEl.textContent = "Chào buổi tối!";
  }
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const [h1, h2] = layTenAnhSo(gio);
  const [m1, m2] = layTenAnhSo(phut);
  const [s1, s2] = layTenAnhSo(giay);

  clockEl.innerHTML =
    `<img src="${h1}" alt="${Math.floor(gio / 10)}">` +
    `<img src="${h2}" alt="${gio % 10}">` +
    `<img src="images/haicham.gif" alt=":">` +
    `<img src="${m1}" alt="${Math.floor(phut / 10)}">` +
    `<img src="${m2}" alt="${phut % 10}">` +
    `<img src="images/haicham.gif" alt=":">` +
    `<img src="${s1}" alt="${Math.floor(giay / 10)}">` +
    `<img src="${s2}" alt="${giay % 10}">`;

  capNhatLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
