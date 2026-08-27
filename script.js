// Définissez votre date de début ici (Format: AAAA-MM-JJTHH:MM:SS)
const startDate = new Date("2025-08-28T00:00:00");

function updateTimer() {
    const now = new Date();
    
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    // Ajustements logiques si les valeurs sont négatives
    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        // Obtenir le nombre de jours dans le mois précédent
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    // Affichage avec un zéro devant si < 10
    document.getElementById("years").textContent = String(years).padStart(2, '0');
    document.getElementById("months").textContent = String(months).padStart(2, '0');
    document.getElementById("days").textContent = String(days).padStart(2, '0');
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
}

// Lancer la mise à jour toutes les secondes
setInterval(updateTimer, 1000);
updateTimer(); // Appel immédiat pour éviter le délai d'une seconde

let slideIndex = 0;
        showSlides();

        function showSlides() {
            let slides = document.getElementsByClassName("mySlides");
            
            // Masquer toutes les images
            for (let i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            
            slideIndex++;
            
            // Revenir à la première image si on arrive à la fin
            if (slideIndex > slides.length) { slideIndex = 1 }
            
            // Afficher l'image actuelle
            slides[slideIndex-1].style.display = "block";
            
            // Changer d'image toutes les 4 secondes (4000 millisecondes)
            setTimeout(showSlides, 4000); 
        }