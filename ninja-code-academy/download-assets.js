import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Target Directories
const DIRS = [
  'src/assets/images/courses',
  'src/assets/images/paths',
  'src/assets/images/mentors',
  'src/assets/images/students',
  'src/assets/images/general'
];

// Target Files and Source URLs
const ASSETS = [
  // Courses Banners
  { dest: 'src/assets/images/courses/fullstack.jpg', src: 'https://picsum.photos/id/180/600/400' },
  { dest: 'src/assets/images/courses/dsa.jpg', src: 'https://picsum.photos/id/0/600/400' },
  { dest: 'src/assets/images/courses/datascience.jpg', src: 'https://picsum.photos/id/60/600/400' },
  { dest: 'src/assets/images/courses/machinelearning.jpg', src: 'https://picsum.photos/id/201/600/400' },
  { dest: 'src/assets/images/courses/java.jpg', src: 'https://picsum.photos/id/119/600/400' },
  { dest: 'src/assets/images/courses/python.jpg', src: 'https://picsum.photos/id/3/600/400' },
  { dest: 'src/assets/images/courses/cybersecurity.jpg', src: 'https://picsum.photos/id/370/600/400' },
  { dest: 'src/assets/images/courses/mobile.jpg', src: 'https://picsum.photos/id/160/600/400' },
  { dest: 'src/assets/images/courses/cloud.jpg', src: 'https://picsum.photos/id/48/600/400' },
  { dest: 'src/assets/images/courses/devops.jpg', src: 'https://picsum.photos/id/96/600/400' },
  { dest: 'src/assets/images/courses/uiux.jpg', src: 'https://picsum.photos/id/250/600/400' },
  { dest: 'src/assets/images/courses/systemdesign.jpg', src: 'https://picsum.photos/id/1062/600/400' },

  // General Layout Icons
  { dest: 'src/assets/images/general/hero.jpg', src: 'https://picsum.photos/id/1074/800/600' },
  { dest: 'src/assets/images/general/newsletter.jpg', src: 'https://picsum.photos/id/4/600/400' },
  { dest: 'src/assets/images/general/contact.jpg', src: 'https://picsum.photos/id/373/600/400' },

  // Pathways
  { dest: 'src/assets/images/paths/path_foundation.jpg', src: 'https://picsum.photos/id/2/600/400' },
  { dest: 'src/assets/images/paths/path_fullstack.jpg', src: 'https://picsum.photos/id/180/600/400' },
  { dest: 'src/assets/images/paths/path_data.jpg', src: 'https://picsum.photos/id/60/600/400' },
  { dest: 'src/assets/images/paths/path_mobile.jpg', src: 'https://picsum.photos/id/160/600/400' },

  // Mentors
  { dest: 'src/assets/images/mentors/mentor1.jpg', src: 'https://picsum.photos/id/1025/150/150' },
  { dest: 'src/assets/images/mentors/mentor2.jpg', src: 'https://picsum.photos/id/64/150/150' },
  { dest: 'src/assets/images/mentors/mentor3.jpg', src: 'https://picsum.photos/id/1012/150/150' },
  { dest: 'src/assets/images/mentors/mentor4.jpg', src: 'https://picsum.photos/id/338/150/150' },

  // Testimonials / Students
  { dest: 'src/assets/images/students/student1.jpg', src: 'https://picsum.photos/id/342/150/150' },
  { dest: 'src/assets/images/students/student2.jpg', src: 'https://picsum.photos/id/669/150/150' },
  { dest: 'src/assets/images/students/student3.jpg', src: 'https://picsum.photos/id/1011/150/150' },
  { dest: 'src/assets/images/students/student4.jpg', src: 'https://picsum.photos/id/325/150/150' },
  { dest: 'src/assets/images/students/student5.jpg', src: 'https://picsum.photos/id/65/150/150' }
];

// Recursive downloader with 3xx redirect follower support
function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Follow redirects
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
  console.log("Creating asset directories...");
  for (const dir of DIRS) {
    const fullPath = path.join(__dirname, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  }

  console.log("Starting image downloads...");
  for (const asset of ASSETS) {
    const targetPath = path.join(__dirname, asset.dest);
    console.log(`Downloading ${path.basename(asset.dest)}...`);
    try {
      await downloadFile(asset.src, targetPath);
    } catch (err) {
      console.error(`Failed to download ${path.basename(asset.dest)}: ${err.message}`);
    }
  }
  console.log("All image downloads completed successfully!");
}

main().catch(console.error);
