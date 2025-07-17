const path = require('path');
const { spawn } = require('child_process');

// 👇 FIXED path to point to ml/predict_lstm.py relative to this file
const pyPath = path.resolve(__dirname, '../../ml/predict_lstm.py');

function runLSTM(airportSeries) {
  return new Promise((resolve, reject) => {
    const py = spawn('python', [pyPath], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let data = '';
    let error = '';

    py.stdout.on('data', (chunk) => (data += chunk.toString()));
    py.stderr.on('data', (chunk) => (error += chunk.toString()));

    py.on('close', (code) => {
      if (code === 0) {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed);
        } catch (err) {
          reject(`❌ JSON parse error: ${err}\nRaw Output:\n${data}`);
        }
      } else {
        reject(`❌ Python process exited with code ${code}\nPYTHON ERR: ${error}`);
      }
    });

    py.stdin.write(JSON.stringify(airportSeries));
    py.stdin.end();
  });
}

module.exports = runLSTM;
