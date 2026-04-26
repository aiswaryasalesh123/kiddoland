function checkAnswer() {

    let ans = document.getElementById("answer").value;

    if (ans == 8) {
        document.getElementById("result").innerHTML = "Correct!";
    }
    else {
        document.getElementById("result").innerHTML = "Try again!";
    }

}
document.addEventListener("copy", function (e) {
    alert("Copying is disabled in this learning portal.");
    e.preventDefault();
});

document.addEventListener("paste", function (e) {
    alert("Pasting is disabled.");
    e.preventDefault();
});

document.addEventListener("contextmenu", function (e) {
    alert("Right click is disabled.");
    e.preventDefault();
});
document.onkeydown = function (e) {

    if (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'u')) {
        alert("This action is disabled.");
        return false;
    }

}