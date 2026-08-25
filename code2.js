form = document.getElementById("Validation Form");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const Name = document.getElementById("Name").value;
    const Email = document.getElementById("Email").value;
    const Age = document.getElementById("Age").value;
    const Gender = document.getElementById("Gender").value;
    const SeatType = document.getElementById("Seattype").value;

    if (isNaN(Age) || Age < 18) {
        alert("Not Eligible for admission");
    }
    else if (Gender != "Female") {
        alert("Not Eligible for admission as you are not female");
    }
    else {
        alert("Thank you " + Name + "! you have selected under " + SeatType + " category" + "\n Configuration sent to your Email: " + Email);
    }
});