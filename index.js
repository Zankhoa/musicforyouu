const image = document.getElementById('cover'),
    title = document.getElementById('music-title'),
    artist = document.getElementById('music-artist'),
    currentTimeEl = document.getElementById('current-time'),
    durationEl = document.getElementById('duration'),
    progress = document.getElementById('progress'),
    playerProgress = document.getElementById('player-progress'),
    prevBtn = document.getElementById('prev'),
    nextBtn = document.getElementById('next'),
    playBtn = document.getElementById('play'),
    background = document.getElementById('bg-img');

const music = new Audio();
const songs = [
    {
        path: 'assets/4.mp3',
        displayName: 'Em Xinh (xinh nhu cau)',
        cover: 'assets/4.jpg',
        artist: 'em Son Tung',
    },
    {
        path: 'assets/chamhoa.mp3',
        displayName: 'Cham hoa',
        cover: 'assets/1.jpg',
        artist: 'em Son Tung',
    },
    {
        path: 'assets/2.mp3',
        displayName: 'Bao tien mot mo binh yen z cau?',
        cover: 'assets/nhonhe.jpg',
        artist: 'to cung khong biet ten =))',
    },
    {
        path: 'assets/5.mp3',
        displayName: 'hai muoi hai (for u)',
        cover: 'assets/5.jpg',
        artist: 'Amee ft Hua Kim Tuyen',
    },
    {
        path: 'assets/dendaybenanh.mp3',
        displayName: 'Den day ben anh',
        cover: 'assets/hay.jpg',
        artist: 'dangrangto',
    },
    {
        path: 'assets/oimatriu.mp3',
        displayName: 'oi mat riuu',
        cover: 'assets/meodethuong.jpg',
        artist: 'The Anh Shinichi ft.Puddingiln',
    },
    {
        path: 'assets/6.mp3',
        displayName: 'hog co nho ten',
        cover: 'assets/6.jpg',
        artist: 'hay nghi rang to hat cho cau nghe di',
    },
    {
        path: 'assets/sayyes.mp3',
        displayName: 'Say Yes',
        cover: 'assets/meo1.jpg',
        artist: 'mot nam mot nu khong biet ten he he',
    },
    {
        path: 'assets/thienlyoi.mp3',
        displayName: 'Thien ly oi',
        cover: 'assets/ogeee.jpg',
        artist: 'jack',
    },
    {
        path: 'assets/forya.mp3',
        displayName: 'for yaa',
        cover: 'assets/2.jpg',
        artist: 'to khong biet ten =))',
    },
    {
        path: 'assets/thangdien.mp3',
        displayName: 'Thang Dien',
        cover: 'assets/cute.jpg',
        artist: 'justasuy',
    },
    {
        path: 'assets/babygoichoanh.mp3',
        displayName: 'babygoichoanh',
        cover: 'assets/anhmeo.jpg',
        artist: 'captain and ume',
    },
    {
        path: 'assets/dancinginthedark.mp3',
        displayName: 'Dancing in the dark',
        cover: 'assets/cup1.jpg',
        artist: 'soobin hoang son',
    },
    {
        path: 'assets/digiuatroirucro.mp3',
        displayName: 'ruc ro nhu cau nhe hehee',
        cover: 'assets/iuthuongminh.jpg',
        artist: 'i dont know assist',
    },
    {
        path: 'assets/3.mp3',
        displayName: 'Mot chut cho tinh iu',
        cover: 'assets/3.jpg',
        artist: 'Miu Le',
    },
    {
        path: 'assets/7.mp3',
        displayName: 'Everything Goes on (vui len naoo)',
        cover: 'assets/7.jpg',
        artist: 'Remind',
    },
     {
        path: 'assets/1.mp3',
        displayName: 'Bat Nhac Len',
        cover: 'assets/1.jpg',
        artist: 'Hieuthu2 ft Harmonie',
    },
];

let musicIndex = 0;
let isPlaying = false;

function togglePlay() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    isPlaying = true;
    // Change play button icon
    playBtn.classList.replace('fa-play', 'fa-pause');
    // Set button hover title
    playBtn.setAttribute('title', 'Pause');
    music.play();
}

function pauseMusic() {
    isPlaying = false;
    // Change pause button icon
    playBtn.classList.replace('fa-pause', 'fa-play');
    // Set button hover title
    playBtn.setAttribute('title', 'Play');
    music.pause();
}

function loadMusic(song) {
    music.src = song.path;
    title.textContent = song.displayName;
    artist.textContent = song.artist;
    image.src = song.cover;
    background.src = song.cover;
}

function changeMusic(direction) {
    musicIndex = (musicIndex + direction + songs.length) % songs.length;
    loadMusic(songs[musicIndex]);
    playMusic();
}

function updateProgressBar() {
    const { duration, currentTime } = music;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    const formatTime = (time) => String(Math.floor(time)).padStart(2, '0');
    durationEl.textContent = `${formatTime(duration / 60)}:${formatTime(duration % 60)}`;
    currentTimeEl.textContent = `${formatTime(currentTime / 60)}:${formatTime(currentTime % 60)}`;
}

function setProgressBar(e) {
    const width = playerProgress.clientWidth;
    const clickX = e.offsetX;
    music.currentTime = (clickX / width) * music.duration;
}

playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', () => changeMusic(-1));
nextBtn.addEventListener('click', () => changeMusic(1));
music.addEventListener('ended', () => changeMusic(1));
music.addEventListener('timeupdate', updateProgressBar);
playerProgress.addEventListener('click', setProgressBar);

loadMusic(songs[musicIndex]);