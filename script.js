// Número do WhatsApp: 55 + DDD + número, só dígitos. Exemplo: "5511999999999"
const WHATSAPP = "";

const SIZES = [
    { mm: 32, cls: "s32", img: "img/boton-32mm.webp", w: 125, prices: [4, 7.50, 14.00, 30] },
    { mm: 44, cls: "s44", img: "img/boton-44mm.webp", w: 142, prices: [5, 9.50, 18.00, 40] },
    { mm: 56, cls: "s56", img: "img/boton-56mm.webp", w: 160, prices: [6, 11.50, 22.00, 48] }
];
const QTY = [1, 3, 5, 10];
const NAMES = ["Unitário", "Kit 2 un.", "Kit 4 un.", "Kit 10 un. (atacado)"];

const money = v => "R$ " + v.toFixed(2).replace(".", ",");
function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
}

// Vitrine de preços, montada sem innerHTML
const grid = document.getElementById("sizes");
SIZES.forEach(s => {
    const card = el("article", "size " + s.cls);
    const pic = el("div", "pic");
    const img = el("img");
    img.src = s.img; img.width = s.w; img.alt = "Exemplo de boton de " + s.mm + " mm";
    pic.append(img);
    const table = el("table");
    s.prices.forEach((v, j) => {
        const tr = el("tr"), a = el("td", null, NAMES[j]), b = el("td", null, money(v));
        if (j) a.append(el("small", null, money(v / QTY[j]) + " cada"));
        tr.append(a, b); table.append(tr);
    });
    const link = el("a", "btn alt", "Orçar " + s.mm + " mm");
    link.dataset.wa = "Olá, Pixel Sales! Quero um orçamento/pedido de botons de " + s.mm + " mm.";
    card.append(pic, el("h3", null, s.mm + " mm"), el("p", "kind", "Metal · alfinete"), table, link);
    grid.append(card);
});

// Todos os links de WhatsApp saem daqui
document.querySelectorAll("[data-wa]").forEach(a => {
    const mensagem = a.dataset.wa ||
        "Olá! Vim pelo site da Pixel Sales e gostaria de fazer um orçamento.";

    a.href = "https://pixelsaleswts.marjoryssantos9.workers.dev/?text=" +
        encodeURIComponent(mensagem);

    a.target = "_blank";
    a.rel = "noopener noreferrer";
});

document.getElementById("run").textContent =
    "✦ Kits com preços especiais ✦ Sua arte, nossa produção ✦ Sua arte ganha forma aqui ✦ Personalizados para você ".repeat(4);

document.getElementById("logo").addEventListener("click", e => {
    const l = e.currentTarget;
    l.classList.add("spin");
    l.addEventListener("animationend", () => l.classList.remove("spin"), { once: true });
});

// Usuário do Instagram, sem o @. Exemplo: "pixelsales"
const INSTAGRAM = "@pixel.sales014";

document.querySelectorAll("[data-ig]").forEach(a => {
  a.href = "https://www.instagram.com/" + '@pixel.sales014';
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});