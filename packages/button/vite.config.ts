import { generateVueConfig } from '../build/build.config';
import UnoCSS from 'unocss/vite';

export default generateVueConfig({}, {
  plugins: [
    UnoCSS() as any,
  ],
});
