const { copyFileSync, existsSync, mkdirSync, rmSync } = require('node:fs');
const { join } = require('node:path');

const outputDirectory = join(__dirname, '.next');
const siteFiles = ['index.html', 'styles.css', 'translations.json', 'icon.png', 'favicon.ico'];

rmSync(outputDirectory, { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });

for (const file of siteFiles) {
    if (!existsSync(join(__dirname, file))) {
        throw new Error(`Arquivo obrigatório não encontrado: ${file}`);
    }

    copyFileSync(join(__dirname, file), join(outputDirectory, file));
}

// Verificação de domínio do Discord (/.well-known/discord)
const discordFile = join(__dirname, '.well-known', 'discord');

if (!existsSync(discordFile)) {
    throw new Error('Arquivo obrigatório não encontrado: .well-known/discord');
}

mkdirSync(join(outputDirectory, '.well-known'), { recursive: true });
copyFileSync(discordFile, join(outputDirectory, '.well-known', 'discord'));

console.log(`Site estático pronto em ${outputDirectory}`);
