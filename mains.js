function showdatetime() {
  let today=new Date();
  document.getElementById("title").innerHTML = today.toLocaleString();
  console.log("today");
}
showdatetime();