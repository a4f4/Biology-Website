document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.prepend(progressBar);

    
    const topBtn = document.createElement('button');
    topBtn.className = 'back-to-top';
    topBtn.setAttribute('aria-label', 'Lên đầu trang');
    topBtn.textContent = '↑';
    document.body.appendChild(topBtn);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${percent}%`;

        if (scrollTop > 220) {
            topBtn.classList.add('show');
        } else {
            topBtn.classList.remove('show');
        }
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    
    document.querySelectorAll('.feature-inner').forEach((card) => {
        const link = card.querySelector('.feature-title a');
        if (!link) return;

        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            window.location.href = link.getAttribute('href');
        });
    });

    
    document.querySelectorAll('.accordion-item').forEach((details) => {
        const summary = details.querySelector('.accordion-header');
        const content = details.querySelector('.accordion-content');
        if (!summary || !content) return;

        let animation = null;

        summary.addEventListener('click', (e) => {
            e.preventDefault();
            if (animation) animation.cancel();

            if (!details.open) {
                const startHeight = details.offsetHeight;
                details.open = true;
                const endHeight = details.offsetHeight;

                animation = details.animate(
                    { height: [`${startHeight}px`, `${endHeight}px`] },
                    { duration: 300, easing: 'ease-out' }
                );
                animation.onfinish = () => { animation = null; };
            } else {
                const startHeight = details.offsetHeight;
                const endHeight = details.offsetHeight - content.offsetHeight;

                animation = details.animate(
                    { height: [`${startHeight}px`, `${endHeight}px`] },
                    { duration: 250, easing: 'ease-in' }
                );
                animation.onfinish = () => {
                    details.open = false;
                    animation = null;
                };
            }
        });
    });
});