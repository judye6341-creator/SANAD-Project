
const chronicDiseases = {
    "diabetes": {
        name: "Type 1 Diabetes",
        instructionSection: "instructions-diabetes",
        color: "#ff6b6b",
        icon: "fas fa-syringe",
        description: "Insulin-dependent diabetes",
        instructions: {
            conscious: {
                low: [
                    "Ask patient if they can swallow safely",
                    "Give 15-20g of Juice",
                    "Wait 15 minutes, then recheck blood sugar",
                    "Repeat if blood sugar remains below 70 mg/dL"
                ],
                high: [
                    "Check for ketones if possible",
                    "If ketones present, seek immediate medical help",
                    "Encourage water if patient can drink safely",
                    "Do NOT give insulin unless directed"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services",
                    "Check airway, breathing, and circulation",
                    "Check for medical alert jewelry",
                    "If trained, administer glucagon if available"
                ],
                dont: [
                    "Do NOT give anything by mouth",
                    "Do NOT administer insulin",
                    "Do NOT attempt to check blood sugar if it causes delay"
                ]
            }
        }
    },
    "hypertension": {
        name: "Hypertension",
        instructionSection: "instructions-hypertension",
        color: "#4d96ff",
        icon: "fas fa-heartbeat",
        description: "Chronic high blood pressure",
        instructions: {
            conscious: {
                crisis: [
                    "Have patient sit or lie down",
                    "Check blood pressure if possible",
                    "Do NOT give any medication unless prescribed",
                    "Monitor for symptoms of stroke or heart attack"
                ],
                normal: [
                    "Keep patient calm and relaxed",
                    "Monitor breathing and pulse",
                    "Seek medical advice if symptoms worsen"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services immediately",
                    "Check airway, breathing, and circulation",
                    "Place patient in recovery position",
                    "Monitor vital signs until help arrives"
                ],
                dont: [
                    "Do NOT give any medication",
                    "Do NOT elevate head too much",
                    "Do NOT give anything by mouth",
                    "Do NOT leave patient unattended"
                ]
            }
        }
    },
    "asthma": {
        name: "Asthma",
        instructionSection: "instructions-asthma",
        color: "#6bcf7f",
        icon: "fas fa-lungs",
        description: "Allergic asthma",
        instructions: {
            conscious: {
                mild: [
                    "Help patient use their inhaler",
                    "Have them sit upright",
                    "Loosen tight clothing",
                    "Stay calm and reassure the patient"
                ],
                severe: [
                    "Call emergency services if symptoms worsen",
                    "Use spacer with inhaler if available",
                    "Monitor breathing rate and effort"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services immediately",
                    "Check airway for obstruction",
                    "Begin CPR if not breathing",
                    "30 compressions on the chest and 2 mouth breaths",
                    "Monitor breathing until help arrives"
                ],
                dont: [
                    "Do NOT give anything by mouth",
                    "Do NOT force them to lie down",
                    "Do NOT delay calling for help"
                ]
            }
        }
    },
    "heart": {
        name: "Heart Disease",
        instructionSection: "instructions-heart",
        color: "#ff4757",
        icon: "fas fa-heart",
        description: "Cardiovascular disease",
        instructions: {
            conscious: {
                pain: [
                    "Help patient take prescribed nitroglycerin",
                    "Have them sit or lie down",
                    "Call emergency services",
                    "Monitor pulse and breathing"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services immediately",
                    "Begin CPR if no pulse",
                    "30 compressions on the chest and 2 mouth breaths",
                    "Lie patient on their side",
                    "Monitor breathing until help arrives"
                ],
                dont: [
                    "Do NOT give anything by mouth",
                    "Do NOT leave patient unattended",
                    "Do NOT wait to call for help",
                    "Do NOT give medications unless prescribed"
                ]
            }
        }
    },
    "epilepsy": {
        name: "Epilepsy",
        instructionSection: "instructions-epilepsy",
        color: "#a55eea",
        icon: "fas fa-brain",
        description: "Seizure disorder",
        instructions: {
            seizure: {
                during: [
                    "Move dangerous objects away",
                    "Place something soft under head",
                    "Do NOT restrain the person",
                    "Time the seizure duration"
                ],
                after: [
                    "Turn person onto their side",
                    "Stay with them until fully awake",
                    "Do NOT give anything to drink until fully alert",
                    "Check for injuries",
                    "Monitor pulse and breathing",
                    "Begin CPR if no pulse",
                    "30 compressions on the chest and 2 mouth breaths"
                ]
            },
            emergency: {
                do: [
                    "Call emergency if seizure lasts more than 5 minutes",
                    "Call if a second seizure occurs",
                    "Call if injury occurs during seizure",
                    "Call if breathing difficulty occurs"
                ]
            }
        }
    }
};


