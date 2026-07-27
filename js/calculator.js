// Goa Cabs Fare Calculator
// Uses fixed pricing rates from Pawan Goa Taxi

// Pricing Database (from WhatsApp chat data)
const pricingData = {
  routes: {

    'panjim': {
      'mopa': { standard: 1400, group: 1300 },
      'dabolim': { standard: 1400, group: 1300 },
      'thivim': { standard: 1200 },
      'karmali': { standard: 800 },
      'madgao': { standard: 1500 },
      'vasco': { standard: 1500 },
      'oldgoa': { standard: 700 },
      'donapaula': { standard: 700 },
      'miramar': { standard: 500 },
      'calangute': { standard: 1100 },
      'candolim': { standard: 1200 },
      'baga': { standard: 1300 },
      'anjuna': { standard: 1400 },
      'vagator': { standard: 1500 },
      'morjim': { standard: 1700 },
      'arambol': { standard: 2200 },
      'colva': { standard: 1800 },
      'palolem': { standard: 3200 }
    },

    'donapaula': {
      'panjim': { standard: 700 },
      'mopa': { standard: 1600 },
      'dabolim': { standard: 1300 },
      'thivim': { standard: 1400 },
      'karmali': { standard: 1000 },
      'oldgoa': { standard: 1000 },
      'vasco': { standard: 1300 },
      'madgao': { standard: 1500 },
      'calangute': { standard: 1300 },
      'candolim': { standard: 1400 },
      'baga': { standard: 1400 },
      'anjuna': { standard: 1500 },
      'vagator': { standard: 1600 },
      'morjim': { standard: 1800 },
      'arambol': { standard: 2300 }
    },

    'calangute': {
      'panjim': { standard: 1100 },
      'mopa': { standard: 1200 },
      'dabolim': { standard: 1800 },
      'thivim': { standard: 900 },
      'candolim': { standard: 400 },
      'baga': { standard: 300 },
      'anjuna': { standard: 700 },
      'vagator': { standard: 900 },
      'morjim': { standard: 1200 },
      'arambol': { standard: 1800 },
      'madgao': { standard: 2000 }
    },

    'candolim': {
      'panjim': { standard: 1200 },
      'calangute': { standard: 400 },
      'baga': { standard: 500 },
      'anjuna': { standard: 800 },
      'vagator': { standard: 1000 },
      'mopa': { standard: 1300 },
      'dabolim': { standard: 1900 },
      'thivim': { standard: 1000 },
      'madgao': { standard: 2100 }
    },

    'baga': {
      'panjim': { standard: 1300 },
      'calangute': { standard: 300 },
      'candolim': { standard: 500 },
      'anjuna': { standard: 600 },
      'vagator': { standard: 800 },
      'morjim': { standard: 1100 },
      'mopa': { standard: 1300 },
      'dabolim': { standard: 2000 },
      'thivim': { standard: 900 }
    },

    'anjuna': {
      'panjim': { standard: 1400 },
      'calangute': { standard: 700 },
      'baga': { standard: 600 },
      'vagator': { standard: 300 },
      'morjim': { standard: 700 },
      'arambol': { standard: 1400 },
      'mopa': { standard: 1100 },
      'dabolim': { standard: 2100 }
    },

    'vagator': {
      'panjim': { standard: 1500 },
      'anjuna': { standard: 300 },
      'morjim': { standard: 500 },
      'arambol': { standard: 1200 },
      'mopa': { standard: 1000 },
      'dabolim': { standard: 2200 }
    },

    'morjim': {
      'panjim': { standard: 1700 },
      'vagator': { standard: 500 },
      'arambol': { standard: 800 },
      'mopa': { standard: 800 },
      'dabolim': { standard: 2400 }
    },

    'arambol': {
      'panjim': { standard: 2200 },
      'mopa': { standard: 900 },
      'dabolim': { standard: 2800 },
      'morjim': { standard: 800 },
      'vagator': { standard: 1200 }
    },

    'dabolim': {
      'panjim': { standard: 1400, group: 1300 },
      'donapaula': { standard: 1300 },
      'calangute': { standard: 1800 },
      'candolim': { standard: 1900 },
      'baga': { standard: 2000 },
      'mopa': { standard: 2500 },
      'madgao': { standard: 900 },
      'vasco': { standard: 500 },
      'colva': { standard: 1200 },
      'palolem': { standard: 2200 }
    },

    'mopa': {
      'panjim': { standard: 1400, group: 1300 },
      'donapaula': { standard: 1600 },
      'calangute': { standard: 1200 },
      'candolim': { standard: 1300 },
      'baga': { standard: 1300 },
      'vagator': { standard: 1000 },
      'morjim': { standard: 800 },
      'arambol': { standard: 900 },
      'dabolim': { standard: 2500 }
    },

    'madgao': {
      'panjim': { standard: 1500 },
      'dabolim': { standard: 900 },
      'vasco': { standard: 1000 },
      'colva': { standard: 700 },
      'benaulim': { standard: 500 },
      'varca': { standard: 700 },
      'cavelossim': { standard: 900 },
      'palolem': { standard: 1400 }
    },

    'palolem': {
      'madgao': { standard: 1400 },
      'panjim': { standard: 3200 },
      'dabolim': { standard: 2200 },
      'mopa': { standard: 4200 },
      'colva': { standard: 1200 },
      'cavelossim': { standard: 800 }
    }

  },

  nightCharge: 300,
  nightHours: { start: 22, end: 6 },

  locationAliases: {
    'panjim': ['panjim', 'panaji'],
    'donapaula': ['dona paula', 'donapaula', 'dona-paula'],
    'mopa': ['mopa', 'mopa airport'],
    'dabolim': ['dabolim', 'dabolim airport'],
    'thivim': ['thivim'],
    'madgao': ['madgao', 'madgaon'],
    'vasco': ['vasco', 'vasco da gama'],
    'karmali': ['karmali'],
    'oldgoa': ['old goa', 'oldgoa'],
    'miramar': ['miramar'],
    'calangute': ['calangute', 'calangute beach'],
    'candolim': ['candolim'],
    'baga': ['baga', 'baga beach'],
    'anjuna': ['anjuna'],
    'vagator': ['vagator'],
    'morjim': ['morjim'],
    'arambol': ['arambol'],
    'colva': ['colva'],
    'benaulim': ['benaulim'],
    'varca': ['varca'],
    'cavelossim': ['cavelossim'],
    'palolem': ['palolem']
  },
};

