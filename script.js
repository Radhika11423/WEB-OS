// Open and close windows
function openWindow(id) {
    document.getElementById(id).style.display = "block";
  }
  function closeWindow(id) {
    document.getElementById(id).style.display = "none";
  }
  
  // Calculator logic
  let calcValue = "";
  
  function append(val) {
    calcValue += val;
    document.getElementById("calcScreen").innerText = calcValue;
  }
  
  function clearCalc() {
    calcValue = "";
    document.getElementById("calcScreen").innerText = "0";
  }
  
  function calculate() {
    try {
      calcValue = eval(calcValue).toString();
      document.getElementById("calcScreen").innerText = calcValue;
    } catch {
      document.getElementById("calcScreen").innerText = "Error";
      calcValue = "";
    }
  }
  
  function updateClock() {
    const now = new Date();
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds}`;
  }
  
  // Update clock every second
  setInterval(updateClock, 1000);
  updateClock(); // Run immediately

  let dragItem = null, offsetX = 0, offsetY = 0;

function dragStart(e, id) {
  dragItem = document.getElementById(id);
  offsetX = e.clientX - dragItem.offsetLeft;
  offsetY = e.clientY - dragItem.offsetTop;
  document.onmousemove = dragMove;
  document.onmouseup = dragEnd;
}

function dragMove(e) {
  if (dragItem) {
    dragItem.style.left = (e.clientX - offsetX) + "px";
    dragItem.style.top = (e.clientY - offsetY) + "px";
  }
}

function dragEnd() {
  dragItem = null;
  document.onmousemove = null;
  document.onmouseup = null;
}
function openApp(url) {
    window.open(url, "_blank"); // opens in new tab
  }
  