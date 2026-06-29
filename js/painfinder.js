const regionData = {
    head: {
        title: "Head & Jaw",
        symptoms: [
            {
                text: "Dull, squeezing pain around the forehead or temples",
                issue: "Tension Headache",
                recommendation: "Tension headaches are often caused by poor cervical posture and muscle strain. A neck alignment and postural assessment is recommended."
            },
            {
                text: "Pain radiating from the neck to the back of the head",
                issue: "Cervicogenic Headache",
                recommendation: "Cervicogenic headaches originate from dysfunctions in the upper cervical joints and muscles. Targeted spinal mobilization can alleviate this pain."
            },
            {
                text: "Clicking sound in the jaw or pain when chewing",
                issue: "TMJ Joint Dysfunction",
                recommendation: "Temporomandibular Joint (TMJ) issues respond well to manual release of masseter muscles and jaw alignment correction exercises."
            }
        ]
    },
    neck: {
        title: "Neck",
        symptoms: [
            {
                text: "Sharp pinch or muscle spasm when turning your head",
                issue: "Cervical Muscle Spasm / Strain",
                recommendation: "Acute neck strain benefits from soft tissue release, heat therapy, and gentle passive stretching to regain neck mobility."
            },
            {
                text: "Chronic stiffness, especially in the morning",
                issue: "Cervical Spondylosis",
                recommendation: "Age-related neck stiffness requires active range-of-motion exercises, postural corrections, and traction to decrease joint compression."
            },
            {
                text: "Shooting pain or tingling radiating down your arm",
                issue: "Cervical Radiculopathy",
                recommendation: "Nerve pinch in the neck requires cervical decompression exercises and neural glides to relieve compression on the nerve root."
            }
        ]
    },
    shoulder: {
        title: "Shoulder",
        symptoms: [
            {
                text: "Severe stiffness, unable to lift arm forward or sideways",
                issue: "Frozen Shoulder (Adhesive Capsulitis)",
                recommendation: "Frozen shoulder requires progressive passive and active mobilization along with deep heating modalities to break capsule adhesions."
            },
            {
                text: "Pain when lifting arm sideways, especially above shoulder height",
                issue: "Shoulder Impingement / Tendonitis",
                recommendation: "Rotator cuff tendonitis is managed by strengthening the scapular stabilizers and correcting overhead posture to open joint space."
            },
            {
                text: "Sharp, clicking pain after a sudden heavy lift or fall",
                issue: "Rotator Cuff Strain / Tear",
                recommendation: "Rotator cuff tears require targeted loading exercises to restore shoulder stability. A check-up is advised to rule out a complete tear."
            }
        ]
    },
    elbow: {
        title: "Elbow",
        symptoms: [
            {
                text: "Pain on the outer elbow when gripping objects or twisting",
                issue: "Tennis Elbow (Lateral Epicondylitis)",
                recommendation: "Tennis elbow responds to forearm eccentric strengthening, tendon friction massage, and bracing to protect the extensor tendon origin."
            },
            {
                text: "Pain on the inner elbow when flexing the wrist",
                issue: "Golfer's Elbow (Medial Epicondylitis)",
                recommendation: "Golfer's elbow is treated with wrist flexor stretches, gradual eccentric reload, and active soft tissue release."
            },
            {
                text: "Fluid-filled swelling or heat on the tip of the elbow joint",
                issue: "Olecranon Bursitis",
                recommendation: "Bursitis benefits from compression, anti-inflammatory protocols, and avoiding direct pressure on the joint tip."
            }
        ]
    },
    wrist: {
        title: "Wrist & Hand",
        symptoms: [
            {
                text: "Numbness, tingling, or weakness in thumb and index fingers",
                issue: "Carpal Tunnel Syndrome",
                recommendation: "Carpal tunnel syndrome requires median nerve gliding, wrist splinting guidance, and manual therapy to open the carpal canal."
            },
            {
                text: "Aching pain along the wrist after typing or repetitive tasks",
                issue: "Repetitive Strain Injury (RSI)",
                recommendation: "Repetitive strains require ergonomic wrist rest adjustments, stretching breaks, and targeted wrist stabilizer exercises."
            },
            {
                text: "Pain near the base of the thumb when twisting the wrist",
                issue: "De Quervain's Tenosynovitis",
                recommendation: "Thumb tendon inflammation benefits from thumb-spica splinting support, ice therapy, and gentle tendon glides."
            }
        ]
    },
    back: {
        title: "Back & Spine",
        symptoms: [
            {
                text: "Sharp pain that shoots down the back of your leg",
                issue: "Sciatica (Nerve Compression)",
                recommendation: "Sciatic pain requires lower back decompression, piriformis stretching, and neural mobilizing to release nerve entrapments."
            },
            {
                text: "Sudden sharp pain after bending or lifting, hard to stand straight",
                issue: "Herniated Disc / Lumbar Strain",
                recommendation: "Herniated discs respond well to McKenzie extension exercises, core stabilization, and avoiding heavy forward flexion."
            },
            {
                text: "Dull ache and stiffness that increases with long sitting",
                issue: "Postural Back Strain / Muscle Fatigue",
                recommendation: "Muscular fatigue requires core strengthening (Pilates-based), thoracic mobilization, and frequent posture shifting."
            }
        ]
    },
    hip: {
        title: "Hip",
        symptoms: [
            {
                text: "Stiffness and deep pain in the groin during walking",
                issue: "Hip Osteoarthritis",
                recommendation: "Hip arthritis is managed by strengthening the surrounding gluteal muscles and low-impact movements to lubricate the joint."
            },
            {
                text: "Pain on the outside of the hip, especially when lying down on it",
                issue: "Trochanteric Bursitis",
                recommendation: "Bursitis responds to IT band stretching, gluteus medius strengthening, and temporary avoidance of side sleeping on the painful hip."
            },
            {
                text: "Deep ache in the buttock that radiates down the leg",
                issue: "Piriformis Syndrome",
                recommendation: "Spasms in the piriformis muscle benefit from direct manual release, trigger point therapy, and deep glute stretches."
            }
        ]
    },
    knee: {
        title: "Knee",
        symptoms: [
            {
                text: "Grinding sound and deep ache after walking or climbing stairs",
                issue: "Knee Osteoarthritis",
                recommendation: "Knee arthritis is managed by building quadriceps and hamstring strength to reduce weight-bearing load on the cartilage."
            },
            {
                text: "Knee popped or gave way during a twist or sports contact",
                issue: "Ligament Tear (ACL/MCL)",
                recommendation: "Ligament strains require joint stability training, proprioception balance drills, and open-chain muscle work. Consult is advised."
            },
            {
                text: "Dull pain around or under the kneecap after sitting with knees bent",
                issue: "Runner's Knee (Patellofemoral Pain)",
                recommendation: "Patellar malalignment is corrected by building vastus medialis strength, hip abduction, and foam rolling tight quads/IT bands."
            }
        ]
    },
    ankle: {
        title: "Ankle & Foot",
        symptoms: [
            {
                text: "Sharp heel pain during the first steps in the morning",
                issue: "Plantar Fasciitis",
                recommendation: "Plantar fasciitis is managed with calf stretching, plantar fascia rolling, night splint guidance, and shockwave/ultrasound therapy."
            },
            {
                text: "Swelling, pain, and bruising after twisting the foot",
                issue: "Ankle Ligament Sprain",
                recommendation: "Ankle sprains require early RICE protocol, followed by joint mobilization and balance training to prevent chronic instability."
            },
            {
                text: "Pain at the back of the ankle or heel during heel raises",
                issue: "Achilles Tendonitis",
                recommendation: "Achilles tendon issues respond well to eccentric heel drops, calf muscle release, and temporary heel lift inserts."
            }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('pain-finder-modal');
    const wizardContainer = document.getElementById('pf-wizard-container');
    const closeModalBtns = document.querySelectorAll('.close-pf-modal');

    let currentRegion = null;
    let selectedSymptom = null;
    let selectedDuration = null;
    let currentStep = 1;

    // Open Modal and start wizard
    const bodyHotspots = document.querySelectorAll('.svg-hotspot');
    bodyHotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const region = hotspot.getAttribute('data-region');
            const data = regionData[region];

            if (data && modal && wizardContainer) {
                currentRegion = region;
                currentStep = 1;
                selectedSymptom = null;
                selectedDuration = null;

                renderStep();

                modal.classList.remove('hidden');
                setTimeout(() => {
                    modal.classList.remove('opacity-0');
                    modal.firstElementChild.classList.remove('scale-95', 'opacity-0');
                }, 10);
            }
        });
    });

    // Close Modal
    const closeModal = () => {
        if (modal) {
            modal.classList.add('opacity-0');
            modal.firstElementChild.classList.add('scale-95', 'opacity-0');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    };

    closeModalBtns.forEach(btn => btn.addEventListener('click', closeModal));

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Render Wizard steps dynamically
    const renderStep = () => {
        if (!wizardContainer || !currentRegion) return;
        const region = regionData[currentRegion];

        wizardContainer.innerHTML = '';

        if (currentStep === 1) {
            // STEP 1: SYMPTOM QUESTION
            const stepEl = document.createElement('div');
            stepEl.className = 'space-y-5 animate-fade-in';

            stepEl.innerHTML = `
                <div>
                    <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Step 1 of 3</span>
                    <h3 class="text-xl font-bold text-slate-900 font-heading">Describe your ${region.title} pain:</h3>
                </div>
                <div class="flex flex-col gap-3">
                    ${region.symptoms.map((symptom, idx) => `
                        <button class="symptom-choice-btn text-left p-4 rounded-2xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/30 transition-all text-slate-700 text-sm font-medium focus:outline-none flex justify-between items-center group" data-index="${idx}">
                            <span class="max-w-[90%] leading-relaxed">${symptom.text}</span>
                            <svg class="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors shrink-0 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                    `).join('')}
                </div>
            `;

            // Footer control inside the step
            const footerEl = document.createElement('div');
            footerEl.className = 'flex justify-end gap-3 border-t border-slate-100 pt-6 mt-8';
            footerEl.innerHTML = `
                <button class="pf-cancel-btn bg-white border border-slate-200 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    Cancel
                </button>
            `;

            wizardContainer.appendChild(stepEl);
            wizardContainer.appendChild(footerEl);

            // Add events to choice buttons
            const choices = wizardContainer.querySelectorAll('.symptom-choice-btn');
            choices.forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-index'));
                    selectedSymptom = region.symptoms[idx];
                    currentStep = 2;
                    renderStep();
                });
            });

            // Add events to cancel button
            wizardContainer.querySelector('.pf-cancel-btn').addEventListener('click', closeModal);

        } else if (currentStep === 2) {
            // STEP 2: DURATION QUESTION
            const stepEl = document.createElement('div');
            stepEl.className = 'space-y-5 animate-fade-in';

            stepEl.innerHTML = `
                <div>
                    <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Step 2 of 3</span>
                    <h3 class="text-xl font-bold text-slate-900 font-heading">How long has this pain been present?</h3>
                </div>
                <div class="flex flex-col gap-3">
                    <button class="duration-choice-btn text-left p-4 rounded-2xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/30 transition-all text-slate-700 text-sm font-medium focus:outline-none flex justify-between items-center group" data-duration="Acute">
                        <div class="flex flex-col">
                            <span class="font-bold text-slate-800">Acute (Under 2 weeks)</span>
                            <span class="text-xs text-slate-400 mt-1">Sudden onset, initial inflammation phase.</span>
                        </div>
                        <svg class="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors shrink-0 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </button>
                    <button class="duration-choice-btn text-left p-4 rounded-2xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/30 transition-all text-slate-700 text-sm font-medium focus:outline-none flex justify-between items-center group" data-duration="Subacute">
                        <div class="flex flex-col">
                            <span class="font-bold text-slate-800">Subacute (2 to 6 weeks)</span>
                            <span class="text-xs text-slate-400 mt-1">Inflammation settling, tissues healing.</span>
                        </div>
                        <svg class="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors shrink-0 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </button>
                    <button class="duration-choice-btn text-left p-4 rounded-2xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/30 transition-all text-slate-700 text-sm font-medium focus:outline-none flex justify-between items-center group" data-duration="Chronic">
                        <div class="flex flex-col">
                            <span class="font-bold text-slate-800">Chronic (More than 6 weeks)</span>
                            <span class="text-xs text-slate-400 mt-1">Persistent pain, potential tissue compensation.</span>
                        </div>
                        <svg class="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors shrink-0 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </button>
                </div>
            `;

            // Footer with Back button
            const footerEl = document.createElement('div');
            footerEl.className = 'flex justify-between items-center border-t border-slate-100 pt-6 mt-8';
            footerEl.innerHTML = `
                <button class="pf-back-btn text-teal-600 hover:text-teal-700 text-sm font-bold flex items-center gap-1">
                    ← Back
                </button>
                <button class="pf-cancel-btn bg-white border border-slate-200 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    Cancel
                </button>
            `;

            wizardContainer.appendChild(stepEl);
            wizardContainer.appendChild(footerEl);

            // Add events to choices
            const choices = wizardContainer.querySelectorAll('.duration-choice-btn');
            choices.forEach(btn => {
                btn.addEventListener('click', () => {
                    selectedDuration = btn.getAttribute('data-duration');
                    currentStep = 3;
                    renderStep();
                });
            });

            // Back button event
            wizardContainer.querySelector('.pf-back-btn').addEventListener('click', () => {
                currentStep = 1;
                renderStep();
            });

            // Cancel button event
            wizardContainer.querySelector('.pf-cancel-btn').addEventListener('click', closeModal);

        } else if (currentStep === 3) {
            // STEP 3: SUMMARY & RECOMMENDATION DECISION TREE
            const stepEl = document.createElement('div');
            stepEl.className = 'space-y-5 animate-fade-in';

            // Fabricate duration description
            let durationAdvice = '';
            if (selectedDuration === 'Acute') {
                durationAdvice = "Since your pain is in the acute stage (under 2 weeks), we focus on reducing initial inflammation. Protect the joint, apply light cold packs (10-15 minutes), and avoid loaded movements.";
            } else if (selectedDuration === 'Subacute') {
                durationAdvice = "In this subacute window (2-6 weeks), active inflammation is calming down. This is the optimal time to safely restore mobility and reactivate dormant stabilizing muscles.";
            } else {
                durationAdvice = "Your pain has entered the chronic stage (6+ weeks), indicating mechanical compensations or scar tissue. We must address deep alignment and structural core/joint strengthening.";
            }

            stepEl.innerHTML = `
                <div>
                    <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Assessment Result</span>
                    <h3 class="text-xl font-bold text-slate-900 font-heading">Diagnostic Summary</h3>
                </div>
                
                <div class="space-y-4">
                    <!-- Path Detail -->
                    <div class="text-xs font-semibold text-slate-400 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100 flex items-center flex-wrap gap-1.5">
                        <span>${region.title}</span>
                        <span>➔</span>
                        <span>${selectedSymptom.issue}</span>
                        <span>➔</span>
                        <span>${selectedDuration}</span>
                    </div>

                    <!-- Indicated Issue -->
                    <div class="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl">
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Indicated Pathology</span>
                        <h4 class="text-base font-bold text-slate-800 font-heading">${selectedSymptom.issue}</h4>
                        <p class="text-slate-500 text-xs mt-1.5 leading-relaxed">${selectedSymptom.recommendation}</p>
                    </div>

                    <!-- Clinical Timeline Advice -->
                    <div class="bg-teal-50/50 border border-teal-100/50 p-4.5 rounded-2xl">
                        <span class="text-[10px] font-bold text-teal-800 uppercase tracking-wider block mb-1">Duration Strategy (${selectedDuration})</span>
                        <p class="text-teal-700 text-xs sm:text-sm leading-relaxed">${durationAdvice}</p>
                    </div>
                </div>
            `;

            // Footer with Restart and Book Appointment
            const footerEl = document.createElement('div');
            footerEl.className = 'flex justify-between items-center border-t border-slate-100 pt-6 mt-8 gap-3';
            footerEl.innerHTML = `
                <button class="pf-restart-btn text-teal-600 hover:text-teal-700 text-sm font-bold flex items-center gap-1.5">
                    🔄 Restart
                </button>
                <div class="flex gap-3">
                    <button class="pf-cancel-btn bg-white border border-slate-200 text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                        Close
                    </button>
                    <button id="pf-wizard-book-btn" class="bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors">
                        Book Assessment
                    </button>
                </div>
            `;

            wizardContainer.appendChild(stepEl);
            wizardContainer.appendChild(footerEl);

            // Restart button event
            wizardContainer.querySelector('.pf-restart-btn').addEventListener('click', () => {
                currentStep = 1;
                selectedSymptom = null;
                selectedDuration = null;
                renderStep();
            });

            // Cancel button event
            wizardContainer.querySelector('.pf-cancel-btn').addEventListener('click', closeModal);

            // Book Appointment button event
            const wizardBookBtn = wizardContainer.querySelector('#pf-wizard-book-btn');
            if (wizardBookBtn) {
                wizardBookBtn.addEventListener('click', () => {
                    closeModal();

                    // Pre-fill booking form select option
                    const treatmentSelect = document.getElementById('book-treatment');
                    if (treatmentSelect) {
                        // Map region to form option
                        let optionVal = "General Consultation";
                        if (currentRegion === 'neck') optionVal = "Neck Pain";
                        else if (currentRegion === 'back') optionVal = "Back Pain";
                        else if (currentRegion === 'knee') optionVal = "Knee Pain";
                        else if (currentRegion === 'shoulder') optionVal = "Shoulder Pain";
                        else if (currentRegion === 'elbow') optionVal = "Sports Rehab";
                        else if (currentRegion === 'wrist') optionVal = "General Consultation";

                        treatmentSelect.value = optionVal;
                    }

                    // Scroll to booking form
                    setTimeout(() => {
                        const contactSection = document.getElementById('contact');
                        if (contactSection) {
                            contactSection.scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 250);
                });
            }
        }
    };
});
