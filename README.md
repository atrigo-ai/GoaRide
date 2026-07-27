# Goa Cabs - Taxi Booking Website

A modern, responsive taxi booking website for Goa with real-time fare calculator based on fixed pricing.

## Project Structure

```
goa-cabs-project/
├── index.html              # Main website
├── css/
│   └── styles.css         # All styling
├── js/
│   └── calculator.js      # Fare calculator logic
├── data/
│   └── pricing.js         # Pricing data (for future API integration)
└── README.md              # This file
```

## Pricing Data

All pricing sourced from **Pawan Goa Taxi** WhatsApp chat (27/07/2026)

### From Panjim
| Destination | Standard | Group |
|------------|----------|-------|
| Mopa | ₹1,400 | ₹1,000 |
| Dabolim | ₹1,400 | ₹1,000 |
| Thivim | ₹1,200 | — |
| Madgao | ₹1,500 | — |
| Vasco | ₹1,500 | — |

### From Dona Paula
| Destination | Price |
|------------|-------|
| Dabolim | ₹1,300 |
| Mopa | ₹1,600 |
| Vasco | ₹1,300 |
| Thivim | ₹1,400 |
| Madgao | ₹1,500 |
| Baga | ₹1,300 |
| Calangute | ₹1,300 |
| Karmali | ₹1,000 |
| Old Goa | ₹1,000 |

### Additional Charges
- **Night Charge**: +₹300 (10 PM - 6 AM)
- **Group Booking**: Available on select routes (Panjim → Mopa/Dabolim)

## Features

### Fare Calculator
- Real-time price calculation
- Pickup & drop location selection
- Night ride surcharge (10 PM - 6 AM)
- Group booking rates (where available)
- Error handling for unavailable routes

### Responsive Design
- Mobile-first approach
- Works on all devices
- Touch-friendly inputs
- Smooth animations

### Location Support
- Panjim (Panaji)
- Dona Paula
- Mopa
- Dabolim
- Thivim
- Madgao (Madgaon)
- Vasco da Gama
- Baga Beach
- Calangute Beach
- Karmali
- Old Goa

## How to Use

1. **Open** `index.html` in your browser
2. **Select** pickup location
3. **Select** drop location
4. **Check** night ride if applicable (10 PM - 6 AM adds ₹300)
5. **Check** group booking if traveling with others
6. **View** instant fare calculation
7. **Book** via WhatsApp button

## File Breakdown

### index.html
Main website file with:
- Header with navigation
- Hero section with calculator
- How it works section
- Footer with contact info
- WhatsApp integration

### css/styles.css
Complete styling with:
- CSS variables for theming
- Mobile responsive design
- Form styling
- Button states
- Animations

### js/calculator.js
Fare calculator with:
- Pricing database from WhatsApp data
- Location normalization (handles variations like "Dona Paula", "donapaula", etc.)
- Night time detection
- Group booking logic
- Error handling
- Dynamic dropdown population

### data/pricing.js
Future-proof pricing data structure for:
- API integration
- Database storage
- Admin updates
- Multi-source pricing

## Customization

### Update Pricing
Edit `js/calculator.js` in the `pricingData` object:

```javascript
'panjim': {
  'mopa': { standard: 1400, group: 1000 },
  // Add more routes...
}
```

### Add New Location
1. Add to `locationAliases` in `js/calculator.js`
2. Add routes to `pricingData.routes`

```javascript
'newlocation': ['new location', 'alternative name'],
```

### Change Night Hours
Modify `nightHours` in `js/calculator.js`:

```javascript
nightHours: { start: 22, end: 6 } // 10 PM to 6 AM
```

### Modify WhatsApp Link
Update phone number in `index.html`:

```html
href="https://wa.me/YOUR_NUMBER"
```

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Contact
- WhatsApp: +91 7986167873
- Location: Panjim, Goa

## License
© 2026 GoaCabs

---

**Last Updated**: 27/07/2026
**Data Source**: Pawan Goa Taxi
