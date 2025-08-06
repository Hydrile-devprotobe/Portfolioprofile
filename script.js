document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Champs
        const prenom = document.getElementById('prenom');
        const nom = document.getElementById('nom');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        // Messages erreurs
        let valid = true;

        // Réinitialiser erreurs
        document.getElementById('error-prenom').textContent = '';
        document.getElementById('error-nom').textContent = '';
        document.getElementById('error-email').textContent = '';
        document.getElementById('error-message').textContent = '';

        // Prénom
        if (prenom.value.trim() === '') {
            document.getElementById('error-prenom').textContent = 'Veuillez entrer votre prénom.';
            valid = false;
        }

        // Nom
        if (nom.value.trim() === '') {
            document.getElementById('error-nom').textContent = 'Veuillez entrer votre nom.';
            valid = false;
        }

        // Email
        const emailValue = email.value.trim();
        if (emailValue === '') {
            document.getElementById('error-email').textContent = 'Veuillez entrer votre email.';
            valid = false;
        } else if (!/^[\w\.-]+@[\w\.-]+\.\w{2,}$/.test(emailValue)) {
            document.getElementById('error-email').textContent = 'Format de courriel invalide.';
            valid = false;
        }

        // Message
        if (message.value.trim().length < 20) {
            document.getElementById('error-message').textContent = 'Votre message doit contenir au moins 20 caractères.';
            valid = false;
        }

        // Succès
        const successDiv = document.getElementById('form-success');
        if (valid) {
            successDiv.textContent = '✅ Message envoyé avec succès !';
            successDiv.style.display = 'block';
            form.reset();
            // Efface les messages d'erreur
            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 4500);
        } else {
            successDiv.textContent = '';
            successDiv.style.display = 'none';
        }
    });
});