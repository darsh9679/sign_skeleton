const fs = require('fs');
const path = require('path');
const {getSiteUrl} = require('./site-url');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist', 'sign-translate', 'browser');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, {recursive: true});
}

function copyDirectory(sourceDir, targetDir) {
  if (!fs.existsSync(sourceDir)) {
    return;
  }

  ensureDir(targetDir);
  for (const entry of fs.readdirSync(sourceDir, {withFileTypes: true})) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
  }
}

function writeRobots(siteUrl) {
  const sourcePath = path.join(rootDir, 'src', 'assets', 'robots.txt');
  const targetPath = path.join(distDir, 'robots.txt');
  const content = fs.readFileSync(sourcePath, 'utf8').replaceAll('https://sign.mt', siteUrl);
  fs.writeFileSync(targetPath, content);
}

function writeOpenSearch(siteUrl) {
  const targetPath = path.join(distDir, 'opensearch.xml');
  const content = `<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>Sign Translate</ShortName>
  <Description>Translate on Sign Translate</Description>
  <Image height="16" type="image/icon" width="16">${siteUrl}/assets/icons/favicon.ico</Image>
  <Url type="text/html" method="get" template="${siteUrl}/?text={searchTerms}&amp;utm_source=opensearch"/>
  <Query role="example" searchTerms="Hello"></Query>
</OpenSearchDescription>
`;

  fs.writeFileSync(targetPath, content);
}

function main() {
  if (!fs.existsSync(distDir)) {
    throw new Error(`Build output not found at ${distDir}`);
  }

  const siteUrl = getSiteUrl();
  copyDirectory(path.join(rootDir, 'src', 'assets', '.well-known'), path.join(distDir, '.well-known'));
  writeRobots(siteUrl);
  writeOpenSearch(siteUrl);

  console.log(`Prepared static hosting assets for ${siteUrl}`);
}

main();
