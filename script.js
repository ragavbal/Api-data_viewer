const button = document.getElementById("loadbtn");
const Apistatus = document.getElementById("Apistatus");
const output = document.getElementById("output");

button.addEventListener("click", function () {
  Apistatus.textContent = "Loading...";
  output.textContent = "";
  fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(function(response){
    Apistatus.textContent="Status: "+response.status+" "+response.statusText;
    return response.json();
  })
  .then(function(responsedata){
    output.textContent=JSON.stringify(responsedata,null,2);
  })
  .catch(function(error){
    Apistatus.textContent="Error occurred";
    output.textContent=error.message;
  })
});