
const backToTopBtn = document.querySelector('.back-to-top');
const categoryFilter = document.getElementById('category-filter');
const specialtyFilter = document.getElementById('specialty-filter');
const locationFilter = document.getElementById('location-filter');
const resetFiltersBtn = document.getElementById('reset-filters');
const resultsCount = document.getElementById('results-count');
const partnersContainer = document.getElementById('partners-container');
const becomePartnerBtn = document.getElementById('become-partner-btn');


const partners = [
    {
        id: 1,
        name: "Dr. Aly Younes",
        category: "doctor",
        specialty: "General Surgery & Endoscopy",
        location: "mahalla",
        area: "Al Mahalla Al Kubra",
        address: "Al Bahr Street, Al Mahalla Al Kubra, Gharbia",
        lat: 30.9756,
        lng: 31.1654,
        discount: "20% discount on consultations and surgeries"
    },
    {
        id: 2,
        name: "Dr. Farid Helal",
        category: "doctor",
        specialty: "Orthopedics",
        location: "cairo",
        area: "Nasr City",
        address: "123 Medical Tower, Nasr City, Cairo",
        lat: 30.0626,
        lng: 31.2497,
        discount: "25% discount on bone surgeries"
    },
    {
        id: 3,
        name: "Dr. Hesham El Serafi",
        category: "doctor",
        specialty: "Internal Medicine",
        location: "giza",
        area: "Dokki",
        address: "78 El Tahrir Street, Dokki, Giza",
        lat: 30.0444,
        lng: 31.2357,
        discount: "15% discount on all consultations"
    },
    {
        id: 4,
        name: "Dr. Tamer Mostafa",
        category: "lab",
        specialty: "Medical Analysis",
        location: "alexandria",
        area: "Sidi Gaber",
        address: "12 El Geish Road, Sidi Gaber, Alexandria",
        lat: 31.2357,
        lng: 29.9668,
        discount: "20% discount on all medical tests"
    },
    {
        id: 5,
        name: "Dr. Ibrahim Eissa",
        category: "doctor",
        specialty: "Dentistry",
        location: "cairo",
        area: "Heliopolis",
        address: "33 Ibrahim El Lakkany, Heliopolis, Cairo",
        lat: 30.0871,
        lng: 31.3349,
        discount: "30% discount on dental procedures"
        
    },
    {
        id: 6,
        name: "Dar Al Fouad Hospital",
        category: "hospital",
        specialty: "Multi-specialty",
        location: "giza",
        area: "6th of October City",
        address: "Hospital Street, 6th of October City, Giza",
        lat: 29.9668,
        lng: 31.0000,
        discount: "Priority admission & 15% discount on services"
    }
];


let map = null;
let markers = [];


document.addEventListener('DOMContentLoaded', function() {
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    
    categoryFilter.addEventListener('change', filterPartners);
    specialtyFilter.addEventListener('change', filterPartners);
    locationFilter.addEventListener('change', filterPartners);
    resetFiltersBtn.addEventListener('click', resetFilters);
    
    
    becomePartnerBtn.addEventListener('click', function() {
        showPartnerForm();
    });

    
    displayPartners(partners);
    
    
    initMap();
    
    
    updateResultsCount(partners.length);
    
    
    highlightActiveNav();
});


function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href.includes(currentPage)) {
            item.classList.add('active');
        }
    });
}


