process.stdin.on('data',d=>process.stdout.write(d.toString().replace(/[a-zA-Z]/g,c=>c<='Z'?c.toLowerCase():c.toUpperCase())))
