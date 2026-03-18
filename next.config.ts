/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Isso é obrigatório para o GitHub Pages
  images: {
    unoptimized: true, // O GitHub não suporta a otimização de imagens nativa do Next
  },
};

export default nextConfig;