
const tracks = [
  {
    title: "Daydreams",
    artist: "Lo-Fi Beats",
    src: "music/song1.mp3",
    initials: "DB",
  },
  {
    title: "Moonlight Drive",
    artist: "Chillhop",
    src: "music/song2.mp3",
    initials: "MD",
  },
  {
    title: "Night City",
    artist: "Synthwave",
    src: "music/song3.mp3",
    initials: "NC",
  },
];

// ========= ELEMENT REFERENCES =========
const playPauseBtn = document.getElementById("play-pause-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const trackArt = document.getElementById("track-art");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");

const nowPlayingIndexEl = document.getElementById("now-playing-index");
const totalSongsEl = document.getElementById("total-songs");
const playlistCountEl = document.getElementById("playlist-count");
const playlistEl = document.getElementById("playlist");
const autoplayCheckbox = document.getElementById("autoplay");

// ========= AUDIO OBJECT =========
const audio = new Audio();
let currentTrackIndex = 0;
let isPlaying = false;

// ========= INITIAL SETUP =========
totalSongsEl.textContent = tracks.length.toString();
playlistCountEl.textContent = `${tracks.length} songs`;

// Build playlist UI
tracks.forEach((track, index) => {
  const item = document.createElement("div");
  item.classList.add("playlist-item");
  item.dataset.index = index;

  const titleEl = document.createElement("div");
  titleEl.classList.add("playlist-title");
  titleEl.textContent = track.title;

  const artistEl = document.createElement("div");
  artistEl.classList.add("playlist-artist");
  artistEl.textContent = track.artist;

  item.appendChild(titleEl);
  item.appendChild(artistEl);
  playlistEl.appendChild(item);

  item.addEventListener("click", () => {
    loadTrack(index);
    playTrack();
  });
});

function highlightActivePlaylistItem() {
  document.querySelectorAll(".playlist-item").forEach((item) => {
    item.classList.remove("active");
  });

  const activeItem = playlistEl.querySelector(
    `.playlist-item[data-index="${currentTrackIndex}"]`
  );

  if (activeItem) activeItem.classList.add("active");
}

// Format seconds -> mm:ss
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// Load selected track details into UI
function loadTrack(index) {
  currentTrackIndex = index;
  const track = tracks[index];
  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  trackArt.textContent = track.initials || "♫";
  nowPlayingIndexEl.textContent = index + 1;
  highlightActivePlaylistItem();
}

// Play and Pause functions
function playTrack() {
  audio
    .play()
    .then(() => {
      isPlaying = true;
      playPauseBtn.textContent = "⏸";
    })
    .catch((err) => {
      console.error("Error playing audio:", err);
    });
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = "▶";
}

function togglePlayPause() {
  if (!audio.src) {
    loadTrack(currentTrackIndex);
  }
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

// Next & Previous
function nextTrack() {
  currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
  loadTrack(currentTrackIndex);
  playTrack();
}

function prevTrack() {
  currentTrackIndex =
    (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrackIndex);
  playTrack();
}

// ========= EVENT LISTENERS =========

playPauseBtn.addEventListener("click", togglePlayPause);
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);

// Update progress bar + current time
audio.addEventListener("timeupdate", () => {
  progress.max = audio.duration || 0;
  progress.value = audio.currentTime;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

// Show duration when metadata is ready
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
  progress.max = audio.duration || 0;
});

// Seek when user changes progress slider
progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});

// Volume control
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

// Autoplay next track when current ends
audio.addEventListener("ended", () => {
  isPlaying = false;
  playPauseBtn.textContent = "▶";
  if (autoplayCheckbox.checked) {
    nextTrack();
  }
});

// Load first track info (no autoplay)
loadTrack(currentTrackIndex);