let selectedDiseases = [];


document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM loaded - initializing application...');
    
    
    initializeChronicDiseases();
    setupEventListeners();
    loadSavedData();
    setupDashboardNavigation();
    initializeFormData();
    
    
    setTimeout(() => {
        updateDisplayFromForm();
    }, 100);
});


function initializeFormData() {
    console.log('📝 Initializing form data...');
    
    const savedData = localStorage.getItem('emergencyData');
    
    
    const defaultData = {
        'patient-name': 'Jody Fathy El-Atar',
        'patient-age': '17',
        'emergency-phone': '+20 123 456 7890',
        'secondary-contact': '+20 234 567 8901',
        'allergies': 'Penicillin (Anaphylaxis)',
        'blood-type': 'O+',
        'medications': '',
        'doctor-notes': ''
    };

    let data = defaultData;
    
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            data = { ...defaultData, ...parsedData };
            console.log('📂 Loaded saved data:', data);
        } catch (e) {
            console.error('❌ Error parsing saved data:', e);
        }
    }

    
    const formFields = {
        'patient-name': data['patient-name'],
        'patient-age': data['patient-age'],
        'emergency-phone': data['emergency-phone'],
        'secondary-contact': data['secondary-contact'],
        'allergies': data['allergies'],
        'blood-type': data['blood-type'],
        'medications': data['medications']
    };

    for (const [id, value] of Object.entries(formFields)) {
        const element = document.getElementById(id);
        if (element) {
            element.value = value;
        }
    }
}


function updateDisplayFromForm() {
    console.log('🔄 Updating display from form...');
    
    const name = document.getElementById('patient-name').value;
    const age = document.getElementById('patient-age').value;
    const phone = document.getElementById('emergency-phone').value;
    const secondaryPhone = document.getElementById('secondary-contact').value;
    const allergies = document.getElementById('allergies').value;
    const bloodType = document.getElementById('blood-type').value;
    
    console.log('📋 Form values:', { name, age, phone, secondaryPhone, allergies, bloodType });

    
    const nameDisplay = document.getElementById('display-name');
    if (nameDisplay) {
        nameDisplay.textContent = name || 'Jody Fathy El-Atar';
    }

   
    const ageDisplay = document.getElementById('display-age');
    if (ageDisplay) {
        let ageText = age || '17';
        if (!ageText.includes('years') && !ageText.includes('year')) {
            ageText = ageText + ' years old';
        }
        ageDisplay.textContent = ageText;
    }

    
    const phoneDisplay = document.getElementById('display-phone');
    if (phoneDisplay) {
        const phoneValue = phone || '+20 123 456 7890';
        phoneDisplay.innerHTML = `<i class="fas fa-phone"></i> ${phoneValue}`;
        phoneDisplay.href = `tel:${phoneValue.replace(/\s+/g, '')}`;
    }

   
    const allergiesDisplay = document.getElementById('display-allergies');
    if (allergiesDisplay) {
        allergiesDisplay.textContent = allergies || 'Penicillin (Anaphylaxis)';
    }

    
    const bloodTypeDisplay = document.getElementById('display-blood-type');
    if (bloodTypeDisplay) {
        bloodTypeDisplay.textContent = bloodType || 'O+';
    }

    
    const displayContact1 = document.getElementById('display-contact-1');
    if (displayContact1) {
        displayContact1.textContent = phone || '+20 123 456 7890';
    }

    const displayContact2 = document.getElementById('display-contact-2');
    if (displayContact2) {
        displayContact2.textContent = secondaryPhone || '+20 234 567 8901';
    }

    console.log('✅ Display update complete!');
}


