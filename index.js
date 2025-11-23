document.addEventListener('DOMContentLoaded', function() {
    // Button hover effects
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Navigation scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Button click handlers (placeholder for actual functionality)
    const contributeBtn = document.querySelector('.contribute-btn');
    const takeActionBtn = document.querySelector('.take-action-btn');
    const makeDiffBtn = document.querySelector('.make-diff-btn');
    const signInBtn = document.querySelector('.sign-in-btn');
    
    contributeBtn.addEventListener('click', function() {
        alert('Thank you for your interest in contributing! This would navigate to the contribution page.');
    });
    
    takeActionBtn.addEventListener('click', function() {
        alert('Ready to take action! This would navigate to the action page.');
    });
    
    makeDiffBtn.addEventListener('click', function() {
        alert('Let\'s make a difference together! This would navigate to the impact page.');
    });
    
    signInBtn.addEventListener('click', function() {
        alert('Sign in functionality would be implemented here.');
    });
});