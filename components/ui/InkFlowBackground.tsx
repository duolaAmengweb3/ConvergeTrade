'use client';

export default function InkFlowBackground() {
    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
            {/* Base Background: Deep Xuan Qing Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#111d20_0%,#050505_100%)]" />
        </div>
    );
}
