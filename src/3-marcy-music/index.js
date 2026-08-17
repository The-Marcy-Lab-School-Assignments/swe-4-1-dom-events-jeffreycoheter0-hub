const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

const playlistsGrid = document.querySelector('#playlists-grid');

playlists.forEach((playlist) => {
  const playlistCard = document.createElement('li');
  const playlistImg = document.createElement('img');
  const playlistName = document.createElement('p');

  playlistCard.className = 'playlist-card';
  playlistCard.dataset.title = playlist.title;

  playlistImg.src = playlist.image;
  playlistImg.alt = `${playlist.title} playlist cover`;

  playlistName.textContent = playlist.title;

  playlistCard.append(playlistImg, playlistName);
  playlistsGrid.append(playlistCard);
});

const nowPlayingTitle = document.querySelector('#now-playing-title');

playlistsGrid.addEventListener('click', (event) => {
  const clickedCard = event.target.closest('.playlist-card');
  if (!clickedCard) return;

  const previouslySelected = playlistsGrid.querySelector('.playlist-card.selected');
  if (previouslySelected) {
    previouslySelected.classList.remove('selected');
  }

  clickedCard.classList.add('selected');
  nowPlayingTitle.textContent = clickedCard.dataset.title;
});