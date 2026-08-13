import urllib.request
import urllib.error
import json

url = 'http://localhost:8002/api/v1/predict'

payload = {
    "age": 55,
    "sex": "Male",
    "bmi": 27.5,
    "family_history_cancer": 1,
    "smoking_status": "Former",
    "smoking_pack_years": 15.0,
    "alcohol_units_per_week": 8.0,
    "physical_activity_hours_per_week": 2.5,
    "diet_quality_score": 4.0,
    "diabetes": 0,
    "chronic_inflammation": 1,
    "immune_suppression": 0,
    "air_pollution_exposure": 5.5,
    "occupational_carcinogen_exposure": 1,
    "radiation_exposure": 0
}

data = json.dumps(payload).encode('utf-8')
try:
    req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as response:
        print(response.read().decode('utf-8'))
except urllib.error.URLError as e:
    print(f'Error: {e}')
    if hasattr(e, 'read'):
        print(e.read().decode('utf-8'))
