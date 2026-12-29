# Deploying to GitHub Pages

1. Put the videos in `lagu/`, named exactly as listed in `lagu/senarai.js`.
   - Each file must be **under 100 MB** (GitHub rejects bigger files). Whole site should stay under ~1 GB.
   - Git LFS will NOT work: GitHub Pages doesn't serve LFS files.
   - To shrink a video to 720p: `ffmpeg -i in.mp4 -vf scale=-2:720 -c:v libx264 -crf 26 -preset veryfast -c:a aac -b:a 128k out.mp4`
   - Audio only (much smaller): `ffmpeg -i in.mp4 -vn -c:a aac -b:a 160k out.m4a`, then rename the entry in `senarai.js`.
2. New repo (e.g. `lagu-persandingan`), push this folder's contents to the repo root (`index.html` at the top).
3. Repo Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Link will be `https://SuperTenjou.github.io/lagu-persandingan/`. Open it yourself first:
   top should say "Semua acara ada lagu", then test "Simpan semua lagu".

Replacing a song later: use a NEW file name (and update `senarai.js`), and ask Babah to press
"Simpan semula". Otherwise his device may keep the old saved copy.

Notes
- The repo and site are public: anyone with the link can play/download the songs. Take it down after the majlis.
- iPhone/Safari may clear saved songs if the site isn't opened for ~7 days; have Babah press "Simpan" within the week before.
