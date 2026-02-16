let div1 = document.getElementById("div1");
let div2 = document.getElementById("div2");
let btn1 = document.getElementById("btn1");
let closebtn = document.getElementById("closebtn");

/* Styling button */
btn1.style.fontSize = "30px";
btn1.style.textAlign = "center";

/* ----------- CREATE ELEMENTS USING JS ----------- */

// Username input
let username = document.createElement("input");
username.type = "text";
username.placeholder = "USERNAME";

// Password input
let password = document.createElement("input");
password.type = "password";
password.placeholder = "PASSWORD";

// Submit button
let submitBtn = document.createElement("button");
submitBtn.id = "btn2";
submitBtn.textContent = "SUBMIT";

/* Append elements to div2 */
div2.appendChild(username);
div2.appendChild(password);
div2.appendChild(submitBtn);

/* ----------- SLIDE OPEN / CLOSE LOGIC ----------- */

btn1.addEventListener("click", () => {
    if (btn1.innerText === "OPEN") {
        div1.style.right = "0px";
        btn1.textContent = "CLOSE";
    } else {
        div1.style.right = "-320px";
        btn1.textContent = "OPEN";
    }
});

closebtn.addEventListener("click", () => {
    div1.style.right = "-320px";
    btn1.textContent = "OPEN";
});
