from flask import Flask, jsonify
from flask_cors import CORS
import json
import csv
import urllib.request
from pathlib import Path
from datetime import datetime

app = Flask(__name__)
CORS(app)

METRICS_FILE  = Path("/home/ichigo/alexandria/ADAM/metrics/current.json")
CSV_PATH      = Path("/home/ichigo/alexandria/ADAM/CLAUDE/bmad-alexandria-methods.csv")
ENERGON_LEDGER = Path("/home/ichigo/alexandria/ADAM/digital-twin-data/energon_ledger.json")

@app.route('/api/metrics', methods=['GET'])
def get_metrics():
    if METRICS_FILE.exists():
        return jsonify(json.loads(METRICS_FILE.read_text()))
    return jsonify({'error': 'No metrics yet'}), 404

@app.route('/api/health', methods=['GET'])
def get_health():
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat(), 'version': '7.0'})

@app.route('/api/validators', methods=['GET'])
def get_validators():
    return jsonify({'count': 3, 'active': 3, 'names': ['aker', 'kheper', 'eve'], 'consensus': 'Hashgraph_DAG'})

@app.route('/api/bmad', methods=['GET'])
def get_bmad():
    systems = []
    if CSV_PATH.exists():
        with open(CSV_PATH) as f:
            for row in csv.DictReader(f):
                systems.append(dict(row))
    return jsonify(systems)

@app.route('/api/energon', methods=['GET'])
def get_energon():
    result = {'sealed_kwh': 0, 'batches': 0, 'active_engine': 'unknown',
              'phase3_kwh': 0, 'phase3_batches': 0, 'port3001': False}

    if ENERGON_LEDGER.exists():
        data = json.loads(ENERGON_LEDGER.read_text())
        result['sealed_kwh'] = data.get('sealed_kwh', 0)
        result['batches']    = len(data.get('batches', []))

    try:
        r = urllib.request.urlopen('http://localhost:3003/api/sealing/stats', timeout=1)
        live = json.loads(r.read())
        result['active_engine']   = live.get('active_engine', 'unknown')
        result['phase3_kwh']      = live.get('phase3', {}).get('total_kwh_sealed', 0)
        result['phase3_batches']  = live.get('phase3', {}).get('batches_sealed', 0)
        result['port3001']        = True
    except Exception:
        pass

    return jsonify(result)

if __name__ == '__main__':
    print("📊 Dashboard API on http://localhost:5001")
    print("   /api/bmad     — 20 BMAD systems")
    print("   /api/energon  — Ledger + live engine")
    app.run(host='0.0.0.0', port=5001, debug=False)
