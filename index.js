const fs = require("fs");
const path = require("path");

const artists = [
  {
    name: "dewa19",
    lagu: ["Cemburu.mp3","Hampa.mp3","Kangen.mp3","Risalah Hati.mp3","Syimponi.mp3"]
  },
  {
    name: "ndx",
    lagu: ["kimcil kepolen.mp3","kelingan mantan.mp3","nemen.mp3","pamit kerjo.mp3","wegah pisah.mp3"]
  },
  {
    name: "noah",
    lagu: ["Bintang disurga.mp3","Butiran debu.mp3","ini cinta.mp3","mencari cinta.mp3","Seluruh napas ini.mp3"]
  },
  {
    name: "pancePondang",
    lagu: ["aku rindu padanya.mp3","Begitu indah.mp3","demi aku dan buah hati.mp3","Engkau segalanya.mp3","tuhan izinkanlah.mp3"]
  },
  {
    name: "raisa",
    lagu: ["bahasa kalbu.mp3","Usai didini.mp3","teka teki.mp3","ldr.mp3","biarkanlah.mp3"]
  }
];

const baseDir = path.join(__dirname, "Music");

for (let i = 0; i < artists.length; i++) {
  const artist = artists[i];
  const artistDir = path.join(baseDir, artist.name);

  fs.mkdir(artistDir, { recursive: true }, (err) => {
    if (err) {
      console.error(err);
      return;
    }

    for (let j = 0; j < artist.lagu.length; j++) {
      const songPath = path.join(artistDir, artist.lagu[j]);

      fs.writeFile(songPath, "", (err) => {
        if (err) console.error(err);
      });
    }
  });
}
