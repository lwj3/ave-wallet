const createIcon = (size, fillColor = '#4F46E5') => {
  const svg = `
<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" rx="12" fill="${fillColor}"/>
  <path d="M32 16c-8.836 0-16 7.164-16 16s7.164 16 16 16 16-7.164 16-16-7.164-16-16-16zm0 28c-6.627 0-12-5.373-12-12s5.373-12 12-12 12 5.373 12 12-5.373 12-12 12z" fill="white"/>
  <circle cx="32" cy="32" r="4" fill="white"/>
</svg>`;
  
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

// 为不同尺寸生成图标
const sizes = [16, 32, 48, 128];
sizes.forEach(size => {
  console.log(`Icon ${size}x${size}: ${createIcon(size)}`);
});