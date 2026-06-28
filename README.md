# GearLogs - AI-Powered Vehicle Maintenance Companion

GearLogs transforms a vehicle's maintenance history from messy paper receipts into a Verified Digital Pedigree.

## Features

### Core Functionality
- **Digital Vehicle Profiles**: Create and manage multiple vehicles with detailed information
- **Comprehensive Maintenance Tracking**: Log 8 different types of entries:
  - ⛽ **Fuel** - Track fuel purchases with volume, station, and fuel type
  - 🛠️ **Service** - Log all service activities with workshop details and status
  - 🛡️ **Insurance** - Manage insurance policies with expiry tracking
  - 🛣️ **Trip** - Record trips with start/end odometer and route details
  - ✨ **Coating/PPF** - Track protection work like ceramic coating and PPF
  - ⚠️ **Incident** - Document accidents and claims with empathy-first UI
  - 💡 **Accessories** - Log all customizations and upgrades
  - 🔄 **Ownership** - Record registration renewals and ownership transfers

### Smart Features
- **Health Gauge**: Visual mandala-inspired gauge showing vehicle health score
- **Vehicle Vault**: Overview of all maintenance categories at a glance
- **Timeline View**: Complete maintenance history organized by month
- **Smart Validations**: Prevents common data entry errors
- **Marketplace**: Curated deals for insurance, parts, and mechanics
- **Multi-Vehicle Support**: Manage your entire garage from one account

### Design Philosophy: "Vedic-Tech"
- Minimalist and clean interface
- Indic geometry with circles, squares, and triangles
- Deep Purple (#4B0082) accents on white background
- Mobile-first responsive design
- Touch-friendly controls (44x44px minimum)
- Number pad optimization for numeric inputs

## User Flows

### Onboarding
1. **Happy Path**: Enter plate number → RTO API fetches details → Dashboard
2. **Sad Path**: RTO fails → Manual entry with make/model/year
3. **Baseline**: Enter initial odometer reading

### Adding Entries
1. Choose from 4 categorized groups: Essentials, Protection, Customization, Life Events
2. Fill category-specific fields with smart defaults
3. Optional document attachment
4. Automatic validation and save

### Error Handling
- Odometer can't go backwards
- Fuel price validation
- Insurance expiry date validation
- Service cost validation
- Offline mode support

## Technical Stack
- React with TypeScript
- Tailwind CSS v4
- LocalStorage for data persistence
- Radix UI components
- Lucide React icons

## Data Privacy
All data is stored locally in your browser. You can:
- Export your data as JSON
- Delete your account and all data
- No data leaves your device (except marketplace affiliate links)

## Getting Started
1. Add your first vehicle with plate number or manual details
2. Enter current odometer reading
3. Start logging maintenance activities
4. View your vehicle's health score and timeline
5. Explore marketplace deals

## Future Enhancements
- Camera-based bill scanning with OCR
- Manufacturer portal sync
- Cloud backup and multi-device sync
- Premium verified tier
- Shareable maintenance reports
- Maintenance reminders

---

Built with Vedic-Tech design principles | GearLogs v1.0
