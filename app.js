// let firstname = document.getElementById("firstname");
// let lastname = document.getElementById("lastname");
// let phoneNo = document.getElementById("phone");
// let userAge = document.getElementById("userage");
// let nation = document.getElementById("nation");
// let userEmai = document.getElementById("emai");
// let userPass = document.getElementById("pass");
// let useraddres = document.getElementById("addres");
// let formSub = document.getElementById("form-submission");
// let texterro = document.getElementById("type-error");

// formSub.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const inputs = [
//     firstname,
//     lastname,
//     phoneNo,
//     userAge,
//     nation,
//     userEmai,
//     userPass,
//     useraddres,
//   ];
//   let isFormValid = true;

//   texterro.innerText = "";
//   inputs.forEach((input) => (input.style.border = "1px solid #ccc"));

//   for (let input of inputs) {
//     if (input.value.trim().length === 0) {
//       input.style.border = "1px solid red";

//       texterro.innerText = "Please fill all fields marked in red";
//       isFormValid = false;
//     }
//   }

//   if (isFormValid) {
//     alert("Form Complete");
//   }
// });
// function get