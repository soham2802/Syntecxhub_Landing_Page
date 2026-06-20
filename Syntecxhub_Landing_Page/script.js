document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

const counters = document.querySelectorAll(".stat-card h2");

const animateCounters = () => {
    counters.forEach(counter => {

        const targetText = counter.textContent;
        const target = parseInt(targetText);

        const suffix = targetText.includes("%")
            ? "%"
            : "+";

        let count = 0;

        const updateCounter = () => {

            const increment = Math.ceil(target / 50);

            if (count < target) {

                count += increment;

                if (count > target) {
                    count = target;
                }

                counter.textContent = count + suffix;

                setTimeout(updateCounter, 30);

            } else {

                counter.textContent = target + suffix;

            }
        };

        updateCounter();
    });
};

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounters();

            observer.disconnect();

        }

    });

}, {
    threshold: 0.5
});

const statsSection = document.querySelector(".stats-section");

if (statsSection) {
    observer.observe(statsSection);
}