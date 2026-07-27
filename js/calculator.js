// Goa Cabs Fare Calculator
// Uses fixed pricing rates from Pawan Goa Taxi

// Pricing Database (from WhatsApp chat data)
const pricingData = {
  routes: {
    'panjim': {
      'mopa': { standard: 1400, group: 1300 },
      'dabolim': { standard: 1400, group: 1300 },
      'thivim': { standard: 1200 },
      'madgao': { standard: 1500 },
      'vasco': { standard: 1500 },
    },
    'donapaula': {
      'dabolim': { standard: 1300 },
      'mopa': { standard: 1600 },
      'vasco': { standard: 1300 },
      'thivim': { standard: 1400 },
      'madgao': { standard: 1500 },
      'baga': { standard: 1300 },
      'calangute': { standard: 1300 },
      'karmali': { standard: 1000 },
      'oldgoa': { standard: 1000 },
    },
  },

  nightCharge: 300,
  nightHours: { start: 22, end: 6 },

  locationAliases: {
    'panjim': ['panjim', 'panaji'],
    'donapaula': ['dona paula', 'donapaula', 'dona-paula'],
    'mopa': ['mopa', 'mopa airport'],
    'dabolim': ['dabolim', 'dabolim airport'],
    'thivim': ['thivim', 'thivim airport'],
    'madgao': ['madgao', 'madgaon'],
    'vasco': ['vasco', 'vasco da gama'],
    'baga': ['baga', 'baga beach'],
    'calangute': ['calangute', 'kalangut', 'calangute beach'],
    'karmali': ['karmali', 'karmoali'],
    'oldgoa': ['old goa', 'oldgoa', 'old goa'],
  },
};

// Normalize location names
function normalizeLocation(loc) {
  if (!loc) return null;
  const normalized = loc.toLowerCase().trim();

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
        const displayName = pricingData.locationAliases[key][0];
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

  if (routes[pickupNorm] && routes[pickupNorm][dropNorm]) {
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
