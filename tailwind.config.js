/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // 赛博科技主题色
                'cyber': {
                    bg: '#050A14',        // 深空蓝黑背景
                    cyan: '#00F0FF',      // 赛博青
                    purple: '#8A2BE2',    // 霓虹紫
                    green: '#00FF41',     // 荧光绿(盈利)
                    red: '#FF0844',       // 警示红(亏损)
                },
            },
            fontFamily: {
                'mono': ['"JetBrains Mono"', 'monospace'],
            },
            backdropBlur: {
                'glass': '12px',
            },
            boxShadow: {
                'cyber-glow': '0 0 20px rgba(0, 240, 255, 0.3)',
                'cyber-glow-strong': '0 0 30px rgba(0, 240, 255, 0.5)',
            },
        },
    },
    plugins: [],
}
