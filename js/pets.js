 document.addEventListener("DOMContentLoaded", function () {
    const dropdown = document.querySelector(".headimg");
    const toggle = document.querySelector(".imge");
    const menu = document.querySelector(".imga");

    
    toggle.addEventListener("click", function (e) {
      e.preventDefault(); 
      menu.classList.toggle("show"); 
    });

    
    document.addEventListener("click", function (e) {
      if (!dropdown.contains(e.target)) {
        menu.classList.remove("show");
      }
    });
  });










  
   
  