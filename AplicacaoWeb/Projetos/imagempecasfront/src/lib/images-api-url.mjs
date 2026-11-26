const imagesPath = "/v1/images";

export function getImagesApiUrl(configuredUrl = process.env.IMAGES_API_URL) {
  const url = (configuredUrl?.trim() || "http://localhost:8080").replace(
    /\/+$/,
    "",
  );
  return url.endsWith(imagesPath) ? url : `${url}${imagesPath}`;
}