function displayPartners(partnersToDisplay) {
    partnersContainer.innerHTML = '';
    
    if (partnersToDisplay.length === 0) {
        partnersContainer.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--light-blue); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--text-dark); margin-bottom: 1rem;">No Partners Found</h3>
                <p style="color: var(--text-light);">Try adjusting your filters or resetting to see all partners.</p>
            </div>
        `;
        return;
    }
    
    partnersToDisplay.forEach(partner => {
        const partnerCard = createPartnerCard(partner);
        partnersContainer.appendChild(partnerCard);
    });
}


function createPartnerCard(partner) {
    const card = document.createElement('div');
    card.className = 'partner-card';
    card.dataset.id = partner.id;
    card.dataset.category = partner.category;
    card.dataset.specialty = partner.specialty.toLowerCase();
    card.dataset.location = partner.location;
    
    
    let categoryClass = '';
    let categoryIcon = '';
    let categoryText = '';
    
    switch(partner.category) {
        case 'doctor':
            categoryClass = 'category-doctor';
            categoryIcon = '<i class="fas fa-user-md"></i>';
            categoryText = 'Doctor';
            break;
        case 'lab':
            categoryClass = 'category-lab';
            categoryIcon = '<i class="fas fa-flask"></i>';
            categoryText = 'Laboratory';
            break;
        case 'pharmacy':
            categoryClass = 'category-pharmacy';
            categoryIcon = '<i class="fas fa-prescription-bottle-alt"></i>';
            categoryText = 'Pharmacy';
            break;
        case 'hospital':
            categoryClass = 'category-hospital';
            categoryIcon = '<i class="fas fa-hospital"></i>';
            categoryText = 'Hospital';
            break;
    }
    
    card.innerHTML = `
        <div class="partner-header">
            <div>
                <h3 class="partner-name">${partner.name}</h3>
                <div class="${categoryClass} partner-category">${categoryIcon} ${categoryText}</div>
            </div>
            <div class="partner-badge">
                <i class="fas fa-shield-check"></i> Verified
            </div>
        </div>
        
        <div class="partner-specialty">
            <i class="fas fa-stethoscope"></i> ${partner.specialty}
        </div>
        
        <div class="partner-location">
            <i class="fas fa-map-marker-alt"></i> ${partner.area}, ${formatLocation(partner.location)}
        </div>
        
        <div class="partner-benefit">
            <i class="fas fa-tag"></i> ${partner.discount}
        </div>
    `;
    
    
    card.addEventListener('click', function() {
        const partnerId = parseInt(this.dataset.id);
        highlightPartnerOnMap(partnerId);
        
        
        document.querySelector('.map-section').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    return card;
}


function formatLocation(locationCode) {
    const locations = {
        'cairo': 'Cairo',
        'giza': 'Giza',
        'alexandria': 'Alexandria',
        'mahalla': 'Al Mahalla Al Kubra',
        'sharqia': 'Sharqia',
        'dakahlia': 'Dakahlia',
        'aswan': 'Aswan'
    };
    
    return locations[locationCode] || locationCode;
}


function filterPartners() {
    const category = categoryFilter.value;
    const specialty = specialtyFilter.value.toLowerCase();
    const location = locationFilter.value;
    
    let filteredPartners = partners.filter(partner => {
        
        if (category !== 'all' && partner.category !== category) {
            return false;
        }
        
        if (specialty !== 'all' && !partner.specialty.toLowerCase().includes(specialty)) {
            return false;
        }
        
        
        if (location !== 'all' && partner.location !== location) {
            return false;
        }
        
        return true;
    });
    
    
    displayPartners(filteredPartners);
    
   
    updateMapMarkers(filteredPartners);
    
   
    updateResultsCount(filteredPartners.length);
}


function resetFilters() {
    categoryFilter.value = 'all';
    specialtyFilter.value = 'all';
    locationFilter.value = 'all';
    
    
    displayPartners(partners);
    
    
    updateMapMarkers(partners);
    
    
    updateResultsCount(partners.length);
}

function updateResultsCount(count) {
    resultsCount.innerHTML = `Showing <span>${count}</span> verified partner${count !== 1 ? 's' : ''}`;
}


function initMap() {
    try {
        
        map = L.map('partners-map').setView([30.0444, 31.2357], 7);
        
       
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18,
        }).addTo(map);
        
        
        updateMapMarkers(partners);
        
    } catch (error) {
        console.error('Error initializing map:', error);
        document.getElementById('partners-map').innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f8f9fa; color: #666; font-size: 1.1rem;">
                <div style="text-align: center; padding: 2rem;">
                    <i class="fas fa-map" style="font-size: 3rem; margin-bottom: 1rem; color: #999;"></i>
                    <p>Map loading failed. Please check your internet connection.</p>
                </div>
            </div>
        `;
    }
}


