const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll(".nav-link");

const options = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0 
};

const observer = new IntersectionObserver(callback, options);

function callback(entries) {
    entries.forEach(function(entry){
        if(entry.isIntersecting) {
            const currentSection = entry.target.id;
            navLinks.forEach(function(link){
                link.classList.remove("active");
                link.removeAttribute("aria-current");
                if(link.getAttribute("href") === "#" + currentSection) {
                    link.classList.add("active");
                    link.setAttribute("aria-current", "location");
                }
            });
        }
    })
}

sections.forEach(function(section){
    observer.observe(section);
});