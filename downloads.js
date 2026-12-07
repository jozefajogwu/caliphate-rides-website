/* Add the official store URLs or the path to a signed Android APK. */
const downloadOptions = [
  { label: "Google Play", url: "" },
  { label: "App Store", url: "" },
  { label: "Download Android APK", url: "caliphate-rides.apk", directDownload: true },
];

const downloadList = document.querySelector("#download-links");

for (const option of downloadOptions) {
  if (!option.url.trim()) continue;

  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "button primary";
  link.href = option.url;
  link.textContent = option.label;
  if (option.directDownload) link.download = "";
  item.append(link);
  downloadList.append(item);
}

if (downloadList.childElementCount) {
  downloadList.hidden = false;
  document.querySelector("#download-status").hidden = true;
}
