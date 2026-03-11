const http = require('http');
const orange = "\x1b[38;5;208m";
const reset = "\x1b[0m";
const clearScreen = "\x1b[2J\x1b[H";
const cursorTop = "\x1b[H";
const texteVent = "\x1b[1;37m"; // gras pour bien ressortir

const f1 = [
    "",
    orange + "   ___                  ",
    orange + "   \"._\`-.         (\\-.  ",
    orange + "      '-.\`;.--.___/ _\`> ",
    orange + "         \`\"( )    , )   ",
    orange + "            \\\\----\\-\\   ",
    texteVent + "        it fucken wimdy " + reset
].join('\n');

const f2 = [
    "",
    orange + "    __                  ",
    orange + " .-'  \`-.         (\\-.  ",
    orange + " \`.___.-' ;.--.___/ _\`> ",
    orange + "         \`\"( )    , )   ",
    orange + "            \\\\----\\-\\   ",
    texteVent + "      it fucken wimdy   " + reset
].join('\n');

const f3 = [
    "",
    orange + "                        ",
    orange + "   _.._           (\\-.  ",
    orange + "  \"__ \`-' ;.--.___/ _\`> ",
    orange + "         \`\"( )    , )   ",
    orange + "            \\\\----\\-\\   ",
    texteVent + "    it fucken wimdy     " + reset
].join('\n');

const f4 = [
    "",
    orange + "                        ",
    orange + "  .----.          (\\-.  ",
    orange + "  \`--._.' ;.--.___/ _\`> ",
    orange + "         \`\"( )    , )   ",
    orange + "            \\\\----\\-\\   ",
    texteVent + "      it fucken wimdy   " + reset
].join('\n');

const frames = [f1, f2, f3, f4];

//serveur
const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked', 
        'Connection': 'keep-alive'
    });

    res.write(clearScreen); 
    let i = 0;
    //200ms de tempete
    const interval = setInterval(() => {
        res.write(cursorTop + frames[i % frames.length]);
        i++;
    }, 200);
    req.on('close', () => {
        clearInterval(interval);
    });
});

// Lancement
server.listen(8080, () => {
    console.log("Le serveur 'it fucken wimdy' tourne sur le port 80");
});