// Normalize location names
function normalizeLocation(loc) {
  if (!loc) return null;
  const normalized = loc
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .trim();

  for (const [key, aliases] of Object.entries(pricingData.locationAliases)) {
    if (aliases.includes(normalized)) {
      return key;
    }
  }

  return null;
}

// Get all unique locations
function getAllLocations() {
  const locations = {};
  const seen = new Set();

  Object.entries(pricingData.locationAliases).forEach(([key, aliases]) => {
    if (!seen.has(key)) {
      locations[key] = aliases[0].charAt(0).toUpperCase() + aliases[0].slice(1);
      seen.add(key);
    }
  });

  // Also add destinations from routes
  Object.values(pricingData.routes).forEach(destinations => {
    Object.keys(destinations).forEach(key => {
      if (!seen.has(key)) {
        const displayName = pricingData.locationAliases[key]
          ? pricingData.locationAliases[key][0]
          : key.replace(/_/g, " ");
        locations[key] = displayName.charAt(0).toUpperCase() + displayName.slice(1);
        seen.add(key);
      }
    });
  });

  return locations;
}

// Check if night time
function isNightTime() {
  const hour = new Date().getHours();
  const { start, end } = pricingData.nightHours;

  if (start > end) {
    return hour >= start || hour < end;
  }
  return hour >= start && hour < end;
}

