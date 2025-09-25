import {heroui} from "@heroui/react"

/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/react/dist/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@carmall/ui/dist/**/*.{js,ts,jsx,tsx}'
  ],
  plugins: [heroui()],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#d71313',
          light: '#f23535',
          'dark': '#a50d0d',
          'hover': '#c01111',
          'active': '#8f0b0b',
          'focus': 'rgba(215, 19, 19, 0.25)',
        },
        secondary: {
          DEFAULT: '#0c124c',
          light: '#2131c1',  // Giữ lại màu xanh nhạt cũ làm màu light
          'dark': '#080a30',
          'hover': '#1e2a7a',
          'active': '#060828',
        },
        success: {
          DEFAULT: '#00ab55',
          light: '#ddf5f0',
          'dark-light': 'rgba(0,171,85,.15)',
        },
        danger: {
          DEFAULT: '#e7515a',
          light: '#fff5f5',
          'dark-light': 'rgba(231,81,90,.15)',
        },
        warning: {
          DEFAULT: '#e2a03f',
          light: '#fff9ed',
          'dark-light': 'rgba(226,160,63,.15)',
        },
        info: {
          DEFAULT: '#2196f3',
          light: '#e7f7ff',
          'dark-light': 'rgba(33,150,243,.15)',
        },
        dark: {
          DEFAULT: '#0c124c',
          light: '#4c5177',
          'hover': '#1e2a7a',
          'active': '#080a30',
        },
        light: {
          DEFAULT: '#FFFFFF',
          dark: '#F5F5F5',
          'hover': '#f9f9f9',
        },
        white: {
          DEFAULT: '#ffffff',
          light: '#e0e6ed',
          dark: '#888ea8',
        },
        // --- Nền ---
        'bg-body':        '#F5F5F5',     // Nền body (light)
        'bg-card':        '#FFFFFF',     // Nền card sản phẩm (light)
        'bg-header':      '#0C124C',     // Nền header/footer (light)
        'border-card':    '#E0E0E0',     // Viền card
        
        // --- Chữ ---
        'text-main':      '#1A1A1A',     // Chữ chính (light)
        'text-secondary': '#555555',     // Chữ phụ (light)
        'text-on-cta':    '#FFFFFF',     // Văn bản trên CTA
        'text-link':      '#d71313',     // Link / hover text (màu đỏ)
        'text-heading':   '#0c124c',     // Màu tiêu đề (xanh đậm)
        
        // --- CTA ---
        'cta':            '#D71313',     // Màu CTA chính
        'cta-hover':      '#A50D0D',     // Hover CTA
        
        // --- Thông báo / Khuyến mãi ---
        'notice':         '#FFD700',     // Flash sale, banner
        
        // --- Icon ---
        'icon-main':      '#333333',     // Icon trên nền sáng
        'icon-primary':   '#d71313',     // Icon màu chính
        'icon-secondary': '#0c124c',     // Icon màu phụ
        
        // --- DARK MODE ---
        // Đặt prefix 'dark:' khi sử dụng
        'dark:bg-body':        '#18181b',
        'dark:bg-card':        '#23272f',
        'dark:bg-header':      '#0C124C', // Giữ nguyên nếu muốn header luôn xanh đậm
        'dark:border-card':    '#23272f',
        'dark:text-main':      '#F5F5F5',
        'dark:text-secondary': '#BBBBBB',
        'dark:text-on-cta':    '#FFFFFF',
        'dark:text-link':      '#f23535',
        'dark:text-heading':   '#dfe6f7',
        'dark:cta':            '#D71313',
        'dark:cta-hover':      '#A50D0D',
        'dark:notice':         '#FFA500',
        'dark:icon-main':      '#F5F5F5',
        'dark:icon-primary':   '#f23535',
        'dark:icon-secondary': '#dfe6f7',
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
        heading: ['var(--font-montserrat)', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'sans-serif'],
      },
      boxShadow: {
        '3xl': '0 2px 2px rgb(224 230 237 / 46%), 1px 6px 7px rgb(224 230 237 / 46%)',
        'primary': '0 4px 10px rgba(215, 19, 19, 0.3)',
        'secondary': '0 4px 10px rgba(12, 18, 76, 0.2)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'hover': '0 6px 15px rgba(0, 0, 0, 0.1)',
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' }
        },
        'slide-out': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' }
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        'fade-out': {
          '0%': { opacity: 1 },
          '100%': { opacity: 0 }
        },
      },
      animation: {
        'slide-in': 'slide-in 0.3s ease-out',
        'slide-out': 'slide-out 0.3s ease-in',
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-out': 'fade-out 0.3s ease-in',
      },
    },
  },
  darkMode: "class",
  plugins: [heroui({
    layout: {
      radius: {
        small: "3px",
        medium: "6px",
        large: "10px",
      },
    },
  })],
  safelist: [
    'bg-dark-light', 'grid-cols-4',
    'w-10','w-12', 'w-14', 'w-16', 'w-20',
    'h-10','h-12', 'h-14', 'h-16', 'h-20',
    'bg-gradient-to-r', 'from-primary', 'to-primary-light',
    'from-secondary', 'to-secondary-light', 'from-secondary', 'to-secondary-dark',
    'from-primary', 'to-dark',
    'from-[#0c124c]', 'to-[#1e2a7a]',
  ],
}

module.exports = config;