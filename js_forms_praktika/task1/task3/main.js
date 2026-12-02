
const userTableBody = document.querySelector("#userTable tbody");
const userForm = document.forms["userForm"];

class User {
    constructor(firstname, lastname, birthday, gender, country, city, skills = []) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.birthday = birthday;
        this.gender = gender;
        this.country = country;
        this.city = city;
        this.skills = skills;
    }

    get skillsText() {
        return this.skills.length ? this.skills.join(", ") : "—";
    }

    getUserTableRow() {
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td>${this.firstname}</td>
            <td>${this.lastname}</td>
            <td>${this.birthday}</td>
            <td>${this.gender}</td>
            <td>${this.country}</td>
            <td>${this.city}</td>
            <td>${this.skillsText}</td>
        `;
        return newRow;
    }
}

userForm.onsubmit = (event) => {
    event.preventDefault();

    const skills = Array.from(userForm["skills"])
        .filter(checkbox => checkbox.checked) // фільтрує тіки отмічені чекбокси
        .map(checkbox => checkbox.value); // міняє кожен чекбокс на його валью 

    const newUser = new User(
        userForm["firstname"].value,
        userForm["lastname"].value,
        userForm["birthday"].value,
        userForm["gender"].value,
        userForm["country"].value,
        userForm["city"].value,
        skills
    );

    userTableBody.appendChild(newUser.getUserTableRow());

    userForm.reset();
};