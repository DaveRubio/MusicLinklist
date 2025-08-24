// Variables
const musicTitle = document.querySelector(".music-info");
const artistName = document.querySelector(".artist-info");
const coverImage = document.querySelector(".cover");

// playpause previous next
const prevBtn = document.querySelector(".previous-btn-wrapper");
const nextBtn = document.querySelector(".next-btn-wrapper");
const playPauseBtn = document.querySelector(".play-pause-btn-wrapper");

// timer config
let currentTime = document.querySelector(".current-time");
let musicSlider = document.querySelector(".music-slider");
let endTime = document.querySelector(".total-duration");

// volume
let volumeSlider = document.querySelector(".volume-slider");

// flag for play pause
let isPlaying = false;

// create new music object and set default music
let musicObj = document.createElement("audio");
musicObj.src =
  "https://drive.google.com/uc?export=download&id=1W_lJxZFr7KUe3noTA3lOjMIhQCPAFlAT"

// Update music slider
setInterval(updateMusicSlider, 500);

// update color for prev and next btn
changePrevNextColor();

/* ** Event Listner for various events ** */

// event listner for play pause
playPauseBtn.addEventListener("click", () => {
  // console.log(musicObj.duration);
  playpauseTrack();
});

function playMusic(music) {
  active = music.length
  isPlaying = false;
  musicObj.src = music.path;
  playpauseTrack();
  changeMusicTitle(music.name);
  changeArtistName(music.artist);
  changeCoverImage(music.image);
  changePrevNextColor();
}
// event listner for next music button
nextBtn.addEventListener("click", () => {
  isPlaying = false;
  const resultObj = dll.traverse(1);

  if (resultObj != 0) {
    musicObj.src = resultObj.path;
    playpauseTrack();
  }
  changeMusicTitle(resultObj.name);
  changeArtistName(resultObj.artist);
  changeCoverImage(resultObj.image);
  changePrevNextColor();
});

// event listner for previous button
prevBtn.addEventListener("click", () => {
  isPlaying = false;
  const resultObj = dll.traverse(-1);

  if (resultObj != 0) {
    musicObj.src = resultObj.path;
    playpauseTrack();
  }
  changeMusicTitle(resultObj.name);
  changeArtistName(resultObj.artist);
  changeCoverImage(resultObj.image);
  changePrevNextColor();
});

// event listner for changing volume of music
// event listner for changing position of music
musicSlider.addEventListener("change", () => {
  changeMusicPos();
});

volumeSlider.addEventListener("change", () => {
  musicObj.volume = volumeSlider.value / 100;
});

musicObj.addEventListener("ended", playNextSong);
