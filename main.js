// alert("this is an alert massage")

// var inputStr = prompt("Enter Your input")

// console.log(inputStr, " this is the input by user")

const submitBtn = document.getElementById("submitBtn")
const normalForm = document.getElementById("normalForm")

submitBtn.addEventListener("click", function (event) {
	event.preventDefault()
	const nameInput = document.getElementById("nameInput").value
	const passwordInput = document.getElementById("passwordInput").value

	if (nameInput != "Admin" && passwordInput != "1234") {
		console.log("login denied");
	}
	else {
		console.log("login accepted");
	}

	if (nameInput.length > 10) {
		console.log("name too long");
	}
	else if (nameInput.length < 5) {
		console.log("name too short");
	}
	else {
		console.log("name is valid");
	}

	const userName = document.getElementById("userName")
	const userPassword = document.getElementById("userPassword")

	userName.textContent = nameInput
	userPassword.textContent = passwordInput
})