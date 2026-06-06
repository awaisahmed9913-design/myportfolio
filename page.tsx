@import "tailwindcss";

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  font-family: 'Geist', system-ui, sans-serif;
  background: #0d0d0d;
  color: #ffffff;
}

.font-serif {
  font-family: 'Playfair Display', Georgia, serif;
}

h1, h2, h3 {
  font-family: 'Playfair Display', Georgia, serif;
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #0d0d0d; }
::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeup { animation: fadeUp 0.5s ease both; }
.delay-1 { animation-delay: 0.1s; }
.delay-2 { animation-delay: 0.2s; }
.delay-3 { animation-delay: 0.3s; }
.delay-4 { animation-delay: 0.4s; }