function initializeChronicDiseases() {
    const container = document.getElementById('chronic-diseases-container');
    if (!container) {
        console.error('❌ Chronic diseases container not found!');
        return;
    }

    container.innerHTML = '';

    Object.keys(chronicDiseases).forEach(diseaseId => {
        const disease = chronicDiseases[diseaseId];
        
        const diseaseCard = document.createElement('div');
        diseaseCard.className = 'disease-card';
        diseaseCard.dataset.diseaseId = diseaseId;
        
        diseaseCard.innerHTML = `
            <div class="disease-card-inner">
                <div class="disease-icon" style="background: ${disease.color}">
                    <i class="${disease.icon}"></i>
                </div>
                <div class="disease-info">
                    <h4>${disease.name}</h4>
                    <p>${disease.description}</p>
                </div>
                <div class="disease-checkbox">
                    <input type="checkbox" id="disease-${diseaseId}" 
                           name="chronic-disease" value="${diseaseId}">
                    <label for="disease-${diseaseId}"></label>
                </div>
            </div>
        `;

        container.appendChild(diseaseCard);

       
        const checkbox = diseaseCard.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', function() {
            updateSelectedDiseases(diseaseId, this.checked);
        });
    });
}


function updateSelectedDiseases(diseaseId, isSelected) {
    if (isSelected && !selectedDiseases.includes(diseaseId)) {
        selectedDiseases.push(diseaseId);
    } else if (!isSelected && selectedDiseases.includes(diseaseId)) {
        selectedDiseases = selectedDiseases.filter(id => id !== diseaseId);
    }

    updateDiseasesDisplay();
    saveDiseasesToStorage();
}


function updateDiseasesDisplay() {
    const displayElement = document.getElementById('display-condition');
    const noteElement = document.getElementById('display-condition-note');
    
    if (!displayElement || !noteElement) return;

    if (selectedDiseases.length === 0) {
        displayElement.textContent = "No chronic diseases registered";
        noteElement.textContent = "Please update medical information";
        return;
    }

    const diseaseNames = selectedDiseases.map(id => chronicDiseases[id].name);
    displayElement.textContent = diseaseNames.join(', ');
    
    if (selectedDiseases.length > 0) {
        const primaryDisease = chronicDiseases[selectedDiseases[0]];
        noteElement.textContent = primaryDisease.description;
        
        const conditionTag = document.querySelector('.conditiontag');
        if (conditionTag) {
            conditionTag.style.background = `linear-gradient(135deg, ${primaryDisease.color} 0%, ${darkenColor(primaryDisease.color, 20)} 100%)`;
        }
    }
}


function saveDiseasesToStorage() {
    localStorage.setItem('selectedChronicDiseases', JSON.stringify(selectedDiseases));
}


function loadSavedData() {
    
    const savedDiseases = localStorage.getItem('selectedChronicDiseases');
    if (savedDiseases) {
        try {
            selectedDiseases = JSON.parse(savedDiseases);
            
            
            selectedDiseases.forEach(diseaseId => {
                const checkbox = document.getElementById(`disease-${diseaseId}`);
                if (checkbox) {
                    checkbox.checked = true;
                }
            });
            
            updateDiseasesDisplay();
        } catch (e) {
            console.error('❌ Error loading diseases:', e);
            selectedDiseases = [];
        }
    }
}


function setupEventListeners() {
    console.log('🎯 Setting up event listeners...');
    
    
    const editBtn = document.getElementById('edit-info-btn');
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            console.log('✏️ Edit button clicked');
            const modal = document.getElementById('edit-modal');
            if (modal) {
                modal.style.display = 'block';
            }
        });
    }

    
    const saveBtn = document.getElementById('save-changes');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            console.log('💾 Save Changes button clicked!');
            
           
            const savedSuccessfully = saveEmergencyData();
            
            if (savedSuccessfully) {
               
                const modal = document.getElementById('edit-modal');
                if (modal) {
                    modal.style.display = 'none';
                }
                
                
                showSaveConfirmation();
            }
        });
    }

   
    const modalCloseBtns = document.querySelectorAll('.modc, .modal-close-btn');
    modalCloseBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('🚪 Modal close button clicked');
            const modal = document.getElementById('edit-modal');
            if (modal) {
                modal.style.display = 'none';
            }
            initializeFormData();
        });
    });

    
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('mo')) {
            console.log('👆 Clicked outside modal');
            e.target.style.display = 'none';
            initializeFormData();
        }
    });

    
    const dashButtons = document.querySelectorAll('.dashboardbn, .dashbtn');
    dashButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            if (section) {
                switchDashboardSection(section);
            }
        });
    });

    console.log('✅ Event listeners setup complete');
}


