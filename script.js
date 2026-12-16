/* =========================================================
   script.js - shared ambient binary rain (your code, lightened)
   Loaded on every page with `defer`. The rubric-required inline
   JavaScript (current date + console message) lives directly
   inside resume.html, because rubric A says "inline".
   ========================================================= */

const background = document.getElementById('binaryBackground');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (background && !reduceMotion) {
    const name = 'JOHN KHALIL';
    const initialStreams = 40;

    function createBinaryStream() {
        const stream = document.createElement('div');
        stream.className = 'binary';
        stream.style.left = Math.random() * 100 + 'vw';
        stream.style.animationDuration = Math.random() * 40 + 20 + 's';

        const characters = [];
        for (let i = 0; i < 50; i++) {
            if (i % 9 === 0 && i / 9 < name.length) {
                characters.push(name[Math.floor(i / 9)]);
            } else {
                characters.push(Math.random() > 0.5 ? '1' : '0');
            }
        }
        stream.textContent = characters.join('');

        background.appendChild(stream);
        stream.addEventListener('animationend', () => stream.remove());
    }

    // Stagger the first batch so the page fills in gently.
    for (let i = 0; i < initialStreams; i++) {
        setTimeout(createBinaryStream, Math.random() * 4000);
    }

    // Keep the rain going without the 300-node pileup of the original.
    setInterval(createBinaryStream, 1500);
}