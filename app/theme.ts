import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#e6f2ff' },
          100: { value: '#b3d7ff' },
          200: { value: '#80bdff' },
          300: { value: '#4da3ff' },
          400: { value: '#1a89ff' },
          500: { value: '#0070f3' },   // メインカラー
          600: { value: '#005bc4' },
          700: { value: '#004795' },
          800: { value: '#003266' },
          900: { value: '#001e37' },
        },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: '{colors.brand.500}' },      // ボタン背景
          contrast: { value: 'white' },                  // ボタン文字
          fg: { value: '{colors.brand.700}' },          // 前景色 (テキスト)
          muted: { value: '{colors.brand.100}' },       // 薄い状態
          subtle: { value: '{colors.brand.200}' },      // 更に薄い
          emphasized: { value: '{colors.brand.600}' },  // Hover 濃色
          focusRing: { value: '{colors.brand.500}' },   // フォーカス輪郭
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
