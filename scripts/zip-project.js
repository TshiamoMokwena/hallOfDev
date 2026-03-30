
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

/**
 * Utility script to zip the project contents while excluding large/generated folders.
 */
async function zipProject() {
  const output = fs.createWriteStream(path.join(process.cwd(), 'project.zip'));
  const archive = archiver('zip', {
    zlib: { level: 9 } // Maximum compression
  });

  output.on('close', function() {
    console.log('--------------------------------------------------');
    console.log('Project has been zipped successfully!');
    console.log('Total bytes: ' + archive.pointer());
    console.log('File location: project.zip');
    console.log('--------------------------------------------------');
    console.log('You can now right-click project.zip in the sidebar and select "Download".');
  });

  archive.on('warning', function(err) {
    if (err.code === 'ENOENT') {
      console.warn(err);
    } else {
      throw err;
    }
  });

  archive.on('error', function(err) {
    throw err;
  });

  archive.pipe(output);

  // Add files to the zip, ignoring node_modules and build artifacts
  archive.glob('**/*', {
    ignore: [
      'node_modules/**',
      '.next/**',
      'project.zip',
      '.git/**',
      'dist/**',
      'out/**',
      '.firebase/**'
    ]
  });

  await archive.finalize();
}

zipProject();
