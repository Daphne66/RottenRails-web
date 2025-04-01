document.addEventListener("DOMContentLoaded", function() {
    const faqItems = document.querySelectorAll(".faq-item");

    // Mostrar la primera respuesta por defecto
    if (faqItems.length > 0) {
        faqItems[0].classList.add("active");
        const firstAnswer = faqItems[0].querySelector(".faq-answer");
        if (firstAnswer) {
            firstAnswer.style.display = "block";
        }
    }

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (question && answer) {
            question.addEventListener("click", () => {
                // Comprobar si este ítem ya está activo
                const isActive = item.classList.contains("active");
                
                // Cerrar todas las respuestas con animación
                faqItems.forEach(faq => {
                    const faqAnswer = faq.querySelector(".faq-answer");
                    if (faq !== item && faq.classList.contains("active")) {
                        faq.classList.remove("active");
                        if (faqAnswer) {
                            faqAnswer.style.opacity = "0";
                            setTimeout(() => {
                                faqAnswer.style.display = "none";
                            }, 300);
                        }
                    }
                });
                
                // Si no estaba activo, abrirlo con animación
                if (!isActive) {
                    item.classList.add("active");
                    answer.style.display = "block";
                    setTimeout(() => {
                        answer.style.opacity = "1";
                    }, 10);
                } else {
                    // Si estaba activo, cerrarlo con animación
                    item.classList.remove("active");
                    answer.style.opacity = "0";
                    setTimeout(() => {
                        answer.style.display = "none";
                    }, 300);
                }
            });
        }
    });

    // Añadir efecto de hover a los elementos de servicio
    const mediaItems = document.querySelectorAll('.media');
    mediaItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
