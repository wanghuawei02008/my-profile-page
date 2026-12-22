// 这是第一段 JavaScript：点击按钮时，换一句座右铭
// 数组里放了几句话，每次点击就换下一句

var mottos = [
  "把每天学到的东西，认真记下来。",
  "不怕起步慢，就怕一直站着不动。",
  "写代码和做数学题一样，拆开一步步来。",
  "犯错是正常的，改对就是进步。"
];

var index = 0;
var mottoEl = document.getElementById("motto");
var buttonEl = document.getElementById("motto-btn");

buttonEl.addEventListener("click", function () {
  index = (index + 1) % mottos.length;
  mottoEl.textContent = mottos[index];
});
