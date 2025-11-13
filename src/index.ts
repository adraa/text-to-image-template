export default {
  async fetch(request, env) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DORKSENSE - Neobrutalist Experience</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Space Grotesk', sans-serif;
            background: #FFFEF2;
            overflow-x: hidden;
        }

        /* Neobrutalist styles */
        .neo-border {
            border: 4px solid #000;
            box-shadow: 8px 8px 0px #000;
        }

        .neo-border-thick {
            border: 6px solid #000;
            box-shadow: 12px 12px 0px #000;
        }

        .neo-shadow {
            box-shadow: 6px 6px 0px #000;
        }

        .neo-shadow-hover {
            transition: all 0.2s ease;
        }

        .neo-shadow-hover:hover {
            transform: translate(4px, 4px);
            box-shadow: 2px 2px 0px #000;
        }

        .mono-font {
            font-family: 'DM Mono', monospace;
        }

        /* Scroll animations */
        .scroll-animate {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .scroll-animate.active {
            opacity: 1;
            transform: translateY(0);
        }

        .scroll-rotate {
            opacity: 0;
            transform: rotate(-5deg) scale(0.9);
            transition: all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .scroll-rotate.active {
            opacity: 1;
            transform: rotate(0deg) scale(1);
        }

        .scroll-slide-left {
            opacity: 0;
            transform: translateX(-100px);
            transition: all 0.8s ease-out;
        }

        .scroll-slide-left.active {
            opacity: 1;
            transform: translateX(0);
        }

        .scroll-slide-right {
            opacity: 0;
            transform: translateX(100px);
            transition: all 0.8s ease-out;
        }

        .scroll-slide-right.active {
            opacity: 1;
            transform: translateX(0);
        }

        /* Floating animation */
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(3deg); }
        }

        .float-animate {
            animation: float 3s ease-in-out infinite;
        }

        /* Glitch effect */
        @keyframes glitch {
            0% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
            100% { transform: translate(0); }
        }

        .glitch:hover {
            animation: glitch 0.3s infinite;
        }

        /* Gradient backgrounds */
        .gradient-1 {
            background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
        }

        .gradient-2 {
            background: linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%);
        }

        .gradient-3 {
            background: linear-gradient(135deg, #A8E6CF 0%, #FFD3B6 100%);
        }

        .gradient-4 {
            background: linear-gradient(135deg, #FF8B94 0%, #FFAAA5 100%);
        }

        .gradient-5 {
            background: linear-gradient(135deg, #B4A7D6 0%, #D4A5A5 100%);
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 12px;
        }

        ::-webkit-scrollbar-track {
            background: #FFFEF2;
            border-left: 2px solid #000;
        }

        ::-webkit-scrollbar-thumb {
            background: #FF6B6B;
            border: 2px solid #000;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: #4ECDC4;
        }

        /* Rotating shapes */
        @keyframes rotate-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        .rotate-slow {
            animation: rotate-slow 20s linear infinite;
        }

        /* Pulse animation */
        @keyframes pulse-scale {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }

        .pulse-scale {
            animation: pulse-scale 2s ease-in-out infinite;
        }

        /* Decorative elements */
        .deco-circle {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            border: 4px solid #000;
            position: absolute;
        }

        .deco-square {
            width: 80px;
            height: 80px;
            border: 4px solid #000;
            position: absolute;
        }

        /* Text styles */
        .text-outline {
            text-shadow:
                -2px -2px 0 #000,
                2px -2px 0 #000,
                -2px 2px 0 #000,
                2px 2px 0 #000;
        }

        .sticker {
            transform: rotate(-3deg);
            display: inline-block;
        }

        /* Grid pattern background */
        .grid-bg {
            background-image:
                repeating-linear-gradient(0deg, transparent, transparent 49px, #000 49px, #000 51px),
                repeating-linear-gradient(90deg, transparent, transparent 49px, #000 49px, #000 51px);
            background-size: 50px 50px;
            opacity: 0.05;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
            .neo-border {
                box-shadow: 4px 4px 0px #000;
            }

            .neo-border-thick {
                border: 4px solid #000;
                box-shadow: 6px 6px 0px #000;
            }

            .deco-circle, .deco-square {
                display: none;
            }
        }
    </style>
</head>
<body class="relative">
    <!-- Grid Background -->
    <div class="grid-bg fixed inset-0 pointer-events-none z-0"></div>

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        <!-- Decorative elements -->
        <div class="deco-circle gradient-1 top-20 left-10 float-animate" style="animation-delay: 0s;"></div>
        <div class="deco-square gradient-2 bottom-40 right-20 rotate-slow"></div>
        <div class="deco-circle gradient-4 top-1/3 right-10" style="width: 60px; height: 60px; animation: float 4s ease-in-out infinite;"></div>

        <div class="max-w-6xl w-full z-10 scroll-animate">
            <div class="text-center mb-12">
                <div class="inline-block neo-border-thick bg-yellow-300 px-8 py-4 mb-8 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                    <span class="mono-font text-sm md:text-base font-bold tracking-widest">EST. 2025</span>
                </div>
                <h1 class="text-7xl md:text-9xl font-bold mb-6 glitch">
                    <span class="inline-block sticker text-pink-500">D</span><span class="inline-block sticker text-cyan-500">O</span><span class="inline-block sticker text-yellow-400">R</span><span class="inline-block sticker text-green-400">K</span><span class="inline-block sticker text-purple-500">S</span><span class="inline-block sticker text-orange-500">E</span><span class="inline-block sticker text-blue-500">N</span><span class="inline-block sticker text-red-500">S</span><span class="inline-block sticker text-teal-500">E</span>
                </h1>
                <div class="neo-border bg-white inline-block px-6 py-3 transform rotate-1">
                    <p class="mono-font text-lg md:text-xl font-medium">WHERE CREATIVITY MEETS CHAOS</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                <div class="neo-border gradient-1 p-6 neo-shadow-hover cursor-pointer pulse-scale">
                    <div class="text-6xl mb-4">🚀</div>
                    <h3 class="text-2xl font-bold mb-2">LAUNCH</h3>
                    <p class="mono-font text-sm">Blast off into digital dimensions</p>
                </div>
                <div class="neo-border gradient-2 p-6 neo-shadow-hover cursor-pointer pulse-scale" style="animation-delay: 0.2s;">
                    <div class="text-6xl mb-4">⚡</div>
                    <h3 class="text-2xl font-bold mb-2">ENERGY</h3>
                    <p class="mono-font text-sm">Raw power in every pixel</p>
                </div>
                <div class="neo-border gradient-3 p-6 neo-shadow-hover cursor-pointer pulse-scale" style="animation-delay: 0.4s;">
                    <div class="text-6xl mb-4">🎨</div>
                    <h3 class="text-2xl font-bold mb-2">CREATE</h3>
                    <p class="mono-font text-sm">Design beyond boundaries</p>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section class="relative py-20 px-4 bg-black text-white">
        <div class="max-w-6xl mx-auto">
            <div class="scroll-slide-left">
                <h2 class="text-5xl md:text-7xl font-bold mb-12 text-outline" style="color: #FFE66D;">WHAT IS DORKSENSE?</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="scroll-slide-right space-y-6">
                    <div class="neo-border bg-pink-500 p-8 transform -rotate-1">
                        <h3 class="text-3xl font-bold mb-4">IT'S A VIBE</h3>
                        <p class="text-lg leading-relaxed">A digital playground where bold meets beautiful, where structure meets spontaneity, where YOU meet unlimited creative potential.</p>
                    </div>
                    <div class="neo-border bg-cyan-400 text-black p-8 transform rotate-2">
                        <h3 class="text-3xl font-bold mb-4">IT'S A MOVEMENT</h3>
                        <p class="text-lg leading-relaxed">Breaking free from boring, predictable design. We're here to shake things up and make the web weird again.</p>
                    </div>
                </div>

                <div class="scroll-slide-left space-y-6">
                    <div class="neo-border bg-yellow-300 text-black p-8 transform rotate-1">
                        <h3 class="text-3xl font-bold mb-4">IT'S A STATEMENT</h3>
                        <p class="text-lg leading-relaxed">Neobrutalism isn't just a style—it's an attitude. Raw, honest, unapologetically bold. No smooth gradients, no subtle shadows. Just pure, unfiltered design energy.</p>
                    </div>
                    <div class="neo-border bg-green-400 text-black p-8 transform -rotate-2">
                        <h3 class="text-3xl font-bold mb-4">IT'S YOU</h3>
                        <p class="text-lg leading-relaxed">Every dork, every creative, every misfit who dares to be different. This is your space to experiment, explore, and express.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Grid -->
    <section class="relative py-20 px-4">
        <div class="deco-circle gradient-5 top-10 right-40" style="width: 120px; height: 120px; animation: float 5s ease-in-out infinite;"></div>

        <div class="max-w-6xl mx-auto">
            <div class="scroll-animate text-center mb-16">
                <h2 class="text-5xl md:text-7xl font-bold mb-6">FEATURES THAT SLAP</h2>
                <div class="neo-border bg-white inline-block px-6 py-3">
                    <p class="mono-font text-lg">No cap, these features are fire 🔥</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="scroll-animate neo-border bg-purple-400 p-6 hover:bg-purple-500 transition-colors">
                    <div class="text-4xl mb-4">💎</div>
                    <h4 class="text-xl font-bold mb-2">PREMIUM</h4>
                    <p class="mono-font text-sm">Top-tier quality</p>
                </div>
                <div class="scroll-animate neo-border bg-orange-400 p-6 hover:bg-orange-500 transition-colors" style="transition-delay: 0.1s;">
                    <div class="text-4xl mb-4">🎯</div>
                    <h4 class="text-xl font-bold mb-2">PRECISE</h4>
                    <p class="mono-font text-sm">Pixel perfect</p>
                </div>
                <div class="scroll-animate neo-border bg-red-400 p-6 hover:bg-red-500 transition-colors" style="transition-delay: 0.2s;">
                    <div class="text-4xl mb-4">🌈</div>
                    <h4 class="text-xl font-bold mb-2">COLORFUL</h4>
                    <p class="mono-font text-sm">Vibrant vibes</p>
                </div>
                <div class="scroll-animate neo-border bg-blue-400 p-6 hover:bg-blue-500 transition-colors" style="transition-delay: 0.3s;">
                    <div class="text-4xl mb-4">⚙️</div>
                    <h4 class="text-xl font-bold mb-2">POWERFUL</h4>
                    <p class="mono-font text-sm">Unstoppable force</p>
                </div>
                <div class="scroll-animate neo-border bg-teal-400 p-6 hover:bg-teal-500 transition-colors" style="transition-delay: 0.4s;">
                    <div class="text-4xl mb-4">🎪</div>
                    <h4 class="text-xl font-bold mb-2">FUN</h4>
                    <p class="mono-font text-sm">Pure entertainment</p>
                </div>
                <div class="scroll-animate neo-border bg-pink-400 p-6 hover:bg-pink-500 transition-colors" style="transition-delay: 0.5s;">
                    <div class="text-4xl mb-4">🔮</div>
                    <h4 class="text-xl font-bold mb-2">MYSTICAL</h4>
                    <p class="mono-font text-sm">Beyond reality</p>
                </div>
                <div class="scroll-animate neo-border bg-lime-400 p-6 hover:bg-lime-500 transition-colors" style="transition-delay: 0.6s;">
                    <div class="text-4xl mb-4">🎭</div>
                    <h4 class="text-xl font-bold mb-2">DRAMATIC</h4>
                    <p class="mono-font text-sm">Over the top</p>
                </div>
                <div class="scroll-animate neo-border bg-amber-400 p-6 hover:bg-amber-500 transition-colors" style="transition-delay: 0.7s;">
                    <div class="text-4xl mb-4">🌟</div>
                    <h4 class="text-xl font-bold mb-2">STELLAR</h4>
                    <p class="mono-font text-sm">Out of this world</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Manifesto Section -->
    <section class="relative py-20 px-4 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500">
        <div class="max-w-4xl mx-auto">
            <div class="scroll-rotate neo-border-thick bg-white p-12 text-center">
                <h2 class="text-4xl md:text-6xl font-bold mb-8">THE DORKSENSE MANIFESTO</h2>
                <div class="space-y-4 text-left mono-font text-lg">
                    <p class="scroll-animate">→ We believe in BOLD over boring</p>
                    <p class="scroll-animate" style="transition-delay: 0.1s;">→ We choose CHAOS over conformity</p>
                    <p class="scroll-animate" style="transition-delay: 0.2s;">→ We embrace WEIRD over normal</p>
                    <p class="scroll-animate" style="transition-delay: 0.3s;">→ We celebrate INDIVIDUAL over identical</p>
                    <p class="scroll-animate" style="transition-delay: 0.4s;">→ We champion AUTHENTIC over artificial</p>
                    <p class="scroll-animate" style="transition-delay: 0.5s;">→ We demand IMPACT over invisibility</p>
                </div>
                <div class="mt-12">
                    <button class="neo-border bg-yellow-300 px-12 py-6 text-2xl font-bold neo-shadow-hover glitch">
                        JOIN THE REVOLUTION
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="relative py-20 px-4 bg-cyan-400">
        <div class="max-w-6xl mx-auto">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div class="scroll-animate neo-border bg-white p-8 text-center">
                    <div class="text-5xl font-bold mb-2">∞</div>
                    <p class="mono-font text-sm">POSSIBILITIES</p>
                </div>
                <div class="scroll-animate neo-border bg-yellow-300 p-8 text-center" style="transition-delay: 0.1s;">
                    <div class="text-5xl font-bold mb-2">100%</div>
                    <p class="mono-font text-sm">AWESOME</p>
                </div>
                <div class="scroll-animate neo-border bg-pink-400 p-8 text-center" style="transition-delay: 0.2s;">
                    <div class="text-5xl font-bold mb-2">24/7</div>
                    <p class="mono-font text-sm">CREATIVE</p>
                </div>
                <div class="scroll-animate neo-border bg-green-400 p-8 text-center" style="transition-delay: 0.3s;">
                    <div class="text-5xl font-bold mb-2">0</div>
                    <p class="mono-font text-sm">BORING</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Gallery Section -->
    <section class="relative py-20 px-4">
        <div class="max-w-6xl mx-auto">
            <div class="scroll-animate text-center mb-16">
                <h2 class="text-5xl md:text-7xl font-bold mb-6">VISUAL CHAOS</h2>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div class="scroll-slide-left neo-border gradient-1 h-64 flex items-center justify-center text-4xl">
                    🎨
                </div>
                <div class="scroll-slide-right neo-border gradient-2 h-64 flex items-center justify-center text-4xl">
                    🚀
                </div>
                <div class="scroll-slide-left neo-border gradient-3 h-64 flex items-center justify-center text-4xl">
                    ⚡
                </div>
                <div class="scroll-slide-right neo-border gradient-4 h-64 flex items-center justify-center text-4xl">
                    🌈
                </div>
                <div class="scroll-slide-left neo-border gradient-5 h-64 flex items-center justify-center text-4xl">
                    💎
                </div>
                <div class="scroll-slide-right neo-border gradient-1 h-64 flex items-center justify-center text-4xl">
                    🔥
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="relative py-32 px-4 bg-black text-white overflow-hidden">
        <div class="deco-circle bg-yellow-300 top-10 left-20 rotate-slow" style="width: 150px; height: 150px;"></div>
        <div class="deco-square bg-pink-500 bottom-20 right-40 float-animate"></div>

        <div class="max-w-4xl mx-auto text-center relative z-10">
            <div class="scroll-animate">
                <h2 class="text-6xl md:text-8xl font-bold mb-8 text-outline" style="color: #4ECDC4;">READY TO GET WEIRD?</h2>
                <p class="text-2xl md:text-3xl mb-12 mono-font">The future of design is NOW.</p>

                <div class="flex flex-col md:flex-row gap-6 justify-center items-center">
                    <button class="neo-border bg-cyan-400 text-black px-12 py-6 text-2xl font-bold neo-shadow-hover glitch">
                        START NOW
                    </button>
                    <button class="neo-border bg-pink-500 text-white px-12 py-6 text-2xl font-bold neo-shadow-hover glitch">
                        LEARN MORE
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="relative py-12 px-4 bg-yellow-300 border-t-8 border-black">
        <div class="max-w-6xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                    <h3 class="text-2xl font-bold mb-4">DORKSENSE</h3>
                    <p class="mono-font text-sm">Breaking the internet, one pixel at a time.</p>
                </div>
                <div>
                    <h4 class="text-xl font-bold mb-4">LINKS</h4>
                    <ul class="mono-font text-sm space-y-2">
                        <li><a href="#" class="hover:underline">→ About</a></li>
                        <li><a href="#" class="hover:underline">→ Work</a></li>
                        <li><a href="#" class="hover:underline">→ Contact</a></li>
                        <li><a href="#" class="hover:underline">→ Blog</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-xl font-bold mb-4">SOCIAL</h4>
                    <ul class="mono-font text-sm space-y-2">
                        <li><a href="#" class="hover:underline">→ Twitter</a></li>
                        <li><a href="#" class="hover:underline">→ Instagram</a></li>
                        <li><a href="#" class="hover:underline">→ GitHub</a></li>
                        <li><a href="#" class="hover:underline">→ Discord</a></li>
                    </ul>
                </div>
            </div>

            <div class="neo-border bg-white p-6 text-center">
                <p class="mono-font font-bold">© 2025 DORKSENSE. ALL RIGHTS RESERVED. STAY WEIRD. 🚀</p>
            </div>
        </div>
    </footer>

    <script>
        // Smooth scroll animation observer
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        // Observe all animated elements
        document.querySelectorAll('.scroll-animate, .scroll-rotate, .scroll-slide-left, .scroll-slide-right').forEach(el => {
            observer.observe(el);
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add parallax effect to decorative elements
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.deco-circle, .deco-square');

            parallaxElements.forEach((el, index) => {
                const speed = (index + 1) * 0.5;
                el.style.transform = \`translateY(\${scrolled * speed}px)\`;
            });
        });

        // Random color change on button hover
        const buttons = document.querySelectorAll('button');
        const colors = ['bg-cyan-400', 'bg-pink-500', 'bg-yellow-300', 'bg-green-400', 'bg-purple-500', 'bg-orange-400'];

        buttons.forEach(button => {
            const originalColor = button.classList[1];
            button.addEventListener('mouseenter', () => {
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                button.classList.remove(originalColor);
                button.classList.add(randomColor);
            });
            button.addEventListener('mouseleave', () => {
                button.classList.remove(...colors);
                button.classList.add(originalColor);
            });
        });

        // Easter egg: Konami code
        let konamiCode = [];
        const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

        window.addEventListener('keydown', (e) => {
            konamiCode.push(e.key);
            konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);

            if (konamiCode.join('').includes(konamiSequence.join(''))) {
                document.body.style.animation = 'glitch 0.3s infinite';
                setTimeout(() => {
                    document.body.style.animation = '';
                    alert('🎉 ULTIMATE DORK MODE ACTIVATED! 🎉');
                }, 2000);
            }
        });

        // Cursor trail effect
        let cursorTrail = [];
        const maxTrailLength = 10;

        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth > 768) { // Only on desktop
                const trail = document.createElement('div');
                trail.style.cssText = \`
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: \${colors[Math.floor(Math.random() * colors.length)].replace('bg-', '')};
                    border-radius: 50%;
                    pointer-events: none;
                    left: \${e.clientX}px;
                    top: \${e.clientY}px;
                    z-index: 9999;
                    opacity: 0.7;
                    transition: opacity 0.5s;
                \`;
                document.body.appendChild(trail);
                cursorTrail.push(trail);

                if (cursorTrail.length > maxTrailLength) {
                    const oldTrail = cursorTrail.shift();
                    oldTrail.style.opacity = '0';
                    setTimeout(() => oldTrail.remove(), 500);
                }

                setTimeout(() => {
                    trail.style.opacity = '0';
                }, 100);
            }
        });
    </script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  },
} satisfies ExportedHandler<Env>;
