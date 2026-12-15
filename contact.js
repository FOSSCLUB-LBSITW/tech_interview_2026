document.getElementById("contactForm").onsubmit = function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    window.location.href = "mailto:fossclub.lbt@gmail.com?subject=" 
        + encodeURIComponent(name) + "&body=" + encodeURIComponent(message);
};