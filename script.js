let input = document.getElementById("date");
let result=document.getElementById("result")
input.max = new Date().toISOString().split("T")[0];
function calcage() {
  let birthday = new Date(input.value);

  let d1 = birthday.getDate();
  let m1 = birthday.getMonth() + 1;
  let y1 = birthday.getFullYear();

  let today = new Date();

  let d2 = today.getDate();
  let m2 = today.getMonth() + 1;
  let y2 = today.getFullYear();

  // let fd = d2 - d1;
  // let fm = m2 - m1;
  // let fy = y2 - y1;
  let y3, m3, d3;
  y3 = y2 - y1;
  if(m2 >= m1 )m3 = m2 - m1 
  else {y3--;
  m3 = m2 + 12 - m1;
}
if(d2 >=d1)d3 = d2 -d1;
else{
m3--;
d3 = getlastday(y1,m1)+d2 - d1;
}
if(m3<0){
    m=11;
y3--;}
// console.log(y3)
result.innerHTML = `You Are <span>${y3} </span> years , and <span>${m3 } </span>months , and<span> ${d3}</span> days old`
}
function getlastday(y,m){
return new Date(y,m,0).getDate()
}