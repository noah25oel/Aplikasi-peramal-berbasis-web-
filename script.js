// Data Shio (Zodiac) dengan deskripsi formal dalam Bahasa Inggris
const shioData = {
    "Rat": {
        desc: "Rats are known for their quick wit, resourcefulness, and intelligence. They possess incredible charm and are good at earning and saving. Their ambition often leads to success.",
        path: "Focus on your innate networking and intellectual abilities. Seek a career in leadership, finance, or creative fields. Avoid unnecessary confrontations and focus your energies.",
        compat: "Dragon, Monkey, and Ox."
    },
    "Ox": {
        desc: "The Ox is diligent, dependable, and determined. They are known for their strength, honesty, and grounded nature. Patience and hard work are their hallmarks.",
        path: "Your path is secured through **consistent effort and reliability**. Choose stable, established environments like agriculture, technical roles, or management. Do not let stubbornness hinder progress.",
        compat: "Snake, Rooster, and Rat."
    },
    "Tiger": {
        desc: "Tigers are courageous, competitive, and natural leaders. They seek excitement and are magnetic in their personality, often drawing admiration and respect.",
        path: "Embrace your **bold spirit and leadership potential**. Thrive in roles that require risk-taking, public speaking, or entrepreneurial ventures. Cultivate patience and listen to others' advice.",
        compat: "Horse, Dog, and Pig."
    },
    "Rabbit": {
        desc: "Rabbits are gentle, artistic, and sensitive. They prefer peace and quiet, and are known for their elegance and gracious demeanor. They are highly empathetic.",
        path: "Follow a path of **creativity, diplomacy, or caring professions**. Seek harmony in your work life, such as art, therapy, or law. Guard against timidity and speak your mind when necessary.",
        compat: "Goat, Pig, and Dog."
    },
    "Dragon": {
        desc: "The Dragon symbolizes power, honor, and luck. They are energetic, intelligent, and ambitious, often inspiring others with their vision and confidence.",
        path: "Your destiny is one of **great influence and innovation**. Excellent paths include politics, technology, or creative direction. Remember to show humility and compassion to those you lead.",
        compat: "Rat, Monkey, and Rooster."
    },
    "Snake": {
        desc: "Snakes are intuitive, wise, and enigmatic. They are deep thinkers who possess a calm and sophisticated exterior. They approach problems with thoughtful planning.",
        path: "Success lies in **deep research, philosophy, or investigative work**. Trust your powerful intuition in business and personal matters. Be wary of jealousy and over-possessiveness.",
        compat: "Ox, Rooster, and Monkey."
    },
    "Horse": {
        desc: "Horses are energetic, enthusiastic, and highly independent. They love freedom and travel, and they possess a lively, cheerful temperament.",
        path: "Pursue a career involving **travel, communication, or frequent changes**. Sales, journalism, or athletics suit your boundless energy. Strive for commitment and follow-through in your projects.",
        compat: "Tiger, Dog, and Goat."
    },
    "Goat": {
        desc: "Goats are gentle, artistic, and kind-hearted. They are often shy but deeply compassionate, thriving in peaceful and nurturing environments.",
        path: "Your best path involves **creativity, design, or social work**. Ensure financial stability by being more decisive and less dependent on others for direction.",
        compat: "Rabbit, Pig, and Horse."
    },
    "Monkey": {
        desc: "Monkeys are sharp, curious, and playful. They are intelligent quick learners, masters of pranks, and able to solve complex problems with ease.",
        path: "Utilize your **versatility and intellectual agility** in engineering, media, or complex problem-solving roles. Maintain focus and avoid becoming overly manipulative.",
        compat: "Rat, Dragon, and Snake."
    },
    "Rooster": {
        desc: "Roosters are observant, hardworking, and courageous. They are deeply confident, enjoy being noticed, and are known for their meticulously organized lives.",
        path: "Your destiny is found in **precision, organization, and public service**. Careers in military, teaching, or accountancy align with your nature. Avoid being overly critical of others.",
        compat: "Ox, Snake, and Dragon."
    },
    "Dog": {
        desc: "Dogs are loyal, honest, and reliable. They value justice and are devoted friends. Their moral compass is strong, making them trusted companions.",
        path: "Seek careers that value **loyalty, justice, and community service** like law enforcement, nursing, or teaching. Practice self-care and avoid excessive worry or pessimism.",
        compat: "Tiger, Horse, and Rabbit."
    },
    "Pig": {
        desc: "Pigs are compassionate, generous, and diligent. They enjoy life and are generally easygoing, often attracting wealth and good fortune due to their kind nature.",
        path: "A fulfilling life comes from **philanthropy, culinary arts, or humanitarian efforts**. Use your optimism to lift others. Be careful not to be too naive or overly indulgent.",
        compat: "Rabbit, Goat, and Tiger."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const shioForm = document.getElementById('shio-form');
    const shioSelect = document.getElementById('shio-select');
    const fortuneResult = document.getElementById('fortune-result');
    const resultShio = document.getElementById('result-shio');
    const resultDesc = document.getElementById('result-desc');
    const resultPath = document.getElementById('result-path');
    const resultCompat = document.getElementById('result-compat');
    const resetButton = document.getElementById('reset-button');
    const mobileButton = document.getElementById('look-now-mobile');

    /**
     * Function to generate and display the fortune
     * @param {string} shio The selected Chinese Zodiac sign (e.g., "Rat")
     */
    const showFortune = (shio) => {
        const data = shioData[shio];
        
        // Update content
        resultShio.textContent = `Your Sign: The Noble ${shio}`;
        resultDesc.textContent = data.desc;
        resultPath.textContent = data.path;
        resultCompat.textContent = data.compat;

        // Show result box with animation
        fortuneResult.classList.remove('hidden');
        
        // Scroll to the result section
        fortuneResult.scrollIntoView({ behavior: 'smooth' });
    };

    // --- Event Listeners ---

    // 1. Form Submission (Desktop/Regular Flow)
    shioForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const selectedShio = shioSelect.value;
        if (selectedShio) {
            showFortune(selectedShio);
        } else {
            alert("Please select your Zodiac Sign (Shio) to proceed.");
        }
    });

    // 2. Reset Button
    resetButton.addEventListener('click', () => {
        // Hide result and reset form
        fortuneResult.classList.add('hidden');
        shioSelect.value = "";
        
        // Scroll back to the top of the form
        shioForm.scrollIntoView({ behavior: 'smooth' });
    });

    // 3. Mobile Fixed Button ("LOOK NOW")
    mobileButton.addEventListener('click', () => {
        const selectedShio = shioSelect.value;
        if (selectedShio) {
            // If shio is selected, show the fortune
            showFortune(selectedShio);
        } else {
            // If no shio is selected, scroll to the selection form
            shioForm.scrollIntoView({ behavior: 'smooth' });
            alert("Please select your Zodiac Sign (Shio) before clicking LOOK NOW.");
        }
    });

    // Optional: Auto-select and show on page load if a Shio is set (e.g., from a URL parameter)
    // For this basic application, we keep it simple, but this is where you'd add complex state management.
});