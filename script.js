
const openButton = document.getElementById("openButton");

const opening = document.getElementById("opening");

const mainInvitation = document.getElementById("mainInvitation");


// FIRST PAGE WORD ANIMATION

window.addEventListener("load", function () {

    opening.classList.add("animate");

});


// OPEN THE INVITATION

openButton.addEventListener("click", function () {

    opening.classList.add("hide");

    mainInvitation.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Start observing the invitation text
    startTextAnimation();

});


// SCROLL-BASED TEXT ANIMATION

function startTextAnimation() {

    const revealElements =
        document.querySelectorAll(".reveal-text");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Do not animate the same section again
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

}
