// ================= VIEW / NAV =================
function viewShop() {
  alert("Welcome to the Timeless Collection!");
}

// ================= OBJECT =================
var jersey = {
  name: "Classic Jersey",
  price: 2499,
  showInfo: function () {
    alert(this.name + " costs ₹" + this.price);
  }
};

// ================= SHOP PAGE =================
function addToCart(name, price) {
  alert(name + " added to cart. Price: ₹" + price);
}

function toggleDetails(id, button) {
  var element = document.getElementById(id);

  if (element.style.display === "none" || element.style.display === "") {
    element.style.display = "block";
    button.innerHTML = "Hide";
  } else {
    element.style.display = "none";
    button.innerHTML = "View";
  }
}

// ================= CONTACT FORM =================
function validateForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    return false;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email!");
    return false;
  }

  document.getElementById("formResult").innerHTML =
    "Thank you, " + name + "! We will contact you soon.";

  return false;
}

// ================= CUSTOMIZE PAGE =================
function submitCustomization() {
  var club = document.getElementById("club").value;
  var year = document.getElementById("year").value;
  var size = document.getElementById("size").value;

  document.getElementById("result").innerHTML =
    "✔ " + club + " | " + year + " | Size: " + size;

  return false;
}

function changeJersey() {
  var club = document.getElementById("club").value;
  var img = document.getElementById("jerseyPreview");
  var colorPicker = document.getElementById("colorPicker");

  if (club === "arsenal") {
    img.src = "assets/images/arsenal.jpg";
    colorPicker.value = "#ff0000";
  } else if (club === "bayern") {
    img.src = "assets/images/bayern.jpg";
    colorPicker.value = "#cc0000";
  } else if (club === "barcelona") {
    img.src = "assets/images/barcelona.jpg";
    colorPicker.value = "#0000ff";
  } else {
    img.src = "assets/images/default.jpg";
    colorPicker.value = "#1e3d2f";
  }

  drawJersey();
}

// ================= CANVAS =================
function drawJersey() {
  var canvas = document.getElementById("jerseyCanvas");

  if (!canvas) return; // safety check

  var ctx = canvas.getContext("2d");
  var color = document.getElementById("colorPicker").value || "#1e3d2f";
  var number = document.getElementById("jerseyNumber").value || "10";

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Body
  ctx.fillStyle = color;
  ctx.fillRect(100, 60, 100, 110);

  // Sleeves
  ctx.fillRect(70, 60, 30, 50);
  ctx.fillRect(200, 60, 30, 50);

  // Neck
  ctx.beginPath();
  ctx.arc(150, 60, 15, 0, Math.PI, true);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // Outline
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2;
  ctx.strokeRect(100, 60, 100, 110);
  ctx.strokeRect(70, 60, 30, 50);
  ctx.strokeRect(200, 60, 30, 50);

  // Number
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px Arial";
  ctx.fillText(number, 135, 120);
}

// ================= ON LOAD =================
window.onload = function () {
  // Canvas init
  if (document.getElementById("jerseyCanvas")) {
    drawJersey();
  }

  // Year dropdown
  var yearSelect = document.getElementById("year");

  if (yearSelect) {
    for (var year = 1990; year <= 2022; year += 4) {
      var option = document.createElement("option");
      option.value = year;
      option.text = year;
      yearSelect.appendChild(option);
    }
  }

  // Hover effect (shop page)
  var buttons = document.querySelectorAll(".product-card button");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("mouseover", function () {
      this.style.backgroundColor = "#14532d";
    });

    buttons[i].addEventListener("mouseout", function () {
      this.style.backgroundColor = "#1e3d2f";
    });
  }
};