function updateMapMarkers(filteredPartners) {
    if (!map) return;
    
   
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
  
    filteredPartners.forEach(partner => {
        const marker = L.marker([partner.lat, partner.lng], {
            icon: getMarkerIcon(partner.category)
        }).addTo(map);
        
        
        marker.bindPopup(`
            <div class="map-popup" style="min-width: 200px;">
                <h4 style="margin: 0 0 10px 0; color: var(--primary-blue);">${partner.name}</h4>
                <p style="margin: 5px 0; font-size: 0.9em;"><strong>Category:</strong> ${getCategoryName(partner.category)}</p>
                <p style="margin: 5px 0; font-size: 0.9em;"><strong>Specialty:</strong> ${partner.specialty}</p>
                <p style="margin: 5px 0; font-size: 0.9em;"><strong>Location:</strong> ${partner.area}, ${formatLocation(partner.location)}</p>
                <p style="margin: 5px 0; font-size: 0.9em;"><strong>Discount:</strong> ${partner.discount}</p>
            </div>
        `);
        
        
        marker.partnerId = partner.id;
        markers.push(marker);
        
        
        marker.on('click', function() {
            
            highlightPartnerCard(partner.id);
        });
    });
    
    
    if (markers.length > 0) {
        const markerGroup = L.featureGroup(markers);
        map.fitBounds(markerGroup.getBounds().pad(0.2));
    }
}


