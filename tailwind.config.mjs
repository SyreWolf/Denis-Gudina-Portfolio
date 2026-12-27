/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				coffee: { DEFAULT: '#80512b', dark: '#2a201a' },
				sand: '#dcc6a6',
				graphite: { DEFAULT: '#1d1d1d', dark: '#131313', light: '#272727' },
			},
		},
	},
	plugins: [],
}
