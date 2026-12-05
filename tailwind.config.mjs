/**
 * Yazı tipleri ve kırılımlar. Renk token'ları src/styles/global.css içindeki
 * @theme bloğunda CSS değişkeni olarak tanımlıdır (koyu/açık mod için).
 */
export default {
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      screens: { xs: '390px' },
    },
  },
};
