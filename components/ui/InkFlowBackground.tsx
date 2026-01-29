'use client';

import { useEffect, useRef } from 'react';

export default function InkFlowBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        // Configuration
        const particles: Particle[] = [];
        const particleCount = 60;
        const goldDustCount = 40;

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            baseAlpha: number;
            alpha: number;
            phase: number;
            type: 'mist' | 'gold';

            constructor(type: 'mist' | 'gold') {
                this.type = type;
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.phase = Math.random() * Math.PI * 2;

                if (type === 'mist') {
                    // Flowing Qi/Mist
                    this.vx = (Math.random() - 0.5) * 0.3;
                    this.vy = (Math.random() - 0.5) * 0.3 - 0.1; // Slight upward drift
                    this.size = Math.random() * 200 + 100; // Large soft blobs
                    this.baseAlpha = Math.random() * 0.08 + 0.02; // Increased visibility
                    this.alpha = this.baseAlpha;
                } else {
                    // Gold Dust (Cai Qi)
                    this.vx = (Math.random() - 0.5) * 0.8;
                    this.vy = (Math.random() - 0.5) * 0.8;
                    this.size = Math.random() * 2 + 0.5;
                    this.baseAlpha = Math.random() * 0.6 + 0.3;
                    this.alpha = this.baseAlpha;
                }
            }

            update() {
                // Fluid movement
                this.phase += 0.005;
                this.x += this.vx + Math.sin(this.phase) * 0.2;
                this.y += this.vy + Math.cos(this.phase * 0.5) * 0.2;

                // Wrap around
                if (this.x < -this.size * 2) this.x = width + this.size * 2;
                if (this.x > width + this.size * 2) this.x = -this.size * 2;
                if (this.y < -this.size * 2) this.y = height + this.size * 2;
                if (this.y > height + this.size * 2) this.y = -this.size * 2;

                // Breathing/Pulsing effect
                if (this.type === 'mist') {
                    this.alpha = this.baseAlpha + Math.sin(this.phase) * 0.02;
                } else {
                    // Twinkle
                    if (Math.random() > 0.98) {
                        this.alpha = 1;
                    } else {
                        this.alpha += (this.baseAlpha - this.alpha) * 0.1;
                    }
                }
            }

            draw(ctx: CanvasRenderingContext2D) {
                ctx.save();
                ctx.globalAlpha = Math.max(0, this.alpha);
                ctx.beginPath();

                if (this.type === 'mist') {
                    // Mist: Cyber-Taoist gradient
                    // Using a variation of accent-jade (#4a9e8f) but very diffuse
                    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
                    // Core: Cyan/Jade tint
                    gradient.addColorStop(0, 'rgba(74, 158, 143, 0.15)');
                    // Edge: Fade to transparent
                    gradient.addColorStop(0.6, 'rgba(20, 30, 35, 0.05)');
                    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

                    ctx.fillStyle = gradient;
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    // Gold Dust
                    ctx.fillStyle = '#c9a962';
                    ctx.shadowBlur = 4;
                    ctx.shadowColor = '#c9a962';
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
        }

        // Init
        for (let i = 0; i < particleCount; i++) particles.push(new Particle('mist'));
        for (let i = 0; i < goldDustCount; i++) particles.push(new Particle('gold'));

        let animationId: number;
        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.update();
                p.draw(ctx);
            });

            animationId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
            {/* Base Background: Deep Xuan Qing Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#111d20_0%,#050505_100%)]" />
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
            />
        </div>
    );
}
