const themeToggle = document.getElementById('theme-toggle');
const root=document.documentElement;
const savedTheme=localStorage.getItem('theme');

if(savedTheme==='dark') {
    root.setAttribute('theme','dark');
    themeToggle.textContent='Light';
} else {
    themeToggle.textContent='Dark';
}

themeToggle.addEventListener('click', () => {
    const isDark=root.getAttribute('theme')==='dark';

    if(isDark) {
        root.removeAttribute('theme');
        localStorage.setItem('theme','light');
        themeToggle.textContent='Dark';
    } else {
        root.setAttribute('theme','dark');
        localStorage.setItem('theme','dark');
        themeToggle.textContent='Light';
    }
});

const backToTop=document.querySelector('a[href="#top"]');
if(backToTop) {
    backToTop.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({
            top:0,
            behavior:'smooth'
        });
    });
}