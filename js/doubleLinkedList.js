// Creating a node
const listOfMusics = 
[
  {
    artist: "Liana Flores",
    image : "image/rtm.jpg",
    length: 1,
    name : "Rises to the Moon",
    path: "audio/RTM.mp3"
  },
  {
    artist: "Daniel Caesar",
    image : "image/dc.jpg",
    length: 2,
    name : "Get You.",
    path: "audio/DC.mp3"
  },
  {
    artist: "Vaundy",
    image : "image/odo.png.png",
    length: 3,
    name : "Odoriko",
    path: "audio/ODO.mp3"
  },
  {
    artist: "Sista Prod ft.Subvrbs",
    image : "image/eb.jpg",
    length: 4,
    name : "Eyes Blue",
    path: "audio/EB.mp3"
  },
  {
    artist: "Trevor Wesley",
    image : "image/cd.jpg",
    length: 5,
    name : "Chivalry is Dead",
    path: "audio/CD.mp3"
  },
  {
    artist: "Dj Drops",
    image : "image/17.jpg",
    length: 6,
    name : "Remix 2023",
    path: "audio/17.mp3"
  },
  
  {
    artist: "Lany",
    image : "image/lany.png",
    length: 7,
    name : "13",
    path: "audio/lany.mp3"
  },

  {
    artist: "Dj Dulu",
    image : "image/djariel.png",
    length: 8,
    name : "SOMETHING SEKARANG NOTHING 2022 Remix",
    path: "audio/DjAriel.mp3"
  },

  {
    artist: "I Belong to the Zoo",
    image : "image/1.png",
    length: 9,
    name : "Balang Araw",
    path: "audio/1.mp3"
  },
   
  {
    artist: "IV OF SPADES",
    image : "image/2.png",
    length: 10,
    name : "Come inside of my Heart",
    path: "audio/2.mp3"
  },

  {
    artist: "DJ Snake ft. Bipolar Sunshine",
    image : "image/3.png",
    length: 11,
    name : "Middle",
    path: "audio/3.mp3"
  },

  {
    artist: "Richello",
    image : "image/4.png",
    length: 12,
    name : "All we are",
    path: "audio/4.mp3"
  },
   
  {
    artist: "Chainsmoker",
    image : "image/5.png",
    length: 13,
    name : "Roses",
    path: "audio/5.mp3"
  },


 

 
  

]

const musicContainer = document.querySelector('.music');
let active = 1; // Initially set the active song

listOfMusics.forEach((music) => {

  const songDiv = document.createElement('div');
  songDiv.className = `song-${music.length}`;

  const infoDiv = document.createElement('div');
  infoDiv.className = 'info';

  const imageDiv = document.createElement('div');
  imageDiv.className = 'img';
  imageDiv.style.backgroundImage = `url(${music.image})`;

  const titlesDiv = document.createElement('div');
  titlesDiv.className = 'titles';

  const titleH5 = document.createElement('h5');
  titleH5.textContent = music.name;

  const artistP = document.createElement('p');
  artistP.textContent = music.artist;

  titlesDiv.appendChild(titleH5);
  titlesDiv.appendChild(artistP);

  infoDiv.appendChild(imageDiv);
  infoDiv.appendChild(titlesDiv);

  const stateDiv = document.createElement('div');
  stateDiv.className = 'state';

  const iconI = document.createElement('i');
  iconI.className = 'material-icons';
  
  // Check if the current song is active or not
  iconI.textContent = 'play_arrow';
  // if (active === music.length) {
  //   iconI.textContent = 'equalizer';
  //   songDiv.classList.add('active');
  // } else {
    
  // }

  iconI.addEventListener('click', () => {
    // Perform the desired action when the icon is clicked
    setActiveSong(music.length);
    playMusic(music);
    // You can add your own logic here, such as playing the corresponding music
  });

  stateDiv.appendChild(iconI);
  songDiv.appendChild(infoDiv);
  songDiv.appendChild(stateDiv);

  musicContainer.appendChild(songDiv);
});

// Function to set the active song
function setActiveSong(songLength) {
  const songs = document.querySelectorAll('.song');
  songs.forEach((song) => {
    song.classList.remove('active');
  });
  const activeSong = document.querySelector(`.song-${songLength}`);
  activeSong.classList.add('active');
  active = songLength;
}

class Node {
  constructor(artist, image , length, name, path,) {
    this.musicNode = {
      artist: artist,
      image: image,
      length: length,
      name: name,
      path: path,
    };
    this.prev = null;
    this.next = null;
  }
}

// creating double liked list obj and pointer
class DoubllyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
    this.tempPos = null;
  }

  // push node to DLL
  push(artist, image , length, name, path) {
    const newNode = new Node(artist, image , length, name, path);
    if (this.length === 0) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
    this.length++;
  }

  // set position of current node
  // default is pointer of head node
  setDefaulltPointer() {
    this.tempPos = this.head;
  }

  // traverse DLL and return music obj
  traverse(direction) {
    // forward direction
    if (direction === 1 && this.tempPos.next != null) {
      this.tempPos = this.tempPos.next;
      return this.tempPos.musicNode;
    } else if (direction === -1 && this.tempPos.prev != null) {
      //backward direction
      this.tempPos = this.tempPos.prev;
      return this.tempPos.musicNode;
    } else {
      return 0;
    }
  }

  // check for position of node
  nodePosition() {
    if (this.tempPos.next == null) {
      return -1; // last pos
    } else if (this.tempPos.prev == null) {
      return 1; // first pos
    } else {
      return 0; // middle pos
    }
  }
}

// inserting music in double linked list
const dll = new DoubllyLinkedList();

listOfMusics.forEach((music) => {
  dll.push(
    music.artist,
    music.image,
    music.length,
    music.name,
    music.path
  )
})

dll.setDefaulltPointer();
console.log(active)