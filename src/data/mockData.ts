import { CodeSnippet, DiagnosticProblem, FileNode, OutlineSymbol, PythonPackage, ScopeVariable } from '../types';

export const INITIAL_FILES: FileNode[] = [
  {
    id: 'root-weather-app',
    name: 'Weather App',
    path: '/Weather App',
    type: 'folder',
    isOpen: true,
    childrenIds: ['file-main-py', 'file-api-py', 'file-config-py', 'file-utils-py', 'file-readme-md', 'file-reqs-txt'],
  },
  {
    id: 'file-main-py',
    name: 'main.py',
    path: '/Weather App/main.py',
    type: 'file',
    parentId: 'root-weather-app',
    language: 'python',
    content: `"""
PyLite IDE - Weather Analytics Application
Demonstrates Python functionality running seamlessly in the browser.
"""

import sys
import time
from api import WeatherClient
from config import API_KEY, DEFAULT_CITY, UNITS
from utils import format_temperature, calculate_humidity_index, log_event

def main():
    print("=" * 50)
    print(" ☀️ Welcome to PyLite Weather Analytics Engine")
    print(f" Python Runtime: {sys.version.split()[0]} (Pyodide Wasm Ready)")
    print("=" * 50)
    
    log_event("INFO", f"Initializing WeatherClient for default city: '{DEFAULT_CITY}'")
    client = WeatherClient(api_key=API_KEY, units=UNITS)
    
    print(f"\\n[1/3] Fetching current weather for '{DEFAULT_CITY}'...")
    weather = client.get_current_weather(DEFAULT_CITY)
    
    formatted_temp = format_temperature(weather["temp_c"], UNITS)
    hum_index = calculate_humidity_index(weather["temp_c"], weather["humidity"])
    
    print(f"  📍 Location:   {weather['city']}, {weather['country']}")
    print(f"  🌡️ Temp:       {formatted_temp} (Feels like {weather['feels_like_c']}°C)")
    print(f"  💧 Humidity:   {weather['humidity']}% (Comfort Index: {hum_index})")
    print(f"  💨 Wind Speed: {weather['wind_kph']} km/h")
    print(f"  ☁️ Condition:  {weather['condition']}")
    
    print("\\n[2/3] Generating 5-day forecast simulation...")
    forecast = client.get_forecast(DEFAULT_CITY, days=5)
    for day in forecast:
        temp_str = format_temperature(day["avg_temp_c"], UNITS)
        print(f"  📅 {day['date']}: High {day['high_c']}°C | Low {day['low_c']}°C | {day['condition']}")

    print("\\n[3/3] Execution completed successfully!")
    log_event("SUCCESS", "All tasks executed without errors.")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: 'file-api-py',
    name: 'api.py',
    path: '/Weather App/api.py',
    type: 'file',
    parentId: 'root-weather-app',
    language: 'python',
    content: `"""
Weather API Client Module
Handles simulated REST requests and mock weather data retrieval.
"""

import random
from typing import Dict, List, Any

class WeatherClient:
    def __init__(self, api_key: str, units: str = "metric"):
        self.api_key = api_key
        self.units = units
        self.base_url = "https://api.pylite-weather.org/v1"

    def get_current_weather(self, city: str) -> Dict[str, Any]:
        """Simulates an HTTP request to fetch current weather data."""
        # Unused variable simulation for lint test
        unused_temp_cache = 24.5
        
        return {
            "city": city.capitalize(),
            "country": "US",
            "temp_c": 22.4,
            "feels_like_c": 21.8,
            "humidity": 62,
            "wind_kph": 14.2,
            "condition": "Partly Cloudy",
            "timestamp": "2026-07-31 12:00:00"
        }

    def get_forecast(self, city: str, days: int = 5) -> List[Dict[str, Any]]:
        """Generates mock forecast records for N days."""
        conditions = ["Sunny", "Partly Cloudy", "Rain Showers", "Clear", "Overcast"]
        results = []
        for i in range(1, days + 1):
            avg_temp = round(20 + random.uniform(-4, 5), 1)
            results.append({
                "date": f"Day +{i}",
                "avg_temp_c": avg_temp,
                "high_c": round(avg_temp + 3.5, 1),
                "low_c": round(avg_temp - 4.2, 1),
                "condition": random.choice(conditions)
            })
        return results
`,
  },
  {
    id: 'file-config-py',
    name: 'config.py',
    path: '/Weather App/config.py',
    type: 'file',
    parentId: 'root-weather-app',
    language: 'python',
    content: `"""
Global Configuration Settings
"""

API_KEY = "pylite_demo_secret_key_9982341"
DEFAULT_CITY = "San Francisco"
UNITS = "metric"  # "metric" or "imperial"
LOG_LEVEL = "DEBUG"
CACHE_EXPIRY_SECONDS = 300
ENABLE_MOCK_ANIMATIONS = True
`,
  },
  {
    id: 'file-utils-py',
    name: 'utils.py',
    path: '/Weather App/utils.py',
    type: 'file',
    parentId: 'root-weather-app',
    language: 'python',
    content: `"""
Utility Helper Functions
"""

from datetime import datetime

def format_temperature(temp_c: float, units: str = "metric") -> str:
    """Formats temperature float with unit symbol."""
    if units == "imperial":
        temp_f = (temp_c * 9/5) + 32
        return f"{temp_f:.1f}°F"
    return f"{temp_c:.1f}°C"

def calculate_humidity_index(temp_c: float, humidity: int) -> str:
    """Simple comfort classification based on temperature and relative humidity."""
    if humidity > 80:
        return "Humid / Sticky"
    elif humidity < 30:
        return "Dry"
    else:
        return "Optimal / Comfortable"

def log_event(level: str, message: str) -> None:
    """Logs timestamped event message to console."""
    now = datetime.now().strftime("%H:%M:%S")
    print(f"[{now}] [{level}] {message}")
`,
  },
  {
    id: 'file-readme-md',
    name: 'README.md',
    path: '/Weather App/README.md',
    type: 'file',
    parentId: 'root-weather-app',
    language: 'markdown',
    content: `# PyLite IDE - Weather Analytics App 🌤️

Welcome to **PyLite IDE**, a VS Code inspired lightweight Python development environment running entirely inside your browser!

## Features

- 🐍 **Full Python Editor**: Syntax highlighting, lint diagnostics, code folding, auto-indentation.
- 📦 **Package Manager**: Simulate installing PyPI packages like \`numpy\`, \`requests\`, \`pandas\`.
- ⚡ **Mock Execution**: Hit **Run** (\`Ctrl+Enter\`) to execute scripts and see formatted output.
- 🛠️ **Command Palette**: Press \`Ctrl+Shift+P\` to search and execute commands.
- 🎨 **8 Themes**: Switch between VS Dark, GitHub Dark, One Dark, Dracula, Nord, Cyber Blue, and more!
- 📂 **Multi-file Navigation**: Full file tree with tab management, split views, and unsaved indicators.

## Getting Started

1. Open \`main.py\` in the editor.
2. Click the **Run** button at the top right or press \`Ctrl+Enter\`.
3. Check the **Terminal** and **Output** panels at the bottom.
4. Experiment with installing packages in the **Packages** sidebar panel!
`,
  },
  {
    id: 'file-reqs-txt',
    name: 'requirements.txt',
    path: '/Weather App/requirements.txt',
    type: 'file',
    parentId: 'root-weather-app',
    language: 'plaintext',
    content: `requests>=2.31.0
numpy>=1.26.0
pandas>=2.1.0
python-dateutil>=2.8.2
pydantic>=2.5.0
`,
  },
];

