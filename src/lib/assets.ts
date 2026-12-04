/** Caminho de imagem em public/images respeitando o `base` do Vite (GitHub Pages usa /zmt-ptn/). */
export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`