function getMarkerIcon(category) {
    let iconColor;
    
    switch(category) {
        case 'doctor': iconColor = '#010047'; break;
        case 'lab': iconColor = '#376478'; break;
        case 'pharmacy': iconColor = '#704247'; break; 
        case 'hospital': iconColor = '#437818'; break; 
        default: iconColor = '#010047';
    }
    
    
    return L.divIcon({
        html: `<div style="background-color: ${iconColor}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
        className: 'custom-marker-icon',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
}


function getCategoryName(categoryCode) {
    switch(categoryCode) {
        case 'doctor': return 'Doctor';
        case 'lab': return 'Medical Laboratory';
        case 'pharmacy': return 'Pharmacy';
        case 'hospital': return 'Hospital';
        default: return categoryCode;
    }
}

function highlightPartnerCard(partnerId) {
    
    document.querySelectorAll('.partnerc').forEach(card => {
        card.style.boxShadow = '';
        card.style.borderColor = 'rgba(0, 0, 0, 0.05)';
    });
    
   
    const selectedCard = document.querySelector(`.partner-card[data-id="${partnerId}"]`);
    if (selectedCard) {
        selectedCard.style.boxShadow = '0 0 0 3px rgba(67, 120, 24, 0.3), 0 15px 30px rgba(0, 0, 0, 0.1)';
        selectedCard.style.borderColor = 'var(--accent-blue)';
        
        
        selectedCard.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }
}


function highlightPartnerOnMap(partnerId) {
    
    const marker = markers.find(m => m.partnerId === partnerId);
    if (marker && map) {
       
        marker.openPopup();
        
        
        map.panTo(marker.getLatLng(), {
            animate: true,
            duration: 1
        });
        
        
        const markerElement = marker.getElement();
        if (markerElement) {
            markerElement.classList.add('pulse');
            
            
            setTimeout(() => {
                if (markerElement) {
                    markerElement.classList.remove('pulse');
                }
            }, 1000);
        }
    }
}


function showPartnerForm() {
   
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Become Sanad's Partner</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>Fill out the form below to apply for partnership. Our team will contact you within 3-5 business days.</p>
                
                <form id="partner-application-form">
                    <div class="form-group">
                        <label for="company-name">Healthcare Facility Name *</label>
                        <input type="text" id="company-name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="category">Category *</label>
                        <select id="category" required>
                            <option value="">Select category</option>
                            <option value="doctor">Doctor/Clinic</option>
                            <option value="lab">Medical Laboratory</option>
                            <option value="pharmacy">Pharmacy</option>
                            <option value="hospital">Hospital</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="specialty">Specialty/Service</label>
                        <input type="text" id="specialty" placeholder="e.g., Cardiology, General Medicine, etc.">
                    </div>
                    
                    <div class="form-group">
                        <label for="address">Address *</label>
                        <input type="text" id="address" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="city">City *</label>
                            <input type="text" id="city" required>
                        </div>
                        <div class="form-group">
                            <label for="area">Area</label>
                            <input type="text" id="area">
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="contact-name">Contact Person Name *</label>
                        <input type="text" id="contact-name" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="contact-email">Email *</label>
                            <input type="email" id="contact-email" required>
                        </div>
                        <div class="form-group">
                            <label for="contact-phone">Phone *</label>
                            <input type="tel" id="contact-phone" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Additional Information</label>
                        <textarea id="message" rows="4" placeholder="Tell us about your facility and any specific services you offer..."></textarea>
                    </div>
                    
                    <div class="form-footer">
                        <p class="form-note">* Required fields. Partnerships are subject to review and approval.</p>
                        <button type="submit" class="btn btn-primary">Submit Application</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            padding: 1rem;
        }
        
        .modal-content {
            background-color: var(--white);
            border-radius: var(--border-radius);
            max-width: 600px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .modal-header h3 {
            margin: 0;
            color: var(--primary-blue);
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.8rem;
            cursor: pointer;
            color: var(--text-light);
            line-height: 1;
        }
        
        .modal-body {
            padding: 1.5rem;
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: var(--text-dark);
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 0.8rem 1rem;
            border-radius: var(--border-radius);
            border: 1px solid #ddd;
            font-family: var(--rubik-font);
            font-size: 1rem;
            transition: var(--transition);
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--accent-blue);
            box-shadow: 0 0 0 3px rgba(67, 120, 24, 0.1);
        }
        
        .form-footer {
            margin-top: 2rem;
            padding-top: 1.5rem;
            border-top: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .form-note {
            font-size: 0.9rem;
            color: var(--light-blue);
            margin-bottom: 1.5rem;
        }
        
        @media (max-width: 600px) {
            .form-row {
                grid-template-columns: 1fr;
            }
        }
    `;
    
    document.head.appendChild(modalStyles);
    
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(modalStyles);
    });
    
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(modalStyles);
        }
    });
    
  
    const form = modal.querySelector('#partner-application-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        
        const formData = {
            companyName: form.querySelector('#company-name').value,
            category: form.querySelector('#category').value,
            specialty: form.querySelector('#specialty').value,
            address: form.querySelector('#address').value,
            city: form.querySelector('#city').value,
            area: form.querySelector('#area').value,
            contactName: form.querySelector('#contact-name').value,
            contactEmail: form.querySelector('#contact-email').value,
            contactPhone: form.querySelector('#contact-phone').value,
            message: form.querySelector('#message').value
        };
        
    
        
        alert(`Thank you for your partnership application, ${formData.contactName}! Our team will review your application and contact you at ${formData.contactEmail} within 3-5 business days.`);
        
       
        document.body.removeChild(modal);
        document.head.removeChild(modalStyles);
    });
}


const markerStyles = document.createElement('style');
markerStyles.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse 0.5s ease;
    }
    
    .leaflet-popup-content {
        margin: 13px 19px;
        line-height: 1.4;
    }
    
    .leaflet-popup-content p {
        margin: 0 0 5px 0;
    }
    
    .leaflet-popup-content-wrapper {
        border-radius: 8px;
    }
`;
document.head.appendChild(markerStyles);