export const MOCK_PACKAGES: PythonPackage[] = [
  {
    name: 'numpy',
    version: '1.26.4',
    description: 'Fundamental package for array computing and scientific mathematical operations in Python.',
    installed: true,
    installedVersion: '1.26.4',
    size: '14.2 MB',
    category: 'Scientific',
    isPopular: true,
    author: 'NumPy Developers',
  },
  {
    name: 'pandas',
    version: '2.2.1',
    description: 'Powerful data structures for data analysis, time series, and statistics.',
    installed: true,
    installedVersion: '2.2.1',
    size: '22.8 MB',
    category: 'Data Science',
    isPopular: true,
    author: 'pandas development team',
  },
  {
    name: 'requests',
    version: '2.31.0',
    description: 'Simple, elegant HTTP library for Python built for human beings.',
    installed: true,
    installedVersion: '2.31.0',
    size: '1.8 MB',
    category: 'Networking',
    isPopular: true,
    author: 'Kenneth Reitz',
  },
  {
    name: 'matplotlib',
    version: '3.8.3',
    description: 'Comprehensive library for creating static, animated, and interactive visualizations in Python.',
    installed: false,
    size: '18.5 MB',
    category: 'Visualization',
    isPopular: true,
    author: 'John D. Hunter',
  },
  {
    name: 'scipy',
    version: '1.12.0',
    description: 'Fundamental algorithms for scientific computing in Python.',
    installed: false,
    size: '34.1 MB',
    category: 'Scientific',
    isPopular: true,
    author: 'SciPy Developers',
  },
  {
    name: 'scikit-learn',
    version: '1.4.1',
    description: 'Simple and efficient tools for predictive data analysis and machine learning.',
    installed: false,
    size: '28.4 MB',
    category: 'Machine Learning',
    isPopular: true,
    author: 'scikit-learn developers',
  },
  {
    name: 'fastapi',
    version: '0.110.0',
    description: 'High performance web framework for building APIs with Python based on standard type hints.',
    installed: false,
    size: '4.2 MB',
    category: 'Web',
    isPopular: true,
    author: 'Sebastián Ramírez',
  },
  {
    name: 'pydantic',
    version: '2.6.4',
    description: 'Data validation and settings management using Python type annotations.',
    installed: true,
    installedVersion: '2.6.4',
    size: '3.1 MB',
    category: 'Validation',
    isPopular: true,
    author: 'Samuel Colvin',
  },
  {
    name: 'beautifulsoup4',
    version: '4.12.3',
    description: 'Screen-scraping library designed for quick turnaround projects like parsing HTML and XML.',
    installed: false,
    size: '850 KB',
    category: 'Web Scraping',
    isPopular: false,
    author: 'Leonard Richardson',
  },
  {
    name: 'sympy',
    version: '1.12',
    description: 'Python library for symbolic mathematics.',
    installed: false,
    size: '11.4 MB',
    category: 'Mathematics',
    isPopular: false,
    author: 'SymPy Development Team',
  },
];

