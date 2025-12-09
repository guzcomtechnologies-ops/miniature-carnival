// Example operational JavaScript tool for parsing logs
function parseLog(logData) {
    const lines = logData.split('\n');
    return lines.map(line => {
        const [timestamp, level, ...messageParts] = line.split(' ');
        const message = messageParts.join(' ');
        return { timestamp, level, message };
    });
}

module.exports = { parseLog };