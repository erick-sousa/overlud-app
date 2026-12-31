const iconSize = 96;

export default async function makeIcon(file: File) {
  const picture = new Image();
  picture.src = URL.createObjectURL(file);
  await picture.decode();

  const { naturalWidth: width, naturalHeight: height } = picture;
  const cropSize = Math.min(width, height);
  const cropLeft = (width - cropSize) / 2;
  const cropTop = (height - cropSize) / 2;

  const canvas = document.createElement("canvas");
  canvas.width = iconSize;
  canvas.height = iconSize;
  const context = canvas.getContext("2d")!;
  context.imageSmoothingQuality = "high";
  context.drawImage(
    picture,
    cropLeft,
    cropTop,
    cropSize,
    cropSize,
    0,
    0,
    iconSize,
    iconSize,
  );

  URL.revokeObjectURL(picture.src);
  return canvas.toDataURL("image/webp");
}
