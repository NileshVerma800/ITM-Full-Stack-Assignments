const saleName = "Festive Mega Sale";
console.log(saleName);

let discount = 40;

for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log("Slot " + i), 100);
}

let bonus;
let extra;
if (true) {
  bonus = 5;
  extra = 2;
}

setTimeout(() => console.log(bonus, extra), 100);

discount = 50;
console.log("Discount: " + discount + "%");
