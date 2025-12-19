const fs = require('fs');
const path = require('path');



// __dirname : represent the directory name of the current folder


const projectRoot = path.resolve(__dirname, '..');


// source directori to be scanned for assets
const sourceDir = path.join(projectRoot, 'src/pages');


// destination directories for copied assets
const htmlDestDir = path.join(projectRoot, 'public', 'html');
const cssDestDir = path.join(projectRoot, 'public', 'css');


// first delete and recreate destination folders
resetDestinationFolders(htmlDestDir, cssDestDir);

function traverseAnCopyAssets(folderPath){

    // items is an array of fs.Dirent objects
    const items = fs.readdirSync(folderPath , { withFileTypes: true });

    for (const item of items){
        const itemPath = path.join(item.parentPath, item.name);
        if (item.isDirectory()){
            traverseAnCopyAssets(itemPath);
        }
        else if (item.isFile()){
            const ext = path.extname(item.name).toLowerCase();
            if (ext === '.html'){
                copyFileSync( itemPath , htmlDestDir);
            }
            else if (ext === '.css'){
                copyFileSync( itemPath , cssDestDir);
            }
        }
    }
}

function throwDuplicateComponentError(cmpName, filePath) {
  const red = '\x1b[31m';
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';

  console.error(`${red}${bold}✖ BUILD FAILED${reset}`);
  console.error(`${bold}Duplicate Component Name Detected${reset}\n`);
  console.error(`Component name "${cmpName}" is declared more than once.\n`);

  console.error(`${red}${bold}Rule violation:${reset}`);
  console.error(`  • Component names must be globally unique across the project.\n`);

  console.error(`${red}${bold}Impact:${reset}`);
  console.error(`  • Breaks application integrity`);
  console.error(`  • Causes ambiguous routing and asset resolution`);
  console.error(`  • Leads to undefined runtime behavior\n`);

  console.error(`${red}${bold}Location:${reset}`);
  console.error(`  • ${filePath}\n`);

  console.error(`${red}${bold}Resolution:${reset}`);
  console.error(`  • Rename or remove the duplicate component`);
  console.error(`  • Ensure each component has a unique identity\n`);

  process.exit(1);
}


function resetDestinationFolders(htmlDestDir, cssDestDir){
    [htmlDestDir, cssDestDir].forEach(dir => {
        if (fs.existsSync(dir)){
            fs.rmSync(dir, { recursive: true, force: true });
            fs.mkdirSync(dir, { recursive: true });
        }
    });
}

function copyFileSync(_itemPath , _destinationDirectory){

     // absolute path of the file : C:/Users/User/TP/CV_INT/src/pages/.../X/Y.ext
    const fillePathAbs = path.resolve(_itemPath);
    // absolute path of grand parent dir : C:/Users/User/TP/CV_INT/src/pages/...
    const grandParentAbs = path.resolve(path.join(_itemPath, '..', '..'));
    // X/Y.html  => componentAssetPath = X/Y.ext
    const componentAssetPath = path.relative(grandParentAbs, fillePathAbs);

    // componentName = X
    const componentName = componentAssetPath.split(path.sep)[0];


    // check if component name already used inside public/html


    // copy the file into C:/Users/User/TP/CV_INT/public/html/X/Y.html
    const destinationPath = path.join(_destinationDirectory,componentAssetPath);
    const destinationDir = path.dirname(destinationPath);

    // first check if destination directory exists, if exit delete evrything and throw an error
    if (!fs.existsSync(destinationDir)){
        fs.mkdirSync(destinationDir, { recursive: true });
        fs.copyFileSync(fillePathAbs, destinationPath);
    }else {
        throwDuplicateComponentError(componentName, fillePathAbs);
    }
    console.log(`Copied HTML file to: ${destinationPath}`);

}


traverseAnCopyAssets(sourceDir);

console.log('[builder] HTML and CSS files copied successfully');

