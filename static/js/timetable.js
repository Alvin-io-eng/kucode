// Timetable Phase Switching
document.addEventListener('DOMContentLoaded', function() {
    const phaseButtons = document.querySelectorAll('.phase-btn');
    const phaseContents = document.querySelectorAll('.phase-content');
    
    phaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            phaseButtons.forEach(btn => btn.classList.remove('active'));
            phaseContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding content
            const phaseId = button.getAttribute('data-phase');
            const phaseContent = document.getElementById(phaseId);
            phaseContent.classList.add('active');
        });
    });
    
    // Add smooth scroll for timetable navigation
    const timetableLink = document.querySelector('a[href="#timetable"]');
    if (timetableLink) {
        timetableLink.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.getElementById('timetable');
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    }
});