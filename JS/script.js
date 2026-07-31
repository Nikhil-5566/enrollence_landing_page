const faqCards = document.querySelectorAll(".faq-card");

faqCards.forEach(card => {
    card.addEventListener("click", () => {
        const isActive = card.classList.contains("active");

        // Sabse active remove karo
        faqCards.forEach(item => item.classList.remove("active"));

        // Agar pehle active nahi tha to hi dobara add karo
        if (!isActive) {
            card.classList.add("active");
        }
    });
});