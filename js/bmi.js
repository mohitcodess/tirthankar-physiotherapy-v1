document.addEventListener('DOMContentLoaded', () => {
    const heightInput = document.getElementById('bmi-height');
    const weightInput = document.getElementById('bmi-weight');
    const calculateBtn = document.getElementById('calculate-bmi-btn');
    const resultContainer = document.getElementById('bmi-result-container');
    
    const bmiValueEl = document.getElementById('bmi-value');
    const bmiCategoryEl = document.getElementById('bmi-category');
    const bmiAdviceEl = document.getElementById('bmi-advice');
    const bmiIndicatorEl = document.getElementById('bmi-indicator');

    if (calculateBtn) {
        calculateBtn.addEventListener('click', (e) => {
            e.preventDefault();

            const height = parseFloat(heightInput.value);
            const weight = parseFloat(weightInput.value);

            // Validation
            if (isNaN(height) || height <= 50 || height >= 250) {
                alert("Please enter a valid height between 50 cm and 250 cm.");
                return;
            }
            if (isNaN(weight) || weight <= 10 || weight >= 300) {
                alert("Please enter a valid weight between 10 kg and 300 kg.");
                return;
            }

            // Calculate BMI (height is in cm, convert to meters)
            const heightInMeters = height / 100;
            const bmi = weight / (heightInMeters * heightInMeters);
            const bmiRounded = bmi.toFixed(1);

            // Determine category and advice
            let category = '';
            let advice = '';
            let indicatorClass = '';
            let indicatorPos = 0; // percentage position for a visual gauge

            if (bmi < 18.5) {
                category = "Underweight";
                advice = "We recommend focusing on core strengthening, muscle-building nutrition, and gentle flexibility exercises. A physiotherapist can help design a safe weight-gain and strength program.";
                indicatorClass = 'bg-sky-500';
                indicatorPos = Math.min(Math.max((bmi - 10) / 8.5 * 25, 0), 25); // Map to 0-25%
            } else if (bmi >= 18.5 && bmi < 25) {
                category = "Healthy Weight";
                advice = "Great job! Keep maintaining your health by combining aerobic activity, moderate strength training, and daily stretches to maintain joint flexibility and alignment.";
                indicatorClass = 'bg-green-500';
                indicatorPos = 25 + ((bmi - 18.5) / 6.5 * 25); // Map to 25-50%
            } else if (bmi >= 25 && bmi < 30) {
                category = "Overweight";
                advice = "Focus on low-impact activities like swimming, cycling, or walking to protect your knees and hips. Strength and core training will help stabilize joints and assist weight management.";
                indicatorClass = 'bg-amber-500';
                indicatorPos = 50 + ((bmi - 25) / 5 * 25); // Map to 50-75%
            } else {
                category = "Obese";
                advice = "To avoid excess stress on knees, spine, and ankles, we advise consulting Dr. Samarpan Jain for a custom low-impact physical therapy program tailored to safely build durability.";
                indicatorClass = 'bg-rose-500';
                indicatorPos = Math.min(75 + ((bmi - 30) / 10 * 25), 100); // Map to 75-100%
            }

            // Populate Results
            bmiValueEl.textContent = bmiRounded;
            bmiCategoryEl.textContent = category;
            bmiAdviceEl.textContent = advice;

            // Remove previous indicator classes and apply new
            bmiIndicatorEl.className = `absolute h-4 w-4 rounded-full border-2 border-white shadow -top-1 transition-all duration-500 ${indicatorClass}`;
            bmiIndicatorEl.style.left = `calc(${indicatorPos}% - 8px)`;

            // Reveal Results Container
            if (resultContainer) {
                resultContainer.classList.remove('hidden', 'opacity-0');
                // Scroll slightly to make sure results are fully visible on smaller screens
                setTimeout(() => {
                    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            }
        });
    }
});
