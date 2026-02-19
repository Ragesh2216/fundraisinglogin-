const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// Mobile Responsiveness Handling


function setupMobileView() {
    const isMobile = window.innerWidth <= 768;
    const signInForm = document.querySelector('.sign-in');
    const signUpForm = document.querySelector('.sign-up');

  
    document.querySelectorAll('.mobile-toggle-btn').forEach(el => el.remove());

    if (isMobile) {
       
        signInForm.classList.add('active-mobile');
        signUpForm.classList.remove('active-mobile');

       
        const toSignUp = document.createElement('div');
        toSignUp.className = 'mobile-toggle-btn';
        toSignUp.innerHTML = "Don't have an account? <span>Sign Up</span>";
        toSignUp.addEventListener('click', () => {
            signInForm.classList.remove('active-mobile');
           
            signUpForm.classList.add('active-mobile');
        });
        signInForm.querySelector('form').appendChild(toSignUp);

      
        const toSignIn = document.createElement('div');
        toSignIn.className = 'mobile-toggle-btn';
        toSignIn.innerHTML = "Already have an account? <span>Sign In</span>";
        toSignIn.addEventListener('click', () => {
            signUpForm.classList.remove('active-mobile');
            signInForm.classList.add('active-mobile');
        });
        signUpForm.querySelector('form').appendChild(toSignIn);
    } else {
      
        signInForm.classList.remove('active-mobile');
        signUpForm.classList.remove('active-mobile');
       
    }
}


window.addEventListener('load', setupMobileView);
window.addEventListener('resize', setupMobileView);
