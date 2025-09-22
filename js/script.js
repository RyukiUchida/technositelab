document.addEventListener('DOMContentLoaded', function() {
  var preloader = document.querySelector('.preloader');
  preloader.style.display = 'none';
});

function submitForm() {
  const form = document.getElementById('contactForm');
  const formData = new FormData(form);

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(Object.fromEntries(formData)),
    headers: {
      'Content-Type': 'application/json'
    }
  })
  .then(response => response.json())
  .then(data => {
    console.log('Ответ от сервера:', data);
    alert('Данные успешно отправлены!');
    form.reset();
  })
  .catch(error => {
    console.error('Ошибка:', error);
    alert('Произошла ошибка при отправке данных.');
  });
}

var modal1 = document.getElementById("myModal1");
var btn1 = document.getElementById("openModal1");
var span1 = document.getElementsByClassName("close1")[0];

btn1.onclick = function() {
  modal1.style.display = "block";
}

span1.onclick = function() {
  modal1.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal1) {
    modal1.style.display = "none";
  }
}

span1.onclick = function() {
  modal1.classList.add("fadeOut1");
  setTimeout(function() {
    modal1.style.display = "none";
    modal1.classList.remove("fadeOut1");
  }, 500);
}

var modal2 = document.getElementById("myModal2");
var btn2 = document.getElementById("openModal2");
var span2 = document.getElementsByClassName("close2")[0];

btn2.onclick = function() {
  modal2.style.display = "block";
}

span2.onclick = function() {
  modal2.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal2) {
    modal2.style.display = "none";
  }
}

span2.onclick = function() {
  modal2.classList.add("fadeOut2");
  setTimeout(function() {
    modal2.style.display = "none";
    modal2.classList.remove("fadeOut2");
  }, 500);
}

var modal3 = document.getElementById("myModal3");
var btn3 = document.getElementById("openModal3");
var span3 = document.getElementsByClassName("close3")[0];

btn3.onclick = function() {
  modal3.style.display = "block";
}

span3.onclick = function() {
  modal3.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal3) {
    modal3.style.display = "none";
  }
}

span3.onclick = function() {
  modal3.classList.add("fadeOut3");
  setTimeout(function() {
    modal3.style.display = "none";
    modal3.classList.remove("fadeOut3");
  }, 500);
}