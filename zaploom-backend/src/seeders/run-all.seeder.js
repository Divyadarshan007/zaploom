/**
 * Run All Seeders
 * Usage: node src/seeders/run-all.seeder.js | npm run seed:all
 */

const { spawn } = require('child_process');
const path = require('path');

const seeders = ['admin.seeder.js', 'blog.seeder.js', 'testimonial.seeder.js', 'page.seeder.js', 'service.seeder.js', 'about.seeder.js', 'portfolio.seeder.js', 'contact.seeder.js', 'settings.seeder.js'];

console.log('🌱 Running all seeders...\n');

function run(i) {
  if (i >= seeders.length) {
    console.log('\n✅ All seeders completed.');
    process.exit(0);
  }
  const file = seeders[i];
  const name = file.replace('.seeder.js', '');
  console.log(`\n📦 ${name}`);
  console.log('─'.repeat(40));

  const child = spawn('node', [path.join(__dirname, file)], { stdio: 'inherit', shell: true });

  child.on('close', (code) => {
    if (code !== 0) {
      console.error(`❌ ${name} failed (${code})`);
      process.exit(1);
    }
    setTimeout(() => run(i + 1), 500);
  });

  child.on('error', (err) => {
    console.error('❌', err);
    process.exit(1);
  });
}

run(0);
