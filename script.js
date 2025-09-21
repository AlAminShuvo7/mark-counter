
let correct = 0, wrong = 0, empty = 0, confusion = 0, question = 1, stop = 0;
let min, max, total, neg;


document.getElementById("start").addEventListener("click", initiate);
document.getElementById("neg").addEventListener("keypress", function(event) {
  // If the user presses the "Enter" key on the keyboard
  if (event.key === "Enter") {
    // Cancel the default action, if needed
    event.preventDefault();
    // Trigger the button element with a click
    document.getElementById("start").click();
  }
});

function initiate() {
    total = parseInt(document.getElementById("total").value);
    neg = parseFloat(document.getElementById("negative").value);

    if (isNaN(total) || isNaN(neg) || total <= 0 || neg < 0) {
        alert("Please enter valid inputs for total questions and negative marking.");
        return;
    }
    

    document.getElementById("init").style.display = "none";

    const t = document.getElementById("ultimate");
    const num = document.createElement('span');
    num.innerHTML = `<span>${total}</span>`;
    t.appendChild(num);


    document.getElementById("clarify").style.display = "flex";
    document.getElementById("input-box").style.display = "flex";
    document.getElementById("reset").style.display = "block";

    
}

document.getElementById("btn").addEventListener("click", current);
document.getElementById("write").addEventListener("keypress", function(event) {
  // If the user presses the "Enter" key on the keyboard
  if (event.key === "Enter") {
    // Cancel the default action, if needed
    event.preventDefault();
    // Trigger the button element with a click
    document.getElementById("btn").click();
    }

    
});

function current() {
    if (stop === 1) {
        alert("You have counted all the questions. Please 'Reset' to start over.");
        return;
    }
    const typed = document.getElementById("write").value;
    if (typed === "y" || typed === "Y") {
        correct++;
    }
    else if (typed === "n" || typed === "N") {
        wrong++;
    }
    else if (typed === "u" || typed === "U") {
        empty++;
    }
    else if (typed === "c" || typed === "C") {
        confusion++;
    }
    else {
        alert("Please enter a valid input (y, n, u, c)");
        document.getElementById("write").value = "";
        return;
    }

    min = correct * 1 - wrong * neg - confusion * neg;
    max = correct * 1 - wrong * neg + confusion * 1;

    const final = document.getElementById("result");
    if (final) {
        final.replaceChildren();
    }
    const res = document.createElement("div");
    
    res.innerHTML = `<h2>Result:</h2>
    <p>Correct: ${correct}</p>
    <p>Wrong: ${wrong}</p>
    <p>Empty: ${empty}</p>
    <p>Confusion: ${confusion}</p>
    <p>Total Marks: ${min} - ${max} </p>`;
    res.style.textAlign = "center";
    res.style.marginTop = "20px";
    final.appendChild(res);


    document.getElementById("write").value = "";

    question++;
    if (question > total) {
        alert("You have counted all the questions. Please 'Reset' or 'Refresh'the page to start over.");
        document.getElementById("write").value = "";
        stop = 1;
    }
    else {
        document.getElementById("change").innerText = `${question} `;
    }

}

document.getElementById("reset").addEventListener("click", function () {
    location.reload();
});