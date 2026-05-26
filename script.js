// Register Multiple Users
function register() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = ruser.value;
  let pass = rpass.value;

  users.push({ user, pass, voted: false });
  localStorage.setItem("users", JSON.stringify(users));

  msg.innerText = "Registered!";
}

// Login
function login() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let found = users.find(u => u.user === user.value && u.pass === pass.value);

  if (found) {
    localStorage.setItem("currentUser", user.value);
    msg.innerText = "Login Success";
  } else {
    msg.innerText = "Invalid";
  }
}

// OTP (Fake)
let otpCode;

function sendOTP() {
  otpCode = Math.floor(1000 + Math.random() * 9000);
  alert("Your OTP: " + otpCode);
}

function verifyOTP() {
  if (otp.value == otpCode) {
    window.location = "dashboard.html";
  } else {
    alert("Wrong OTP");
  }
}

// Voting
function vote(candidate) {
  if (localStorage.getItem("voted")) {
    alert("You already voted!");
    return;
  }

  let count = localStorage.getItem(candidate) || 0;
  localStorage.setItem(candidate, parseInt(count) + 1);
  localStorage.setItem("voted", true);

  alert("Vote Successful!");
}

function vote(name) {
  let candidates = JSON.parse(localStorage.getItem("candidates"));

  let c = candidates.find(x => x.name === name);
  c.votes++;

  localStorage.setItem("candidates", JSON.stringify(candidates));
  alert("Vote Done");
}

// Admin Add Candidate
function addCandidate() {
  let name = cname.value;

  let list = JSON.parse(localStorage.getItem("candidates")) || [];
  list.push(name);

  localStorage.setItem("candidates", JSON.stringify(list));
  showCandidates();
}

// Show Candidates
function showCandidates() {
  let list = JSON.parse(localStorage.getItem("candidates")) || [];
  clist.innerHTML = "";

  list.forEach(c => {
    clist.innerHTML += `<li>${c}</li>`;
  });
}

// Graph Result
function loadChart() {
  let data = JSON.parse(localStorage.getItem("candidates")) || [];

  let votes = data.map(c => Number(localStorage.getItem(c)) || 0);

  new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels: data,
      datasets: [{
        label: "Votes",
        data: votes
      }]
    }
  });
}

if (!localStorage.getItem("candidates")) {
  let data = [
    { name: "A", votes: 0 },
    { name: "B", votes: 0 }
  ];
  localStorage.setItem("candidates", JSON.stringify(data));
}