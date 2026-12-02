function registerUser() {
    var email = document.getElementById('email').value;
    var p1 = document.getElementById('password').value;
    var p2 = document.getElementById('password2').value;
    var msg = document.getElementById('message');

    if (p1 !== p2) {
        document.getElementById('message').textContent = 'Passwords do not match!';
        return;
    }

    document.getElementById('message').textContent = 'On your email ' + email + ' was sent a letter with a confirmation of registration.';
}
