const locationsDB = {
  'Washington': {
    'Arlington': {
      Car: {
        Fastest: ['Wilson Blvd', 'Route 50', 'Clarendon Ave'],
        Scenic: ['Riverwalk', 'Courthouse Loop', 'Potomac View']
      },
      Bike: {
        Fastest: ['Bike Lane 1', 'Main St Bike Path', 'Bridge Lane'],
        Scenic: ['River Trail', 'Park Trail', 'Historic Loop']
      },
      Walk: {
        Fastest: ['Wilson Sidewalk', 'Route 50 Walk', 'Clarendon Walk'],
        Scenic: ['River Trail Walk', 'Courthouse Walk', 'Potomac Path']
      }
    },
    'Georgetown': {
      Car: {
        Fastest: ['M St NW', 'Canal Rd', 'Wisconsin Ave'],
        Scenic: ['Waterfront', 'Georgetown Loop', 'C&O Canal']
      },
      Bike: {
        Fastest: ['Bike Express', 'Waterfront Path', 'Bridge Lane'],
        Scenic: ['Canal Path', 'Historic District Loop', 'Park Trail']
      },
      Walk: {
        Fastest: ['M St Walk', 'Canal Sidewalk', 'Wisconsin Walk'],
        Scenic: ['Waterfront Walk', 'C&O Canal Path', 'Park Loop']
      }
    }
  },

  'New York': {
    'Manhattan': {
      Car: {
        Fastest: ['FDR Drive', 'Broadway', '5th Ave'],
        Scenic: ['Central Park', 'Hudson River Drive', 'Times Square Loop']
      },
      Bike: {
        Fastest: ['Bike Lane 1', 'Hudson Bike Path', 'Queensboro Bridge'],
        Scenic: ['Central Park Bike', 'River Bike Path', 'Historic Streets']
      },
      Walk: {
        Fastest: ['Broadway Walk', '5th Ave Walk', 'FDR Walkway'],
        Scenic: ['Central Park Walk', 'Riverwalk', 'Times Square Walk']
      }
    },
    'Brooklyn': {
      Car: {
        Fastest: ['Brooklyn Bridge', 'Flatbush Ave', 'Atlantic Ave'],
        Scenic: ['Prospect Park', 'Brooklyn Heights', 'Waterfront Loop']
      },
      Bike: {
        Fastest: ['Bike Express', 'Flatbush Bike Lane', 'Bridge Path'],
        Scenic: ['Prospect Park Loop', 'Brooklyn Waterfront Trail', 'Historic Streets']
      },
      Walk: {
        Fastest: ['Flatbush Walk', 'Atlantic Ave Walk', 'Bridge Sidewalk'],
        Scenic: ['Prospect Park Walk', 'Waterfront Walk', 'Brooklyn Heights Path']
      }
    }
  }
};


const explanationsDB = {
  // Washington - Arlington
  'Wilson Blvd': 'Main artery for fast car travel in Arlington',
  'Route 50': 'Highway for quick commute',
  'Clarendon Ave': 'City street with minimal stops',
  'Riverwalk': 'Scenic route along the river',
  'Courthouse Loop': 'Passes local landmarks',
  'Potomac View': 'Beautiful river views',

  // Washington - Georgetown
  'M St NW': 'Quick route in Georgetown',
  'Canal Rd': 'Along the canal for faster travel',
  'Wisconsin Ave': 'Main thoroughfare through Georgetown',
  'Waterfront': 'Scenic waterfront drive',
  'Georgetown Loop': 'Historic neighborhood loop',
  'C&O Canal': 'Pass the canal and enjoy the view',

  // Washington - Bike
  'Bike Lane 1': 'Dedicated bike lane in Arlington',
  'Main St Bike Path': 'Safe biking along main streets',
  'Bridge Lane': 'Connects neighborhoods via bridge',
  'River Trail': 'Biking trail along the river',
  'Park Trail': 'Biking through scenic parks',
  'Historic Loop': 'Bike route covering historical landmarks',

  // Washington - Walk
  'Wilson Sidewalk': 'Sidewalk along Wilson Blvd',
  'Route 50 Walk': 'Walking path along Route 50',
  'Clarendon Walk': 'Pedestrian-friendly streets in Clarendon',
  'River Trail Walk': 'Walking trail by the river',
  'Courthouse Walk': 'Walk around Courthouse area',
  'Potomac Path': 'Scenic pedestrian path along the Potomac',

  // New York - Manhattan
  'FDR Drive': 'Fast highway along the east side',
  'Broadway': 'Famous main street route',
  '5th Ave': 'Iconic avenue with moderate traffic',
  'Central Park': 'Scenic ride through Central Park',
  'Hudson River Drive': 'Views along Hudson River',
  'Times Square Loop': 'Pass through Times Square and landmarks',

  // New York - Manhattan Bike
  'Hudson Bike Path': 'Dedicated bike path along Hudson River',
  'Queensboro Bridge': 'Bike bridge route connecting Manhattan and Queens',
  'Central Park Bike': 'Scenic biking through Central Park',
  'River Bike Path': 'Biking along the river',
  'Historic Streets': 'Bike through Manhattan’s historic streets',

  // New York - Manhattan Walk
  'Broadway Walk': 'Walk along Broadway',
  '5th Ave Walk': 'Walking along the iconic 5th Avenue',
  'FDR Walkway': 'Pedestrian path along FDR Drive',
  'Central Park Walk': 'Walking paths in Central Park',
  'Riverwalk': 'Scenic riverside walk',
  'Times Square Walk': 'Walk through Times Square',

  // New York - Brooklyn
  'Brooklyn Bridge': 'Quick bridge connection between Manhattan and Brooklyn',
  'Flatbush Ave': 'Fast car route through Brooklyn',
  'Atlantic Ave': 'Main street in Brooklyn with few stops',
  'Prospect Park': 'Scenic park in Brooklyn',
  'Brooklyn Heights': 'Historic neighborhood in Brooklyn',
  'Waterfront Loop': 'Ride along Brooklyn waterfront',

  // Brooklyn - Bike
  'Bike Express': 'Fast bike lane through Brooklyn',
  'Flatbush Bike Lane': 'Dedicated bike lane along Flatbush Ave',
  'Bridge Path': 'Bike route across bridges',
  'Prospect Park Loop': 'Scenic biking loop in Prospect Park',
  'Brooklyn Waterfront Trail': 'Bike trail along waterfront',
  
  // Brooklyn - Walk
  'Flatbush Walk': 'Pedestrian path along Flatbush Ave',
  'Atlantic Ave Walk': 'Walking along Atlantic Ave',
  'Bridge Sidewalk': 'Sidewalk across bridges',
  'Prospect Park Walk': 'Walking paths in Prospect Park',
  'Waterfront Walk': 'Walking along Brooklyn waterfront',
  'Brooklyn Heights Path': 'Scenic walk through historic Brooklyn Heights'
};




