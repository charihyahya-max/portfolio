import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';

// The photo and CV appear automatically once the files are added (restart / rebuild).
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
  define: {
    __HAS_PHOTO__: existsSync('public/images/profile.jpg'),
    __HAS_CV__: existsSync('public/cv/CV_Yahya_Charih.pdf'),
  },
});

