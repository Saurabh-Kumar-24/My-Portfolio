
// ── CUSTOM CURSOR ──────────────────────────────
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
const blob       = document.getElementById('blob');

let mouseX = 0, mouseY = 0;  // actual mouse position
let ringX  = 0, ringY  = 0;  // lagging ring position

// Move dot cursor instantly with mouse
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Snap dot to cursor
  cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;

  // Move glow blob (soft follow via CSS transition on blob)
  blob.style.left = (mouseX - 300) + 'px';
  blob.style.top  = (mouseY - 300) + 'px';
});

// Animate ring with smooth lag using RAF
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

// Scale up cursor on hover over interactive elements
document.querySelectorAll('a, button, .project-item').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(2)';
    cursorRing.style.borderColor = 'rgba(99,179,237,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.borderColor = 'rgba(99,179,237,0.5)';
  });
});



const revealTargets = document.querySelectorAll(
  '.stat-card, .cred-card, .project-item'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.1 }
);

revealTargets.forEach((el) => {
  // Start hidden and shifted down
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.2s';
  revealObserver.observe(el);
});
