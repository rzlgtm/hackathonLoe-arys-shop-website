function sendForm() {
  alert("Спасибо! Мы скоро свяжемся с вами 😊");
}

// button:
mybutton = document.getElementById("topscroller");

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 300|| document.documentElement.scrollTop > 300) {
    mybutton.style.display = "block";
  } 
  if(document.body.scrollTop >90|| document.documentElement.scrollTop > 90){
    document.getElementById("up1").style.boxShadow= "0px 2px 10px black";
  }
  else {
    mybutton.style.display = "none";
    document.getElementById("up1").style.boxShadow= "0px 0px 0px black";
  }
}

function topFunction() {
  document.documentElement.scrollTop = 0;
}


let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}
function currentSlide(n) {
  showSlides(slideIndex = n);
}
function showSlides(n) {
  let i;
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("dot");
  if (slides.length === 0) return; // Exit early if slides don't exist
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");
}



let testimonialIndex = 1;

function plusTestimonial(n) {
  showTestimonials(testimonialIndex += n);
}

function currentTestimonial(n) {
  showTestimonials(testimonialIndex = n);
}

function showTestimonials(n) {
  const slides = document.getElementsByClassName("testimonial-slide");
  const dots = document.getElementsByClassName("dot-t");

  if (slides.length === 0) return;

  if (n > slides.length) { testimonialIndex = 1 }
  if (n < 1) { testimonialIndex = slides.length }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active-dot-t", "");
  }

  slides[testimonialIndex - 1].style.display = "block";
  dots[testimonialIndex - 1].className += " active-dot-t";
}

showTestimonials(testimonialIndex); // this can be at the end
