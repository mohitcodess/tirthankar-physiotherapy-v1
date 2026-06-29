const exercises = [
    // NECK
    {
        id: "neck-1",
        category: "neck",
        name: "Cervical Retraction (Chin Tucks)",
        duration: "3 mins",
        difficulty: "Easy",
        shortDesc: "Strengthens deep neck flexor muscles and improves forward head posture.",
        reps: "10 repetitions, hold 5 seconds each",
        sets: "2-3 sets",
        instructions: [
            "Sit or stand tall, looking straight ahead with ears directly over your shoulders.",
            "Without tilting your head, slowly pull your chin straight back, as if making a double chin.",
            "Hold the position for 5 seconds.",
            "Relax your chin and return to the starting position."
        ],
        precautions: [
            "Do not look down or up; keep your gaze horizontal.",
            "Avoid forcing the motion if you feel sharp pain in the spine."
        ]
    },
    {
        id: "neck-2",
        category: "neck",
        name: "Upper Trapezius Stretch",
        duration: "2 mins",
        difficulty: "Easy",
        shortDesc: "Releases tension in the upper neck and tops of the shoulders.",
        reps: "Hold for 20-30 seconds, 3 times per side",
        sets: "1 set each side",
        instructions: [
            "Sit upright. Place one hand behind your lower back.",
            "With your opposite hand, gently guide your head sideways, bringing your ear toward your shoulder.",
            "Apply light pressure until you feel a comfortable stretch in the side of your neck.",
            "Hold, breathe deeply, and repeat on the other side."
        ],
        precautions: [
            "Do not pull your head forcefully. The stretch should be gentle.",
            "Keep your shoulders down and relaxed."
        ]
    },
    // SHOULDER
    {
        id: "shoulder-1",
        category: "shoulder",
        name: "Pendulum Swing",
        duration: "4 mins",
        difficulty: "Easy",
        shortDesc: "Excellent for early frozen shoulder recovery. Relieves joint pressure.",
        reps: "1 minute clockwise/counterclockwise, 2 times",
        sets: "2 sets",
        instructions: [
            "Lean forward and support your non-injured arm on a table or chair.",
            "Let your injured arm hang straight down toward the floor.",
            "Use the momentum of your body (not your shoulder muscles) to gently swing the arm in circles.",
            "Swing in small circles clockwise, then counterclockwise, then front-to-back and side-to-side."
        ],
        precautions: [
            "Do not actively use your shoulder muscles to lift the arm.",
            "Keep the circles small and pain-free."
        ]
    },
    {
        id: "shoulder-2",
        category: "shoulder",
        name: "Scapular Squeezes (Shoulder Blades)",
        duration: "3 mins",
        difficulty: "Easy",
        shortDesc: "Strengthens upper back muscles and stabilizes the shoulder blades.",
        reps: "10 repetitions, hold 5 seconds each",
        sets: "3 sets",
        instructions: [
            "Stand or sit tall with arms at your sides.",
            "Gently pull your shoulders down and squeeze your shoulder blades together behind you.",
            "Imagine pinching a pen between your shoulder blades.",
            "Hold for 5 seconds, then slowly release."
        ],
        precautions: [
            "Do not shrug your shoulders upward towards your ears.",
            "Keep breathing normally; do not hold your breath."
        ]
    },
    // BACK
    {
        id: "back-1",
        category: "back",
        name: "Prone Cobra (Back Extension)",
        duration: "3 mins",
        difficulty: "Medium",
        shortDesc: "Strengthens the lower/middle back extensors and improves spinal posture.",
        reps: "10 repetitions, hold 3-5 seconds",
        sets: "3 sets",
        instructions: [
            "Lie face down on a comfortable mat with your arms by your sides.",
            "Gently squeeze your shoulder blades and lift your head, chest, and arms off the floor.",
            "Keep your chin tucked, looking down at the mat to avoid neck strain.",
            "Hold the position for 3-5 seconds, then slowly lower back down."
        ],
        precautions: [
            "Do not arch your back excessively or hyperextend your neck.",
            "If this causes pinch-like pain in your lower back, lower the height of your lift."
        ]
    },
    {
        id: "back-2",
        category: "back",
        name: "Bird-Dog Stability",
        duration: "4 mins",
        difficulty: "Medium",
        shortDesc: "Builds core strength, improves balance, and stabilizes the lumbar spine.",
        reps: "10 repetitions per side (alternating)",
        sets: "3 sets",
        instructions: [
            "Start on your hands and knees in a tabletop position, spine neutral.",
            "Slowly extend your right arm straight forward and your left leg straight back.",
            "Keep your hips square to the ground and your core engaged (no saggy back).",
            "Hold for 3 seconds, then return to tabletop and repeat with the opposite arm and leg."
        ],
        precautions: [
            "Do not allow your lower back to sag or your hips to rotate.",
            "Focus on lengthening rather than lifting high."
        ]
    },
    // KNEE
    {
        id: "knee-1",
        category: "knee",
        name: "Quad Sets (Isometric Quadriceps)",
        duration: "3 mins",
        difficulty: "Easy",
        shortDesc: "Activates the quadriceps muscle to support and stabilize the knee joint.",
        reps: "10 repetitions, hold 6 seconds",
        sets: "3 sets",
        instructions: [
            "Sit on a flat surface with your legs extended forward.",
            "Place a small rolled-up towel under your knee.",
            "Tighten your thigh muscle (quadriceps) by pushing the back of your knee firmly down into the towel.",
            "Flex your foot towards your body.",
            "Hold for 6 seconds, then rest for 2 seconds before repeating."
        ],
        precautions: [
            "Ensure the movement comes from squeezing the thigh, not pushing with the heel.",
            "Avoid holding your breath."
        ]
    },
    {
        id: "knee-2",
        category: "knee",
        name: "Straight Leg Raises (SLR)",
        duration: "4 mins",
        difficulty: "Medium",
        shortDesc: "Strengthens the front of your thigh without bending or straining the knee joint.",
        reps: "10 repetitions per side",
        sets: "3 sets",
        instructions: [
            "Lie on your back on a flat surface. Bend one knee and place the foot flat on the ground.",
            "Keep your other leg straight. Flex the toes of your straight leg up towards you and tighten the thigh muscle.",
            "Slowly raise the straight leg up to the height of the bent knee (about 12 inches).",
            "Hold for 2 seconds, then slowly lower the leg back down."
        ],
        precautions: [
            "Keep your lower back flat against the floor.",
            "Do not lift the leg higher than the opposite knee, as this transfers load to the back."
        ]
    }
];

