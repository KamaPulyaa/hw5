var a = Number(prompt("Введите длину комнаты"));
var b = Number(prompt("Введите ширину комнаты"));
var c = Number(prompt("Введите высоту комнаты"));

var totalRoom = a + b + c;
var totalDoor = 0;
var totalWindow = 0;

var d = prompt("В комнате есть двери?");
if (d.toLowerCase() === "да") {
    var e = Number(prompt("Введите ширину двери"));
    var f = Number(prompt("Введите длину двери"));
    totalDoor = e + f;
}

var j = prompt("В комнате есть окна?");
if (j.toLowerCase() === "да") {
    var h = Number(prompt("Введите ширину окна"));
    var i = Number(prompt("Введите длину окна"));
    totalWindow = h + i;
}

var result = totalRoom - totalDoor - totalWindow;

console.log("Результат" + " " + result);
