document.getElementById("summarizeBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  let url = new URL(tab.url);
  let videoId = url.searchParams.get("v");

  if (!videoId) {
    document.getElementById("summary").innerText = "Not a YouTube video.";
    return;
  }

  document.getElementById("summary").innerText = "Fetching summary...";

  try {
    let res = await fetch(`http://127.0.0.1:5000/summarize?video_id=${videoId}`);
    let data = await res.json();
    document.getElementById("summary").innerText = data.summary;
  } catch (err) {
    document.getElementById("summary").innerText = "Error: " + err;
  }
});
