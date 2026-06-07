
document.addEventListener('DOMContentLoaded', function() {
   
    const printBtn = document.getElementById('printBtn');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    
    initApp();
    
    
    function initApp() {
        
        loadSavedData();
        
        
        setupEventListeners();
        
        
        updateDisplayName();
    }
    
    
    function setupEventListeners() {
       
        printBtn.addEventListener('click', handlePrint);
        
        
        document.querySelectorAll('.btn-edit').forEach(button => {
            button.addEventListener('click', handleEditClick);
        });
        
        
        document.querySelectorAll('.btn-save').forEach(button => {
            button.addEventListener('click', handleSaveClick);
        });
        
        
        document.querySelectorAll('.btn-cancel').forEach(button => {
            button.addEventListener('click', handleCancelClick);
        });
        
        
        document.getElementById('personalEdit').addEventListener('submit', function(e) {
            e.preventDefault();
            handleSaveClick({ target: document.querySelector('[data-section="personal"].btn-save') });
        });
        
       
        document.getElementById('addDiseaseBtn').addEventListener('click', addChronicDisease);
        document.getElementById('newDisease').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addChronicDisease();
            }
        });
        
       
        document.getElementById('addAllergyBtn').addEventListener('click', addAllergy);
        document.getElementById('newAllergy').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addAllergy();
            }
        });
        
       
        document.getElementById('addMedicationBtn').addEventListener('click', addMedication);
        
       
        uploadBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', handleFileUpload);
        
       
        document.getElementById('phone').addEventListener('blur', validatePhone);
        document.getElementById('email').addEventListener('blur', validateEmail);
    }
    
    
    function handleEditClick(e) {
        const section = e.target.closest('.btn-edit').dataset.section;
        enterEditMode(section);
    }
    
   
    function enterEditMode(section) {
        
        document.getElementById(`${section}View`).style.display = 'none';
        document.getElementById(`${section}Edit`).style.display = 'block';
        
        
        loadEditForm(section);
    }
    
    
    function exitEditMode(section) {
        
        document.getElementById(`${section}Edit`).style.display = 'none';
        document.getElementById(`${section}View`).style.display = 'block';
    }
    
    
    function loadEditForm(section) {
        
        const savedData = JSON.parse(localStorage.getItem('medicalProfile') || '{}');
        
        switch(section) {
            case 'personal':
                document.getElementById('fullName').value = savedData.fullName || '';
                document.getElementById('phone').value = savedData.phone || '';
                document.getElementById('email').value = savedData.email || '';
                document.getElementById('emergencyContact').value = savedData.emergencyContact || '';
                break;
                
            case 'chronic':
                
                const chronicList = document.getElementById('chronicDiseasesEditList');
                chronicList.innerHTML = '';
                
                if (savedData.chronicDiseases && savedData.chronicDiseases.length > 0) {
                    savedData.chronicDiseases.forEach(disease => {
                        addChronicDiseaseToList(disease, true);
                    });
                }
                break;
                
            case 'allergies':
                
                const allergiesList = document.getElementById('allergiesEditList');
                allergiesList.innerHTML = '';
                
                if (savedData.allergies && savedData.allergies.length > 0) {
                    savedData.allergies.forEach(allergy => {
                        addAllergyToList(allergy.name, allergy.severity, true);
                    });
                }
                break;
                
            case 'medications':
                
                const medsList = document.getElementById('medicationsEditList');
                medsList.innerHTML = '';
                
                if (savedData.medications && savedData.medications.length > 0) {
                    savedData.medications.forEach(med => {
                        addMedicationToList(med.name, med.dosage, med.timing, true);
                    });
                }
                break;
                
            case 'notes':
                document.getElementById('doctorNotes').value = savedData.doctorNotes || '';
                break;
        }
    }
    
    function handleSaveClick(e) {
        const section = e.target.dataset.section;
        
        
        if (section === 'personal') {
            if (!validatePersonalForm()) {
                return;
            }
        }
        
        
        saveSectionData(section);
        
       
        exitEditMode(section);
        
        
        updateView(section);
        
        if (section === 'personal') {
            updateDisplayName();
        }
        
        
        showNotification('Data saved successfully!', 'success');
    }
    

    function handleCancelClick(e) {
        const section = e.target.dataset.section;
        exitEditMode(section);
    }
    
    
    function validatePersonalForm() {
        const phoneValid = validatePhone();
        const emailValid = validateEmail();
        const nameValid = validateField('fullName', 'Full name is required');
        
        return phoneValid && emailValid && nameValid;
    }
    
   
    function validatePhone() {
        const phoneInput = document.getElementById('phone');
        const phoneError = document.getElementById('phoneError');
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        const phoneValue = phoneInput.value.replace(/[\s\(\)\-]/g, '');
        
        if (!phoneValue) {
            phoneError.textContent = 'Phone number is required';
            return false;
        }
        
        if (!phoneRegex.test(phoneValue)) {
            phoneError.textContent = 'Please enter a valid phone number';
            return false;
        }
        
        phoneError.textContent = '';
        return true;
    }
    
    
    function validateEmail() {
        const emailInput = document.getElementById('email');
        const emailError = document.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailInput.value) {
            emailError.textContent = 'Email is required';
            return false;
        }
        
        if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email address';
            return false;
        }
        
        emailError.textContent = '';
        return true;
    }
    
    
    function validateField(fieldId, errorMessage) {
        const field = document.getElementById(fieldId);
        const value = field.value.trim();
        
        if (!value) {
            
            const errorElement = document.getElementById(fieldId + 'Error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
            return false;
        }
        
        return true;
    }
    
    
    function saveSectionData(section) {
       
        const savedData = JSON.parse(localStorage.getItem('medicalProfile') || '{}');
        
        switch(section) {
            case 'personal':
                savedData.fullName = document.getElementById('fullName').value.trim();
                savedData.phone = document.getElementById('phone').value.trim();
                savedData.email = document.getElementById('email').value.trim();
                savedData.emergencyContact = document.getElementById('emergencyContact').value.trim();
                break;
                
            case 'chronic':
                
                const chronicItems = document.querySelectorAll('#chronicDiseasesEditList .item-content');
                savedData.chronicDiseases = Array.from(chronicItems).map(item => item.textContent);
                break;
                
            case 'allergies':
                
                const allergyItems = document.querySelectorAll('#allergiesEditList li');
                savedData.allergies = Array.from(allergyItems).map(item => {
                    const content = item.querySelector('.item-content').textContent;
                    const parts = content.split(' (Severity: ');
                    return {
                        name: parts[0],
                        severity: parts[1] ? parts[1].replace(')', '') : 'Mild'
                    };
                });
                break;
                
            case 'medications':
                
                const medItems = document.querySelectorAll('#medicationsEditList li');
                savedData.medications = Array.from(medItems).map(item => {
                    const content = item.querySelector('.item-content').textContent;
                    const parts = content.split(' - ');
                    return {
                        name: parts[0],
                        dosage: parts[1],
                        timing: parts[2]
                    };
                });
                break;
                
            case 'notes':
                savedData.doctorNotes = document.getElementById('doctorNotes').value.trim();
                break;
        }
        
        
        localStorage.setItem('medicalProfile', JSON.stringify(savedData));
    }
    
    function updateView(section) {
        const savedData = JSON.parse(localStorage.getItem('medicalProfile') || '{}');
        
        switch(section) {
            case 'personal':
                document.getElementById('fullNameView').textContent = savedData.fullName || 'Not specified';
                document.getElementById('phoneView').textContent = savedData.phone || 'Not specified';
                document.getElementById('emailView').textContent = savedData.email || 'Not specified';
                document.getElementById('emergencyContactView').textContent = savedData.emergencyContact || 'Not specified';
                break;
                
            case 'chronic':
                const chronicList = document.getElementById('chronicDiseasesList');
                chronicList.innerHTML = '';
                
                if (savedData.chronicDiseases && savedData.chronicDiseases.length > 0) {
                    savedData.chronicDiseases.forEach(disease => {
                        const li = document.createElement('li');
                        li.textContent = disease;
                        chronicList.appendChild(li);
                    });
                } else {
                    chronicList.innerHTML = '<li class="empty-state">No chronic diseases added</li>';
                }
                break;
                
            case 'allergies':
                const allergiesList = document.getElementById('allergiesList');
                allergiesList.innerHTML = '';
                
                if (savedData.allergies && savedData.allergies.length > 0) {
                    savedData.allergies.forEach(allergy => {
                        const li = document.createElement('li');
                        
                        // Add severity indicator
                        let severityClass = '';
                        if (allergy.severity === 'Severe' || allergy.severity === 'Life-threatening') {
                            severityClass = 'error-color';
                        } else if (allergy.severity === 'Moderate') {
                            severityClass = 'warning-color';
                        }
                        
                        li.innerHTML = `
                            <span class="item-content">${allergy.name}</span>
                            <span class="${severityClass}">(${allergy.severity})</span>
                        `;
                        allergiesList.appendChild(li);
                    });
                } else {
                    allergiesList.innerHTML = '<li class="empty-state">No allergies added</li>';
                }
                break;
                
            case 'medications':
                const medsList = document.getElementById('medicationsList');
                medsList.innerHTML = '';
                
                if (savedData.medications && savedData.medications.length > 0) {
                    savedData.medications.forEach(med => {
                        const li = document.createElement('li');
                        li.textContent = `${med.name} - ${med.dosage} - ${med.timing}`;
                        medsList.appendChild(li);
                    });
                } else {
                    medsList.innerHTML = '<li class="empty-state">No medications added</li>';
                }
                break;
                
            case 'notes':
                const notesView = document.getElementById('doctorNotesView');
                if (savedData.doctorNotes) {
                    notesView.innerHTML = `<p>${savedData.doctorNotes.replace(/\n/g, '<br>')}</p>`;
                } else {
                    notesView.innerHTML = '<p>No doctor notes added yet.</p>';
                }
                break;
        }
    }
    
   
    function updateDisplayName() {
        const savedData = JSON.parse(localStorage.getItem('medicalProfile') || '{}');
        const displayName = savedData.fullName || 'Your Medical Profile';
        document.getElementById('userNameDisplay').textContent = displayName;
    }
    
    
    function loadSavedData() {
        const savedData = JSON.parse(localStorage.getItem('medicalProfile') || '{}');
        
        
        ['personal', 'chronic', 'allergies', 'medications', 'notes'].forEach(section => {
            updateView(section);
        });
        
        
        loadMedicalFiles();
    }
    
   
    function addChronicDisease() {
        const input = document.getElementById('newDisease');
        const disease = input.value.trim();
        
        if (disease) {
            addChronicDiseaseToList(disease, true);
            input.value = '';
            input.focus();
        }
    }
    
    function addChronicDiseaseToList(disease, isEditMode = false) {
        const listId = isEditMode ? 'chronicDiseasesEditList' : 'chronicDiseasesList';
        const list = document.getElementById(listId);
        
      
        const emptyState = list.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="item-content">${disease}</span>
            ${isEditMode ? '<div class="item-actions"><button class="btn-remove"><i class="fas fa-trash"></i></button></div>' : ''}
        `;
        
        if (isEditMode) {
            li.querySelector('.btn-remove').addEventListener('click', function() {
                li.remove();
                
                
                if (list.children.length === 0) {
                    list.innerHTML = '<li class="empty-state">No chronic diseases added</li>';
                }
            });
        }
        
        list.appendChild(li);
    }
    
    
    function addAllergy() {
        const input = document.getElementById('newAllergy');
        const allergy = input.value.trim();
        const severity = document.getElementById('allergySeverity').value;
        
        if (allergy) {
            addAllergyToList(allergy, severity, true);
            input.value = '';
            input.focus();
        }
    }
    
    function addAllergyToList(allergy, severity, isEditMode = false) {
        const listId = isEditMode ? 'allergiesEditList' : 'allergiesList';
        const list = document.getElementById(listId);
        
    
        const emptyState = list.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="item-content">${allergy} (Severity: ${severity})</span>
            ${isEditMode ? '<div class="item-actions"><button class="btn-remove"><i class="fas fa-trash"></i></button></div>' : ''}
        `;
        
        if (isEditMode) {
            li.querySelector('.btn-remove').addEventListener('click', function() {
                li.remove();
                
                
                if (list.children.length === 0) {
                    list.innerHTML = '<li class="empty-state">No allergies added</li>';
                }
            });
        }
        
        list.appendChild(li);
    }
    
    
    function addMedication() {
        const nameInput = document.getElementById('medName');
        const dosageInput = document.getElementById('medDosage');
        const timingInput = document.getElementById('medTiming');
        
        const name = nameInput.value.trim();
        const dosage = dosageInput.value.trim();
        const timing = timingInput.value.trim();
        
        if (name && dosage && timing) {
            addMedicationToList(name, dosage, timing, true);
            nameInput.value = '';
            dosageInput.value = '';
            timingInput.value = '';
            nameInput.focus();
        } else {
            showNotification('Please fill all medication fields', 'error');
        }
    }
    
    function addMedicationToList(name, dosage, timing, isEditMode = false) {
        const listId = isEditMode ? 'medicationsEditList' : 'medicationsList';
        const list = document.getElementById(listId);
        
        
        const emptyState = list.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="item-content">${name} - ${dosage} - ${timing}</span>
            ${isEditMode ? '<div class="item-actions"><button class="btn-remove"><i class="fas fa-trash"></i></button></div>' : ''}
        `;
        
        if (isEditMode) {
            li.querySelector('.btn-remove').addEventListener('click', function() {
                li.remove();
                
                // Add empty state if list is empty
                if (list.children.length === 0) {
                    list.innerHTML = '<li class="empty-state">No medications added</li>';
                }
            });
        }
        
        list.appendChild(li);
    }
    
    
    function handleFileUpload(e) {
        const files = e.target.files;
        
        if (files.length > 0) {
        
            let savedFiles = JSON.parse(localStorage.getItem('medicalFiles') || '[]');
            
            
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                
                
                if (file.size > 5 * 1024 * 1024) {
                    showNotification(`File "${file.name}" is too large. Max size is 5MB.`, 'error');
                    continue;
                }
                
                
                const fileObj = {
                    id: Date.now() + i,
                    name: file.name,
                    date: new Date().toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    }),
                    size: file.size,
                    type: file.type
                };
                
                
                savedFiles.push(fileObj);
                
                
                showNotification(`"${file.name}" uploaded successfully`, 'success');
            }
            
            
            localStorage.setItem('medicalFiles', JSON.stringify(savedFiles));
            
            
            loadMedicalFiles();
            
            
            e.target.value = '';
        }
    }
    
    function loadMedicalFiles() {
        const filesList = document.getElementById('filesList');
        const savedFiles = JSON.parse(localStorage.getItem('medicalFiles') || '[]');
        
        filesList.innerHTML = '';
        
        if (savedFiles.length === 0) {
            filesList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-file-medical-alt"></i>
                    <p>No medical files uploaded yet</p>
                </div>
            `;
            return;
        }
        
        savedFiles.forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <div class="file-info">
                    <div class="file-name">${file.name}</div>
                    <div class="file-date">Uploaded: ${file.date}</div>
                </div>
                <div class="file-actions">
                    <button class="btn-delete" data-id="${file.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            filesList.appendChild(fileItem);
        });
        
        
        document.querySelectorAll('.btn-delete').forEach(button => {
            button.addEventListener('click', function() {
                const fileId = parseInt(this.dataset.id);
                deleteFile(fileId);
            });
        });
    }
    
    function deleteFile(fileId) {
        let savedFiles = JSON.parse(localStorage.getItem('medicalFiles') || '[]');
        savedFiles = savedFiles.filter(file => file.id !== fileId);
        
        localStorage.setItem('medicalFiles', JSON.stringify(savedFiles));
        loadMedicalFiles();
        
        showNotification('File deleted successfully', 'success');
    }
    
    
    function handlePrint() {
        
        loadSavedData();
        
      
        window.print();
    }
    
   
    function showNotification(message, type = 'success') {
        notificationText.textContent = message;
        
        
        if (type === 'error') {
            notification.style.backgroundColor = 'var(--error-color)';
        } else if (type === 'warning') {
            notification.style.backgroundColor = 'var(--warning-color)';
        } else {
            notification.style.backgroundColor = 'var(--success-color)';
        }
        
        
        notification.classList.add('show');
        
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    
    function addSampleDataIfEmpty() {
        const savedData = JSON.parse(localStorage.getItem('medicalProfile') || '{}');
        
        if (!savedData.fullName) {
            
            savedData.fullName = 'Judy Fathy Eletr';
            savedData.phone = '01280144318';
            savedData.email = 'judye6341@gmail.com';
            savedData.emergencyContact = 'Fathy Eletr - 01286272644';
            savedData.chronicDiseases = [ 'Type 1 Diabetes'];
            savedData.allergies = [
                { name: '', severity: '' },
                { name: '', severity: '' }
            ];
            savedData.medications = [
                { name: 'Apidra', dosage: '10mg', timing: 'Once daily' },
                { name: 'Tojou', dosage: '500mg', timing: 'Twice daily with meals' }
            ];
            savedData.doctorNotes = 'Patient is responding well to current medication regimen. Blood pressure is under control. Next checkup scheduled in 3 months.';
            
            localStorage.setItem('medicalProfile', JSON.stringify(savedData));
            
            
            const sampleFiles = [
                {
                    id: 1,
                    name: 'Blood Test Results.pdf',
                    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                    size: 1024000,
                    type: 'application/pdf'
                },
                {
                    id: 2,
                    name: 'Chest X-Ray.jpg',
                    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                    size: 2048000,
                    type: 'image/jpeg'
                }
            ];
            
            localStorage.setItem('medicalFiles', JSON.stringify(sampleFiles));
            
            
            loadSavedData();
            updateDisplayName();
        }
    }
    
    addSampleDataIfEmpty();
});