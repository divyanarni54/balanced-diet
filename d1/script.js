window.addEventListener("scroll",()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
});

function showMeal(){
  let meal=document.getElementById("mealPlan")||document.getElementById("meal");
  if(meal) meal.style.display="block";
  meal.scrollIntoView({behavior:"smooth"});
}

document.addEventListener('DOMContentLoaded', function() {
    const exploreBtn = document.querySelector('.btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(event) {
            
            event.preventDefault();
            alert('Redirecting to Diet Plans.');
            
            window.location.href = 'diet-plans.html';
        });
    }

    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            console.log('Navigating to:', event.target.href);
          
        });
    });
});