export const MOCK_SNIPPETS: CodeSnippet[] = [
  {
    id: 'snip-for-loop',
    title: 'For Loop with Enumerate',
    description: 'Iterate over a sequence with element index',
    category: 'control_flow',
    code: `for index, item in enumerate(items):
    print(f"[{index}] Processing {item}")
`,
  },
  {
    id: 'snip-while-loop',
    title: 'While Loop with Condition',
    description: 'Standard while loop with safety break',
    category: 'control_flow',
    code: `counter = 0
max_retries = 5
while counter < max_retries:
    print(f"Attempt {counter + 1}/{max_retries}...")
    counter += 1
`,
  },
  {
    id: 'snip-function',
    title: 'Function with Type Hints',
    description: 'Clean function definition with type annotations and docstring',
    category: 'functions',
    code: `def process_data(data: list[dict], threshold: float = 0.5) -> dict:
    """
    Filters and aggregates data entries above a numerical threshold.
    """
    valid_items = [item for item in data if item.get('score', 0) >= threshold]
    return {
        'total_processed': len(data),
        'accepted_count': len(valid_items),
        'items': valid_items
    }
`,
  },
  {
    id: 'snip-class',
    title: 'Object Class with Constructor',
    description: 'Object-oriented class with __init__ and string representation',
    category: 'classes',
    code: `class UserProfile:
    def __init__(self, username: str, email: str, is_active: bool = True):
        self.username = username
        self.email = email
        self.is_active = is_active

    def deactivate(self) -> None:
        self.is_active = False

    def __repr__(self) -> str:
        return f"<UserProfile {self.username} ({self.email})>"
`,
  },
  {
    id: 'snip-dataclass',
    title: 'DataClass Definition',
    description: 'Modern @dataclass structure with default values',
    category: 'classes',
    code: `from dataclasses import dataclass, field
from datetime import datetime

@dataclass
class SensorReading:
    sensor_id: str
    value: float
    unit: str = "Celsius"
    timestamp: datetime = field(default_factory=datetime.now)

    @property
    def is_warning(self) -> bool:
        return self.value > 80.0
`,
  },
  {
    id: 'snip-if-main',
    title: 'Main Entry Guard',
    description: 'Standard python script entry point guard',
    category: 'control_flow',
    code: `def main():
    print("Application entry point initialized.")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: 'snip-try-except',
    title: 'Try / Except Error Handling',
    description: 'Robust error handling block with cleanup finally statement',
    category: 'control_flow',
    code: `try:
    result = 100 / value
except ZeroDivisionError:
    print("Error: Cannot divide by zero.")
    result = 0
except Exception as e:
    print(f"Unexpected error occurred: {e}")
    raise
finally:
    print("Cleanup operations completed.")
`,
  },
  {
    id: 'snip-dict-comp',
    title: 'Dictionary Comprehension',
    description: 'Construct dictionary using concise inline loop',
    category: 'data_structures',
    code: `squared_map = {x: x**2 for x in range(1, 10) if x % 2 == 0}
print("Squared even numbers:", squared_map)
`,
  },
  {
    id: 'snip-decorator',
    title: 'Execution Time Decorator',
    description: 'Function timing decorator measuring runtime performance',
    category: 'utilities',
    code: `import time
from functools import wraps

def time_it(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = (time.perf_counter() - start) * 1000
        print(f"⏱️ [{func.__name__}] Executed in {elapsed:.2f} ms")
        return result
    return wrapper
`,
  },
];

export const INITIAL_DIAGNOSTICS: DiagnosticProblem[] = [
  {
    id: 'diag-1',
    fileId: 'file-api-py',
    fileName: 'api.py',
    line: 16,
    column: 9,
    message: "Local variable 'unused_temp_cache' is assigned to but never used (W0612)",
    severity: 'warning',
    code: 'W0612',
  },
  {
    id: 'diag-2',
    fileId: 'file-main-py',
    fileName: 'main.py',
    line: 8,
    column: 1,
    message: "'config.LOG_LEVEL' imported but not utilized in main loop (F401)",
    severity: 'info',
    code: 'F401',
  },
];

export const INITIAL_OUTLINE: OutlineSymbol[] = [
  {
    id: 'out-1',
    name: 'WeatherClient',
    kind: 'class',
    line: 8,
    children: [
      { id: 'out-1-1', name: '__init__(api_key, units)', kind: 'function', line: 9 },
      { id: 'out-1-2', name: 'get_current_weather(city)', kind: 'function', line: 14 },
      { id: 'out-1-3', name: 'get_forecast(city, days)', kind: 'function', line: 28 },
    ],
  },
  { id: 'out-2', name: 'main()', kind: 'function', line: 12 },
  { id: 'out-3', name: 'DEFAULT_CITY', kind: 'variable', line: 6 },
];

export const INITIAL_SCOPE_VARIABLES: ScopeVariable[] = [
  { name: 'DEFAULT_CITY', type: 'str', value: '"San Francisco"', scope: 'global' },
  { name: 'UNITS', type: 'str', value: '"metric"', scope: 'global' },
  { name: 'client', type: 'WeatherClient', value: '<WeatherClient object at 0x7f8a12>', scope: 'local' },
  { name: 'weather', type: 'dict', value: '{city: "San Francisco", temp_c: 22.4, humidity: 62}', scope: 'local' },
  { name: 'forecast', type: 'list', value: '[5 items]', scope: 'local' },
  { name: 'formatted_temp', type: 'str', value: '"22.4°C"', scope: 'local' },
];