function saveEmergencyData() {
    console.log('💾 Saving emergency data...');
    
    const formData = {
        'patient-name': document.getElementById('patient-name').value.trim(),
        'patient-age': document.getElementById('patient-age').value.trim(),
        'emergency-phone': document.getElementById('emergency-phone').value.trim(),
        'secondary-contact': document.getElementById('secondary-contact').value.trim(),
        'allergies': document.getElementById('allergies').value.trim(),
        'blood-type': document.getElementById('blood-type').value,
        'medications': document.getElementById('medications').value.trim()
    };

    console.log('📊 Form data to save:', formData);

    
    let hasError = false;
    
    if (!formData['patient-name']) {
        alert('⚠️ Please enter patient name');
        hasError = true;
    }
    
    if (!formData['patient-age']) {
        alert('⚠️ Please enter patient age');
        hasError = true;
    }
    
    if (!formData['emergency-phone']) {
        alert('⚠️ Please enter emergency phone number');
        hasError = true;
    }
    
    if (hasError) {
        return false;
    }

    try {
        
        localStorage.setItem('emergencyData', JSON.stringify(formData));
        localStorage.setItem('selectedChronicDiseases', JSON.stringify(selectedDiseases));
        console.log('✅ Data saved to localStorage:', formData);
        
        
        updateDisplayFromForm();
        
        return true;
        
    } catch (e) {
        console.error('❌ Error saving to localStorage:', e);
        alert('❌ Error saving data. Please try again.');
        return false;
    }
}


