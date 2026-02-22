document.addEventListener('DOMContentLoaded', async () => {

    lucide.createIcons();


    try {
        const response = await fetch('data.json');
        const data = await response.json();
        renderSections(data);
    } catch (error) {
        console.error("Content load failed", error);
    }


    gsap.to('.hero-content', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.2
    });

    gsap.from('.hero-image-container', {
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
    });

    function renderSections(data) {

        const whyGrid = document.getElementById('why-cards');
        data.whyChooseUs.forEach(item => {
            const card = document.createElement('div');
            card.className = 'why-card p-8 rounded-[2rem] bg-white transition-all hover:border-gentle-blue/30 group';
            card.innerHTML = `
                <div class="w-14 h-14 rounded-2xl bg-gentle-blue/10 flex items-center justify-center text-gentle-blue mb-6 group-hover:bg-gentle-blue group-hover:text-white transition-colors">
                    <i data-lucide="${item.icon}"></i>
                </div>
                <h3 class="text-xl font-bold mb-3">${item.title}</h3>
                <p class="text-gray-500 leading-relaxed">${item.desc}</p>
            `;
            whyGrid.appendChild(card);
        });


        const serviceGrid = document.getElementById('services-grid');
        data.services.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card bg-white rounded-[2.5rem] overflow-hidden group shadow-sm';
            card.innerHTML = `
                <div class="h-56 overflow-hidden relative">
                    <img src="${service.img}" alt="${service.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div class="p-8">
                    <div class="w-12 h-12 bg-pastel-green/10 rounded-xl flex items-center justify-center text-pastel-green mb-6">
                        <i data-lucide="${service.icon}"></i>
                    </div>
                    <h3 class="text-2xl font-bold mb-3">${service.title}</h3>
                    <p class="text-gray-500 mb-6">${service.desc}</p>
                    <button class="text-deep-charcoal font-bold flex items-center gap-2 group/btn">
                        Learn More <i data-lucide="chevron-right" class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"></i>
                    </button>
                </div>
            `;
            serviceGrid.appendChild(card);
        });


        lucide.createIcons();


        gsap.from('.why-card', {
            scrollTrigger: {
                trigger: '#why-cards',
                start: 'top 80%'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        });

        gsap.from('.service-card', {
            scrollTrigger: {
                trigger: '#services-grid',
                start: 'top 80%'
            },
            x: -50,
            opacity: 0,
            duration: 1,
            stagger: 0.3
        });
    }


    const menuBtn = document.getElementById('mobile-menu-btn');
    menuBtn.addEventListener('click', () => {

        alert("Mobile menu feature for Peaceful Dental is coming soon!");
    });


    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.classList.add('shadow-md');
        } else {
            nav.classList.remove('shadow-md');
        }
    });
});
