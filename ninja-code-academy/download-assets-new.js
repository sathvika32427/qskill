import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TARGET_DIR = 'src/assets/images';

const ASSETS = [
  // User requested direct banners
  { dest: 'hero.jpg', src: 'https://picsum.photos/id/1074/800/600' },
  { dest: 'dsa.jpg', src: 'https://picsum.photos/id/0/600/400' },
  { dest: 'webdev.jpg', src: 'https://picsum.photos/id/180/600/400' },
  { dest: 'python.jpg', src: 'https://picsum.photos/id/3/600/400' },
  { dest: 'java.jpg', src: 'https://picsum.photos/id/119/600/400' },
  { dest: 'datascience.jpg', src: 'https://picsum.photos/id/60/600/400' },
  { dest: 'ml.jpg', src: 'https://picsum.photos/id/201/600/400' },
  { dest: 'ai.jpg', src: 'https://picsum.photos/id/677/600/400' },
  { dest: 'flutter.jpg', src: 'https://picsum.photos/id/160/600/400' },
  { dest: 'cybersecurity.jpg', src: 'https://picsum.photos/id/370/600/400' },
  { dest: 'cloud.jpg', src: 'https://picsum.photos/id/48/600/400' },
  { dest: 'devops.jpg', src: 'https://picsum.photos/id/96/600/400' },
  { dest: 'uiux.jpg', src: 'https://picsum.photos/id/250/600/400' },
  { dest: 'systemdesign.jpg', src: 'https://picsum.photos/id/1062/600/400' },

  // Supplementary visual illustrations
  { dest: 'newsletter.jpg', src: 'https://picsum.photos/id/4/600/400' },
  { dest: 'contact.jpg', src: 'https://picsum.photos/id/373/600/400' },
  { dest: 'path_foundation.jpg', src: 'https://picsum.photos/id/2/600/400' },
  { dest: 'path_fullstack.jpg', src: 'https://picsum.photos/id/180/600/400' },
  { dest: 'path_data.jpg', src: 'https://picsum.photos/id/60/600/400' },
  { dest: 'path_mobile.jpg', src: 'https://picsum.photos/id/160/600/400' },

  // Mentors
  { dest: 'mentor1.jpg', src: 'https://picsum.photos/id/1025/150/150' },
  { dest: 'mentor2.jpg', src: 'https://picsum.photos/id/64/150/150' },
  { dest: 'mentor3.jpg', src: 'https://picsum.photos/id/1012/150/150' },
  { dest: 'mentor4.jpg', src: 'https://picsum.photos/id/338/150/150' },

  // Students/Testimonials
  { dest: 'student1.jpg', src: 'https://picsum.photos/id/342/150/150' },
  { dest: 'student2.jpg', src: 'https://picsum.photos/id/669/150/150' },
  { dest: 'student3.jpg', src: 'https://picsum.photos/id/1011/150/150' },
  { dest: 'student4.jpg', src: 'https://picsum.photos/id/325/150/150' },
  { dest: 'student5.jpg', src: 'https://picsum.photos/id/65/150/150' }
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to load '${url}' with status code: ${res.statusCode}`));
        return;
      }
      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function main() {
  const dirPath = path.join(__dirname, TARGET_DIR);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  console.log("Downloading images directly to flat directory...");
  for (const asset of ASSETS) {
    const targetPath = path.join(dirPath, asset.dest);
    console.log(`Downloading ${asset.dest}...`);
    try {
      await downloadFile(asset.src, targetPath);
    } catch (err) {
      console.error(`Failed to download ${asset.dest}: ${err.message}`);
    }
  }
  console.log("All direct flat downloads finished successfully!");
}

main().catch(console.error);
