function layGiaTri() {
    let form = document.getElementById("form1");
    let first = form.elements["fname"].value;
    let last = form.elements["lname"].value;

    alert("First name: " + first + "\nLast name: " + last);
}