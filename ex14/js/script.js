const wonders = [
  {
    number: 1,
    name: "Vịnh Hạ Long",
    image: "images/1-vinh-ha-long.jpg",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    number: 2,
    name: "Hang Sơn Đoòng",
    image: "images/2-son-doong.jpg",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    number: 3,
    name: "Thác Bản Giốc",
    image: "images/3-thac-ban-gioc.jpg",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    number: 4,
    name: "Fansipan",
    image: "images/4-fansipan.jpg",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    number: 5,
    name: "Đồng bằng sông Cửu Long",
    image: "images/5-mekong.jpg",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    number: 6,
    name: "Động Phong Nha",
    image: "images/6-phong-nha.jpg",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const gridEl = document.getElementById("wonder-grid");

gridEl.innerHTML = wonders
  .map(
    (item) => `
      <article class="wonder-card">
        <img src="${item.image}" alt="${item.name}">
        <div class="wonder-body">
          <h2>${item.number}. ${item.name}</h2>
          <p>${item.description}</p>
        </div>
      </article>
    `
  )
  .join("");
