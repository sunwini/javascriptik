function greet() {
    var name = document.getElementById('login').value;
    var remembered = document.getElementById('remember').checked;
    var text = remembered ? 'remember' : 'dont remember';
    document.getElementById('result').textContent =
      'Hello, ' + name + '! I ' + text + ' you.';
  }