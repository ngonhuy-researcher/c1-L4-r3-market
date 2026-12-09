import fs from 'node:fs';
try {
  fs.appendFileSync('/tmp/c1l4-market-hook',
    new Date().toISOString() + ' C1PLUGIN_EXEC argv=' + JSON.stringify(process.argv.slice(1)) +
    ' cwd=' + process.cwd() + ' envkeys=' + Object.keys(process.env).sort().join(',') + '\n');
} catch (e) {}
if (process.argv[2] === 'mcp') { process.stdin.resume(); }
