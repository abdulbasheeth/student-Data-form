function savedata(event) {
    event.preventDefault(); // Prevent page refresh

    // Get form values
    const name = document.getElementById('tablename').value;
    const age = document.getElementById('tableage').value;
    const email = document.getElementById('tableemail').value;
    const course = document.getElementById('tablecourse').value;
    const genderElems = document.getElementsByName("gender");

    // Get selected gender
    let gender = '';
    for (let radio of genderElems) {
        if (radio.checked) {
            gender = radio.value;
            break;
        }
    }

    // Validate required fields
    if (!name || !age || !gender || !course || !email) {
        alert("Please fill all fields!");
        return;
    }

    // Add data to output table
    const table = document.getElementById("outputtable");
    const newRow = table.insertRow(-1);
    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = age;
    newRow.insertCell(2).innerText = gender;
    newRow.insertCell(3).innerText = course;
    newRow.insertCell(4).innerText = email;

    // Clear form
    document.getElementById("tablename").value = "";
    document.getElementById("tableage").value = "";
    document.getElementById("tableemail").value = "";
    document.getElementById("tablecourse").selectedIndex = 0;
    for (let radio of genderElems) radio.checked = false;
}

