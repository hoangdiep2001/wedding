 // preloader
 const preloader = document.getElementById('preloader');
 if (preloader) {
     document.addEventListener("DOMContentLoaded", function() {
         setTimeout(function() {
             preloader.classList.add('uk-hidden');
         }, 500);
     });
 }