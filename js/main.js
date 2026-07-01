let container = document.createElement("div");
let h2 = document.createElement("h2");
let p = document.createElement("p");
h2.innerHTML = "My first js";
let btn = document.createElement("button");
btn.innerHTML = "change";
btn.onclick = function () {
  p.innerHTML = Date();
};

container.style.backgroundColor = "#ebedee";
container.style.padding = "100px";

container.append(h2);
container.append(btn);
container.append(p);
document.body.append(container);

let btnTurnon = document.createElement("button");
let img = document.createElement("img");
let btnTurnoff = document.createElement("button");
btnTurnon.innerHTML = "turn on the light";
img.src = "img/pic_bulboff.gif";
btnTurnoff.innerHTML = "turn off the light";

btnTurnon.onclick = function () {
  img.src = "img/pic_bulbon.gif";
};
btnTurnoff.onclick = function () {
  img.src = "img/pic_bulboff.gif";
};
document.body.style.textAlign = "center";
document.body.append(btnTurnon);
document.body.append(img);
document.body.append(btnTurnoff);