let currentRoute = [];
let transportMode = 'Car';
let fromOptions = Object.keys(locationsDB);

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(screenId).classList.remove('hidden');
}

function login() {
  const username = document.getElementById('username').value.trim();
  if (!username) return alert('Enter your name!');
  document.getElementById('userDisplay').textContent = username;
  populateLocations();
  showScreen('prefScreen');
}

function populateLocations() {
  const from = document.getElementById('fromLocation');
  const to = document.getElementById('toLocation');
  from.innerHTML = ''; to.innerHTML = '';
  fromOptions.forEach(loc => {
    const option1 = document.createElement('option'); option1.text = loc; from.add(option1);
    const option2 = document.createElement('option'); option2.text = loc; to.add(option2);
  });
}

function updateLocations() {
  const city = document.getElementById('citySelect').value;
  const from = document.getElementById('fromLocation');
  const to = document.getElementById('toLocation');
  from.innerHTML = '';
  to.innerHTML = '';

  Object.keys(locationsDB[city]).forEach(loc => {
    from.add(new Option(loc, loc));
    to.add(new Option(loc, loc));
  });
}

function filterLocations(field) {
  const searchValue = document.getElementById(field+'Search').value.toLowerCase();
  const select = document.getElementById(field+'Location');
  select.innerHTML = '';
  fromOptions.filter(loc => loc.toLowerCase().includes(searchValue))
             .forEach(loc => select.add(new Option(loc, loc)));
}

function generateRoute() {
  const city = document.getElementById('citySelect').value;
  const from = document.getElementById('fromLocation').value;
  const to = document.getElementById('toLocation').value;
  const routeType = document.getElementById('routeType').value;
  transportMode = document.getElementById('transportMode').value;

  // Access correct path in locationsDB: city → neighborhood → transport mode → routeType
  if (!locationsDB[city] || !locationsDB[city][from] || !locationsDB[city][from][transportMode]) {
    alert('Route not found for selected options.');
    return;
  }

  currentRoute = locationsDB[city][from][transportMode][routeType] || [];

  const routeInfoDiv = document.getElementById('routeInfo');
  routeInfoDiv.innerHTML = `<strong>${routeType} route <span class="route-icon">${getModeIcon(transportMode)}</span></strong><br>From: ${from} → To: ${to}<br>`;

  currentRoute.forEach((wp,i) => {
    const wpDiv = document.createElement('div');
    wpDiv.className = 'waypoint-card';
    wpDiv.innerHTML = `Waypoint ${i+1}: ${wp}`;
    wpDiv.onclick = () => {
      wpDiv.innerHTML = wpDiv.innerHTML.includes('-') ? `Waypoint ${i+1}: ${wp}` : `Waypoint ${i+1}: ${wp} - ${explanationsDB[wp] || 'No extra info'}`;
    };
    routeInfoDiv.appendChild(wpDiv);
  });

  showScreen('outputScreen');
}



function backToPref() { showScreen('prefScreen'); }

function copyRoute() {
  const text = currentRoute.map((wp,i) => `Waypoint ${i+1}: ${wp} - ${explanationsDB[wp] || ''}`).join('\n');
  navigator.clipboard.writeText(text).then(() => alert('Route copied to clipboard!'));
}

function getModeIcon(mode) {
  switch(mode) {
    case 'Car': return '🚗';
    case 'Bike': return '🚴';
    case 'Walk': return '🚶';
    default: return '';
  }
}
