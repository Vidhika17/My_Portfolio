const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(callback, options);

const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0 
};

function callback(entries) {
    entries.forEach(function(entry){
        if(entry.isIntersecting) {
            const currentSectionId = entry.target.id;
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