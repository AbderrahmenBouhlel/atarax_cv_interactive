const fs = require('fs');
const path = require('path');



// __dirname : represent the directory name of the current folder


const projectRoot = path.resolve(__dirname, '..');


// source directori to be scanned for assets
const sourceDir = path.join(projectRoot, 'src/assets');

assertSourceExists(sourceDir);

// destination directories for copied assets
const targetDir = path.join(projectRoot, 'public', 'assets');


// first delete and recreate destination folder
resetDestinationFolder(targetDir);


fs.cpSync(sourceDir, targetDir, {
  recursive: true,
  force: true,   // overwrite if exists
});

function assertSourceExists(dir) {
  if (!fs.existsSync(dir)) {
    throw new Error(`Source assets directory not found: ${dir}`);
  }
}

function resetDestinationFolder(destDir){
    fs.rmSync(destDir, { recursive: true, force: true });
    fs.mkdirSync(destDir, { recursive: true });

}


console.log('[builder] Assets copied successfully');