function showSaveConfirmation() {
    
    const existingConfirmation = document.querySelector('.save-confirmation');
    if (existingConfirmation) {
        existingConfirmation.remove();
    }
    
    
    const confirmation = document.createElement('div');
    confirmation.className = 'save-confirmation';
    confirmation.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>✅ Changes saved successfully!</span>
    `;
    
   
    confirmation.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(confirmation);
    
   
    setTimeout(() => {
        if (confirmation.parentElement) {
            confirmation.remove();
        }
    }, 3000);
}


function setupDashboardNavigation() {
    const navButtons = document.querySelectorAll('[data-section]');
    const sections = document.querySelectorAll('.dashcont, #emergency-section');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.dataset.section;
            
            // إزالة الـ active من كل الأزرار
            navButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // إضافة الـ active للزر الحالي
            this.classList.add('active');
            
            // إخفاء كل الأقسام
            sections.forEach(section => {
                section.classList.remove('dashactive');
            });
            
            // إظهار القسم المطلوب
            const targetElement = document.getElementById(`${targetSection}-section`);
            if (targetElement) {
                targetElement.classList.add('dashactive');
                
                // تحميل التعليمات لو القسم هو instructions
                if (targetSection === 'instructions') {
                    if (selectedDiseases.length > 0) {
                        loadDiseaseInstructions(selectedDiseases[0]);
                    } else {
                        loadGeneralEmergencyInstructions();
                    }
                }
            }
        });
    });
    
    // تفعيل أول زر بشكل افتراضي
    const firstButton = document.querySelector('[data-section="emergency"]');
    if (firstButton) {
        firstButton.classList.add('active');
    }
}

function switchDashboardSection(sectionName) {
    
    const sections = document.querySelectorAll('.dashcont, #emergency-section');
    sections.forEach(section => {
        section.classList.remove('dashactive');
    });
    
    
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('dashactive');
        
        
        if (sectionName === 'instructions') {
            if (selectedDiseases.length > 0) {
                loadDiseaseInstructions(selectedDiseases[0]);
            } else {
                loadGeneralEmergencyInstructions();
            }
        }
    }
}


function loadDiseaseInstructions(diseaseId) {
    const container = document.getElementById('instructions-container');
    if (!container) return;

    const disease = chronicDiseases[diseaseId];
    if (!disease) return;

    let html = '';
    
    if (diseaseId === 'epilepsy') {
        html = getEpilepsyInstructions(disease);
    } else {
        html = getStandardInstructions(disease);
    }

    container.innerHTML = html;
}


function loadGeneralEmergencyInstructions() {
    const container = document.getElementById('instructions-container');
    if (!container) return;

    const html = `
        <div class="instruction-yellow-section">
            <div class="disease-header">
                <div class="disease-icon-large" style="background: #4d96ff">
                    <i class="fas fa-first-aid"></i>
                </div>
                <div>
                    <h3>General Emergency Instructions</h3>
                    <p class="disease-description">Patient has no registered chronic diseases. Follow these general first aid instructions in case of emergency.</p>
                </div>
            </div>
            
            <div class="alert-card">
                <div class="alert-header">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h4>Important Information</h4>
                </div>
                <p>This patient does not have chronic diseases but may have other medical conditions. Always check for medical alert jewelry and ask about allergies.</p>
            </div>
            
            ${getGeneralInstructions()}
        </div>
    `;

    container.innerHTML = html;
}


function getEpilepsyInstructions(disease) {
    return `
        <div class="instruction-yellow-section">
            <div class="disease-header">
                <div class="disease-icon-large" style="background: ${disease.color}">
                    <i class="${disease.icon}"></i>
                </div>
                <div>
                    <h3>Emergency Instructions: ${disease.name}</h3>
                    <p class="disease-description">${getDiseaseSpecificDescription('epilepsy')}</p>
                </div>
            </div>
            
            <div class="alert-card">
                <div class="alert-header">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h4>Critical Information</h4>
                </div>
                <p>${getCriticalInformation('epilepsy')}</p>
            </div>
            
            <div class="scenarios-grid">
                <div class="scenario-card">
                    <div class="scenario-title green">
                        <i class="fas fa-check-circle"></i>
                        <h4>During a Seizure</h4>
                    </div>
                    <div class="scenario-content">
                        <div class="steps">
                            ${disease.instructions.seizure.during.map((step, index) => `
                                <div class="step">
                                    <div class="step-num">${index + 1}</div>
                                    <div class="step-text">${step}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="scenario-card">
                    <div class="scenario-title red">
                        <i class="fas fa-exclamation-circle"></i>
                        <h4>After a Seizure</h4>
                    </div>
                    <div class="scenario-content">
                        <div class="steps">
                            ${disease.instructions.seizure.after.map((step, index) => `
                                <div class="step">
                                    <div class="step-num">${index + 1}</div>
                                    <div class="step-text">${step}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="scenario-card">
                    <div class="scenario-title red">
                        <i class="fas fa-phone-alt"></i>
                        <h4>When to Call Emergency</h4>
                    </div>
                    <div class="scenario-content">
                        <div class="steps danger">
                            ${disease.instructions.emergency.do.map((step, index) => `
                                <div class="step">
                                    <div class="step-num">${index + 1}</div>
                                    <div class="step-text"><strong>${step}</strong></div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}


function getStandardInstructions(disease) {
    return `
        <div class="instruction-yellow-section">
            <div class="disease-header">
               
        
            </div>
            
            <div class="alert-card">
                <div class="alert-header">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h4>Critical Information</h4>
                </div>
                <p>${getCriticalInformation(disease.name.toLowerCase())}</p>
            </div>
            
            <div class="scenarios-grid">
                <div class="scenario-card">
                    <div class="scenario-title green">
                        <i class="fas fa-check-circle"></i>
                        <h4>If Patient is CONSCIOUS</h4>
                    </div>
                    <div class="scenario-content">
                        ${Object.keys(disease.instructions.conscious).map((condition, idx) => `
                            <div class="scenario-section">
                                <h5><i class="fas fa-${condition === 'low' ? 'tint' : 'heartbeat'}"></i> 
                                ${getConditionTitle(disease.name, condition)}</h5>
                                <div class="steps">
                                    ${disease.instructions.conscious[condition].map((step, index) => `
                                        <div class="step">
                                            <div class="step-num">${index + 1}</div>
                                            <div class="step-text">${step}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="scenario-card">
                    <div class="scenario-title red">
                        <i class="fas fa-exclamation-circle"></i>
                        <h4>If Patient is UNCONSCIOUS</h4>
                    </div>
                    <div class="scenario-content">
                        <div class="scenario-section">
                            <h5><i class="fas fa-check green-icon"></i> DO IMMEDIATELY</h5>
                            <div class="steps">
                                ${disease.instructions.unconscious.do.map((step, index) => `
                                    <div class="step">
                                        <div class="step-num">${index + 1}</div>
                                        <div class="step-text"><strong>${step}</strong></div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="scenario-section">
                            <h5><i class="fas fa-times red-icon"></i> DO NOT DO</h5>
                            <div class="steps danger">
                                ${disease.instructions.unconscious.dont.map((step, index) => `
                                    <div class="step">
                                        <div class="step-num">!</div>
                                        <div class="step-text"><strong>${step}</strong></div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}


function getGeneralInstructions() {
    return `
        <div class="scenarios-grid">
            <div class="scenario-card">
                <div class="scenario-title green">
                    <i class="fas fa-check-circle"></i>
                    <h4>Basic First Aid Steps</h4>
                </div>
                <div class="scenario-content">
                    <div class="scenario-section">
                        <h5><i class="fas fa-check green-icon"></i> DO IMMEDIATELY</h5>
                        <div class="steps">
                            <div class="step">
                                <div class="step-num">1</div>
                                <div class="step-text"><strong>Check the scene for safety</strong></div>
                            </div>
                            <div class="step">
                                <div class="step-num">2</div>
                                <div class="step-text"><strong>Call emergency services (123
                                )</strong></div>
                            </div>
                            <div class="step">
                                <div class="step-num">3</div>
                                <div class="step-text"><strong>Check patient's breathing and pulse</strong></div>
                            </div>
                            <div class="step">
                                <div class="step-num">4</div>
                                <div class="step-text"><strong>Control any bleeding with direct pressure</strong></div>
                            </div>
                            <div class="step">
                                <div class="step-num">5</div>
                                <div class="step-text"><strong>Keep patient warm and comfortable</strong></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="scenario-card">
                <div class="scenario-title red">
                    <i class="fas fa-exclamation-circle"></i>
                    <h4>Common Emergency Situations</h4>
                </div>
                <div class="scenario-content">
                    <div class="scenario-section">
                        <h5><i class="fas fa-burn"></i> For Burns</h5>
                        <div class="steps">
                            <div class="step">
                                <div class="step-num">1</div>
                                <div class="step-text">Cool the burn under cool running water for 10-20 minutes</div>
                            </div>
                            <div class="step">
                                <div class="step-num">2</div>
                                <div class="step-text">Cover with sterile non-stick dressing</div>
                            </div>
                            <div class="step">
                                <div class="step-num">3</div>
                                <div class="step-text">Do NOT apply ice, butter, or ointments</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}


function getDiseaseSpecificDescription(diseaseId) {
    const descriptions = {
        'diabetes': 'Rapid blood sugar assessment is crucial in any emergency situation.',
        'hypertension': 'Blood pressure monitoring and stroke prevention are critical.',
        'asthma': 'Quick access to inhaler and monitoring breathing difficulty is essential.',
        'heart': 'Immediate cardiac assessment and monitoring for heart attack symptoms.',
        'epilepsy': 'Proper seizure management and timing are crucial for patient safety.'
    };
    return descriptions[diseaseId] || 'Immediate medical attention may be required.';
}

function getCriticalInformation(diseaseId) {
    const info = {
        'diabetes': 'This patient is insulin-dependent. Always check blood sugar levels.',
        'hypertension': 'Patient has chronic high blood pressure. Monitor for stroke symptoms.',
        'asthma': 'Patient has allergic asthma. Allergen avoidance is important.',
        'heart': 'Patient has cardiovascular disease. Monitor for chest pain or discomfort.',
        'epilepsy': 'Patient has seizure disorder. Time seizure duration carefully.'
    };
    return info[diseaseId] || 'Follow emergency protocols carefully.';
}

function getConditionTitle(diseaseName, condition) {
    if (diseaseName.includes('Diabetes')) {
        return condition === 'low' ? 'Blood Sugar is LOW (Hypoglycemia)' : 'Blood Sugar is HIGH (Hyperglycemia)';
    } else if (diseaseName.includes('Hypertension')) {
        return condition === 'crisis' ? 'Hypertensive Crisis' : 'Normal Situation';
    } else if (diseaseName.includes('Asthma')) {
        return condition === 'mild' ? 'Mild Asthma Attack' : 'Severe Asthma Attack';
    } else if (diseaseName.includes('Heart')) {
        return 'Chest Pain or Discomfort';
    }
    return condition.charAt(0).toUpperCase() + condition.slice(1);
}

function darkenColor(color, percent) {
   
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    
    return "#" + (
        0x1000000 +
        (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)
    ).toString(16).slice(1);
}

const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .save-confirmation {
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.5s ease;
    }
    
    .save-confirmation i {
        font-size: 20px;
    }
    
    .green-icon {
        color: #4CAF50;
    }
    
    .red-icon {
        color: #f44336;
    }
    
    .step.danger .step-num {
        background: #ff6b6b !important;
    }
    
    .dashactive {
        display: block !important;
        animation: fadeIn 0.5s ease;
    }
`;
document.head.appendChild(dynamicStyles);