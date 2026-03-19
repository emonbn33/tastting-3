const { execSync } = require('child_process');
try {
  execSync('npx tsc --noEmit', { stdio: 'pipe' });
  console.log("No TypeScript errors!");
} catch (error) {
  const fs = require('fs');
  fs.writeFileSync('tsc-errors.txt', (error.stdout ? error.stdout.toString() : '') + (error.stderr ? error.stderr.toString() : ''));
  console.log("TypeScript errors written to tsc-errors.txt");
}
