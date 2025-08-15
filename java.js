
document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.querySelector('.carousel-wrapper');
    const container = wrapper.querySelector('.carousel-container');
    const btnLeft = wrapper.querySelector('.nav-button.left');
    const btnRight = wrapper.querySelector('.nav-button.right');

    function scrollOneSlide(direction = 1) {
        const width = container.getBoundingClientRect().width;
        container.scrollBy({ left: direction * width, behavior: 'smooth' });
    }

    btnLeft.addEventListener('click', () => scrollOneSlide(-1));
    btnRight.addEventListener('click', () => scrollOneSlide(1));

    function updateButtons() {
        const max = container.scrollWidth - container.clientWidth - 1;
        btnLeft.disabled = container.scrollLeft <= 0;
        btnRight.disabled = container.scrollLeft >= max;
    }

    container.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    updateButtons();


});
