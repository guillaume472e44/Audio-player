const musicsData = [
  { title: "Solar", artist: "Betical", id: 1 },
  { title: "Electric-Feel", artist: "TEEMID", id: 2 },
  { title: "Aurora", artist: "SLUMB", id: 3 },
  { title: "Lost-Colours", artist: "Fakear", id: 4 },
];

const audio = document.querySelector("#audio");

if (audio.canPlayType("audio/mpeg")) {
  const thumb = document.querySelector("#thumb");
  const trackTitle = document.querySelector(".track-Title");
  const trackArtist = document.querySelector(".track-Artist");
  const trackId = document.querySelector(".track-Id");

  const progress = document.querySelector(".progress");
  const bar = document.querySelector(".bar");
  const currentTime = document.querySelector(".current");
  const totalTime = document.querySelector(".time_total");

  const shuffleBtn = document.querySelector("#shuffle");
  const backwardBtn = document.querySelector("#backward");
  const playPauseBtn = document.querySelector("#play_and_pause");
  const forwardBtn = document.querySelector("#forward");

  // player management
  let id = 0;
  let shuffle = false;

  function player() {
    if (id > musicsData.length - 1 || id < 0) id = 0;

    audio.src = `./ressources/music/${musicsData[id].title}.mp3`;
    thumb.src = `./ressources/thumbs/${musicsData[id].title}.png`;
    trackTitle.textContent = musicsData[id].title;
    trackArtist.textContent = musicsData[id].artist;
    trackId.textContent = `${id + 1}/${musicsData.length}`;
  }

  player(id);

  // Play and Pause
  playPauseBtn.addEventListener("click", playAndPause);
  function playAndPause(e) {
    if (audio.paused) {
      audio.play();
      e.target.childNodes[1].src = "./ressources/icons/pause-icon.svg";
    } else {
      audio.pause();
      e.target.childNodes[1].src = "./ressources/icons/play-icon.svg";
    }
  }

  // Au chargement, affichage du temps total du morceau
  audio.addEventListener("loadeddata", () => {
    totalTime.textContent = convertTime(audio.duration);
  });

  // Progress bar et informations temporelles
  audio.addEventListener("timeupdate", () => {
    currentTime.textContent = convertTime(audio.currentTime);
    if (audio.duration) {
      bar.style.width = `${Math.floor(
        (audio.currentTime / audio.duration) * 100
      )}%`;
    }
  });

  function convertTime(msTime) {
    const time = {
      minutes: !Math.floor(msTime / 60) ? "0" : Math.floor(msTime / 60),
      secondes: !Math.ceil(msTime % 60) ? "0" : Math.ceil(msTime % 60),
    };
    return `${time.minutes < 10 ? "0" + time.minutes : time.minutes}:${
      time.secondes < 10 ? "0" + time.secondes : time.secondes
    }`;
  }

  // Seeking
  progress.addEventListener("click", (e) => {
    const clickPosition =
      (e.pageX - progress.offsetLeft) / progress.offsetWidth;
    const clicktime = clickPosition * audio.duration;
    audio.currentTime = clicktime;
  });

  // Backward
  backwardBtn.addEventListener("click", backward);
  function backward() {
    if (!shuffle) {
      id--;
    } else {
      id = getRandomInt(0, musicsData.length, id);
    }

    player();
    audio.play();
  }

  // Forward
  forwardBtn.addEventListener("click", forward);
  audio.addEventListener("ended", forward);
  function forward() {
    if (!shuffle) {
      id++;
    } else {
      id = getRandomInt(0, musicsData.length, id);
    }

    player();
    audio.play();
  }

  // Shuffle
  shuffleBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleBtn.classList.toggle("active");
  });

  function getRandomInt(min, max, current) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    let result = 0;
    while (result === current) {
      result = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
    }
    return result;
  }
}