// Calculate fare
function calculateFare(pickup, drop, isNight = false, isGroup = false) {
  const pickupNorm = normalizeLocation(pickup);
  const dropNorm = normalizeLocation(drop);

  if (!pickupNorm || !dropNorm) {
    return { error: 'Invalid location', fare: 0 };
  }

  if (pickupNorm === dropNorm) {
    return { error: 'Pickup and drop cannot be same', fare: 0 };
  }

  const routes = pricingData.routes;
  let baseFare = 0;

  if (routes[pickupNorm]?.[dropNorm]) {
    const routePricing = routes[pickupNorm][dropNorm];

    if (isGroup && routePricing.group) {
      baseFare = routePricing.group;
    } else {
      baseFare = routePricing.standard;
    }
  } else {
    return {
      error: `Route not available: ${pickup} to ${drop}`,
      fare: 0,
      availablePickups: Object.keys(pricingData.routes),
    };
  }

  let totalFare = baseFare;
  if (isNight) {
    totalFare += pricingData.nightCharge;
  }

  return {
    success: true,
    baseFare,
    nightCharge: isNight ? pricingData.nightCharge : 0,
    totalFare,
    isGroup,
    isNight,
    pickup: pickupNorm,
    drop: dropNorm,
  };
}

// DOM initialization
document.addEventListener('DOMContentLoaded', function () {
  const pickupSelect = document.getElementById('pickup');
  const dropSelect = document.getElementById('drop');
  const nightCheckbox = document.getElementById('night');
  const groupCheckbox = document.getElementById('group');

  const displayPickup = document.getElementById('display-pickup');
  const displayDrop = document.getElementById('display-drop');
  const displayBase = document.getElementById('display-base');
  const displayNight = document.getElementById('display-night');
  const displayTotal = document.getElementById('display-fare');
  const errorMsg = document.getElementById('error-msg');

  // Populate dropdowns
  function populateDropdowns() {
    const locations = getAllLocations();

    Object.entries(locations)
      .sort((a, b) => a[1].localeCompare(b[1]))
      .forEach(([key, label]) => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = label;
        pickupSelect.appendChild(option.cloneNode(true));
        dropSelect.appendChild(option);
      });
  }

  // Update fare display
  function updateFare() {
    const pickup = pickupSelect.value;
    const drop = dropSelect.value;
    const isNight = nightCheckbox.checked;
    const isGroup = groupCheckbox.checked;

    // Reset display
    displayPickup.textContent = '—';
    displayDrop.textContent = '—';
    displayBase.textContent = '₹0';
    displayNight.textContent = '—';
    displayTotal.textContent = '₹0';
    errorMsg.classList.remove('show');

    if (!pickup || !drop) return;

    const result = calculateFare(pickup, drop, isNight, isGroup);

    if (result.error) {
      errorMsg.textContent = result.error;
      errorMsg.classList.add('show');
      return;
    }

    // Update display
    const locations = getAllLocations();
    displayPickup.textContent = locations[pickup];
    displayDrop.textContent = locations[drop];
    displayBase.textContent = `₹${result.baseFare.toLocaleString('en-IN')}`;

    if (result.isNight) {
      displayNight.textContent = `+ ₹${result.nightCharge}`;
    } else {
      displayNight.textContent = '—';
    }

    displayTotal.textContent = `₹${result.totalFare.toLocaleString('en-IN')}`;
  }

  // Event listeners
  pickupSelect.addEventListener('change', updateFare);
  dropSelect.addEventListener('change', updateFare);
  nightCheckbox.addEventListener('change', updateFare);
  groupCheckbox.addEventListener('change', updateFare);

  // Initialize
  populateDropdowns();

  // Check night time and auto-check if applicable
  if (isNightTime()) {
    nightCheckbox.checked = true;
  }
});

Object.keys(pricingData.routes).forEach(from => {
  Object.keys(pricingData.routes[from]).forEach(to => {

    if (!pricingData.routes[to]) {
      pricingData.routes[to] = {};
    }

    if (!pricingData.routes[to][from]) {
      pricingData.routes[to][from] = {
        ...pricingData.routes[from][to]
      };
    }

  });
});
