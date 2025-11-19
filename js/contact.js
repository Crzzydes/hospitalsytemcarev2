// Contact Form and Patient Vital Submission

import { db, serverTimestamp, isFirebaseConfigured } from './firebase-config.js';
import { collection, addDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { storeLocalMessage, storeLocalVital } from './local-storage.js';

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const messageContainer = document.getElementById('messageContainer');
    const submitText = document.getElementById('submitText');
    const submitLoader = document.getElementById('submitLoader');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Show loading state
        submitText.style.display = 'none';
        submitLoader.style.display = 'inline-block';
        messageContainer.innerHTML = '';

        try {
            if (isFirebaseConfigured && db) {
                // Save message to Firestore
                await addDoc(collection(db, 'messages'), {
                    name: name,
                    email: email,
                    message: message,
                    timestamp: serverTimestamp()
                });
            } else {
                // Save to local storage
                storeLocalMessage({
                    name: name,
                    email: email,
                    message: message,
                    timestamp: new Date().toISOString()
                });
            }

            // Show success message
            showMessage(messageContainer, 'Thank you! Your message has been sent successfully.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset loading state
            submitText.style.display = 'inline';
            submitLoader.style.display = 'none';

        } catch (error) {
            console.error('Error submitting message:', error);
            showMessage(messageContainer, 'Sorry, there was an error sending your message. Please try again.', 'error');
            
            // Reset loading state
            submitText.style.display = 'inline';
            submitLoader.style.display = 'none';
        }
    });
}

// Patient Vital Form Handler
const vitalForm = document.getElementById('vitalForm');
if (vitalForm) {
    const vitalMessageContainer = document.getElementById('vitalMessageContainer');
    const vitalSubmitText = document.getElementById('vitalSubmitText');
    const vitalSubmitLoader = document.getElementById('vitalSubmitLoader');

    vitalForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const patientName = document.getElementById('patientName').value;
        const vitalType = document.getElementById('vitalType').value;
        const readingValue = document.getElementById('readingValue').value;

        // Show loading state
        vitalSubmitText.style.display = 'none';
        vitalSubmitLoader.style.display = 'inline-block';
        vitalMessageContainer.innerHTML = '';

        try {
            if (isFirebaseConfigured && db) {
                // Save vital reading to Firestore
                await addDoc(collection(db, 'patients'), {
                    fullName: patientName,
                    vitalType: vitalType,
                    readingValue: readingValue,
                    submittedAt: serverTimestamp()
                });
            } else {
                // Save to local storage
                storeLocalVital({
                    fullName: patientName,
                    vitalType: vitalType,
                    readingValue: readingValue,
                    submittedAt: new Date().toISOString()
                });
            }

            // Show success message
            showMessage(vitalMessageContainer, 'Vital reading submitted successfully! Our medical team will review it.', 'success');
            
            // Reset form
            vitalForm.reset();
            
            // Reset loading state
            vitalSubmitText.style.display = 'inline';
            vitalSubmitLoader.style.display = 'none';

        } catch (error) {
            console.error('Error submitting vital reading:', error);
            showMessage(vitalMessageContainer, 'Sorry, there was an error submitting your reading. Please try again.', 'error');
            
            // Reset loading state
            vitalSubmitText.style.display = 'inline';
            vitalSubmitLoader.style.display = 'none';
        }
    });
}

// Utility function to show messages
function showMessage(container, message, type) {
    const messageClass = type === 'error' ? 'error-message' : 'success-message';
    container.innerHTML = `<div class="${messageClass}">${message}</div>`;
    
    // Animate message appearance
    if (typeof gsap !== 'undefined') {
        gsap.from(container.children[0], {
            opacity: 0,
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    }
}

