document.addEventListener('DOMContentLoaded', () => {
    // 1. Animação de entrada das seções (Fade-In)
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 2. Mostrar/Ocultar biografia
    const btnBiografia = document.getElementById('btnBiografia');
    const biografiaDiv = document.getElementById('biografia');

    btnBiografia.addEventListener('click', () => {
        biografiaDiv.classList.toggle('show');
        if (biografiaDiv.classList.contains('show')) {
            btnBiografia.textContent = 'Ocultar Biografia';
        } else {
            btnBiografia.textContent = 'Ver Biografia';
        }
    });

    // 3. Rolagem suave para a seção de projetos (seta)
    document.querySelector('.scroll-down').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });

    // 4. Funcionalidade do Menu Hambúrguer (Responsivo)
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Abre/Fecha o Menu
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Altera o ícone do botão
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times'); // Use fa-times (X) quando aberto
    });

    // Fecha o menu após clicar em um link (para rolagem suave)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Impede o comportamento padrão de link
            
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                
                // Volta o ícone para fa-bars (hambúrguer)
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            // Rolagem suave para a seção correta
            document.querySelector(link.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});