let btn = document.getElementById("createBtn");

btn.onclick = function() {
  let rows = parseInt(document.getElementById("rows").value);
  let cols = parseInt(document.getElementById("cols").value);

  let table = "<table border='1' style='border-collapse: collapse;'>";

  for (let i = 0; i < rows; i++) {
    table += "<tr>";
    for (let j = 0; j < cols; j++) {
      table += "<td style='width:50px; height:50px;'></td>"; 
    }
    table += "</tr>";
  }

  table += "</table>"; 

  document.getElementById("result").innerHTML = table;
};
