export interface ImageMedia {
  kind?: "image";
  src: string;
  previewSrc?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface VideoMedia {
  kind: "video";
  src: string;
  previewSrc: string;
  poster: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export type PortfolioMedia = ImageMedia | VideoMedia;
