var cursor = document.getElementById("cursor");
var main = document.getElementById("main");
main.addEventListener("mousemove", (e) => {
  console.log(e);
  cursor.style.left = e.screenX + "px";
  cursor.style.top = e.screenY + "px";
 
});