const stretches = [
    { name: "Chin Tucks", duration: "2 minutes", benefits: "Strengthens deep neck flexors, corrects forward head posture, and relieves upper neck strain." },
    { name: "Cat-Cow Stretch", duration: "3 minutes", benefits: "Improves spinal flexibility, relieves lower back tension, and relaxes neck and shoulder muscles." },
    { name: "Doorway Chest Stretch", duration: "2 minutes", benefits: "Opens tight chest muscles, pulls shoulders back, and counters hunched screen-time posture." },
    { name: "Seated Hamstring Stretch", duration: "3 minutes", benefits: "Lengthens tight hamstrings, reduces load on the lower back, and improves lower body flexibility." },
    { name: "Child’s Pose Stretch", duration: "2 minutes", benefits: "Gently stretches lower back, hips, thighs, and ankles while relieving skeletal tension." },
    { name: "Standing Calf Stretch", duration: "2 minutes", benefits: "Elongates gastrocnemius muscles, helping alleviate heel pain and plantar fasciitis." }
];

document.addEventListener('DOMContentLoaded', () => {
    // A. EXERCISE LIBRARY TAB FILTERING & RENDERING
    const libraryContainer = document.getElementById('exercise-library-container');
    const tabButtons = document.querySelectorAll('.exercise-tab-btn');

    const renderExercises = (category) => {
        if (!libraryContainer) return;
        libraryContainer.innerHTML = '';

        const filtered = category === 'all' 
            ? exercises 
            : exercises.filter(ex => ex.category === category);

        filtered.forEach(ex => {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-2xl shadow-sm border border-slate-100 p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex flex-col justify-between';
            
            // Map category names to pretty tags
            let categoryLabel = ex.category.charAt(0).toUpperCase() + ex.category.slice(1);
            let diffColor = ex.difficulty === 'Easy' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700';

            card.innerHTML = `
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="px-2.5 py-1 text-xs font-medium text-teal-700 bg-teal-50 rounded-full">${categoryLabel}</span>
                        <span class="px-2.5 py-1 text-xs font-medium rounded-full ${diffColor}">${ex.difficulty}</span>
                    </div>
                    <h4 class="text-lg font-bold text-slate-800 mb-2">${ex.name}</h4>
                    <p class="text-slate-600 text-sm mb-4 leading-relaxed">${ex.shortDesc}</p>
                </div>
                <div class="flex items-center justify-between border-t border-slate-50 pt-4 mt-2">
                    <span class="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        ${ex.duration}
                    </span>
                    <button class="start-exercise-btn text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-1" data-id="${ex.id}">
                        Start Exercise
                        <svg class="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </button>
                </div>
            `;
            libraryContainer.appendChild(card);
        });

        // Re-attach listeners to newly created buttons
        const startBtns = libraryContainer.querySelectorAll('.start-exercise-btn');
        startBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const exId = btn.getAttribute('data-id');
                const exData = exercises.find(e => e.id === exId);
                if (exData) openExerciseModal(exData);
            });
        });
    };

    // Tab switcher
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('bg-teal-700', 'text-white'));
            tabButtons.forEach(b => b.classList.add('bg-slate-100', 'text-slate-600', 'hover:bg-slate-200'));
            
            btn.classList.add('bg-teal-700', 'text-white');
            btn.classList.remove('bg-slate-100', 'text-slate-600', 'hover:bg-slate-200');

            const category = btn.getAttribute('data-category');
            renderExercises(category);
        });
    });

    // Render initially
    renderExercises('all');

    // B. EXERCISE MODAL LOGIC
    const modal = document.getElementById('exercise-modal');
    const modalTitle = document.getElementById('ex-modal-title');
    const modalReps = document.getElementById('ex-modal-reps');
    const modalSets = document.getElementById('ex-modal-sets');
    const modalInstructions = document.getElementById('ex-modal-instructions');
    const modalPrecautions = document.getElementById('ex-modal-precautions');
    const closeModalBtns = document.querySelectorAll('.close-ex-modal');

    const openExerciseModal = (ex) => {
        if (!modal) return;
        modalTitle.textContent = ex.name;
        modalReps.textContent = ex.reps;
        modalSets.textContent = ex.sets;

        // Load instructions
        modalInstructions.innerHTML = '';
        ex.instructions.forEach(step => {
            const li = document.createElement('li');
            li.className = 'text-sm text-slate-700 leading-relaxed';
            li.textContent = step;
            modalInstructions.appendChild(li);
        });

        // Load precautions
        modalPrecautions.innerHTML = '';
        ex.precautions.forEach(prec => {
            const li = document.createElement('li');
            li.className = 'text-sm text-slate-700 leading-relaxed';
            li.textContent = prec;
            modalPrecautions.appendChild(li);
        });

        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.firstElementChild.classList.remove('scale-95', 'opacity-0');
        }, 10);
    };

    const closeExerciseModal = () => {
        if (modal) {
            modal.classList.add('opacity-0');
            modal.firstElementChild.classList.add('scale-95', 'opacity-0');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    };

    closeModalBtns.forEach(btn => btn.addEventListener('click', closeExerciseModal));

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeExerciseModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeExerciseModal();
        }
    });

    // C. DAILY STRETCH GENERATOR LOGIC
    const stretchBtn = document.getElementById('generate-stretch-btn');
    const stretchCard = document.getElementById('stretch-card');
    const stretchName = document.getElementById('stretch-name');
    const stretchDuration = document.getElementById('stretch-duration');
    const stretchBenefits = document.getElementById('stretch-benefits');

    if (stretchBtn) {
        stretchBtn.addEventListener('click', () => {
            // Pick a random stretch
            const randomIndex = Math.floor(Math.random() * stretches.length);
            const stretch = stretches[randomIndex];

            // Animate card content transition
            if (stretchCard) {
                stretchCard.classList.add('opacity-0', 'scale-95');
                setTimeout(() => {
                    stretchName.textContent = stretch.name;
                    stretchDuration.textContent = stretch.duration;
                    stretchBenefits.textContent = stretch.benefits;

                    stretchCard.classList.remove('opacity-0', 'scale-95');
                }, 200);
            }
        });
    }
});
