//For signup page
const signupForm = document.getElementById('signupForm');
const signupMessage = document.getElementById('signupMessage');

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('signupName')?.value.trim().toLowerCase() || '';
    const email = document.getElementById('signupEmail')?.value.trim().toLowerCase() || '';
    const password = document.getElementById('signupPassword')?.value || '';

    if(!username || !email || !password){
        signupMessage.innerText = 'All fields are required.';
        return;
    }

    signupMessage.innerText = 'signing up...';

    try{
        const res = await fetch('http://localhost:5030/api/users/signup',{
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({username, email, password})
        });


        let data = {};
        try { data = await res.json(); } catch (_) {}

        if (!res.ok) {
            signupMessage.innerText = data.message || `Signup failed (${res.status})`;
            console.error('Signup failed:', res.status, data);
            return;
        }

        signupMessage.innerText = data.message || `User registered successful.`;
        signupForm.reset();

    }
    catch(error){
        signupMessage.innerText = `Signup failed. Please try again.`;
        console.srror(error);
    }
})

