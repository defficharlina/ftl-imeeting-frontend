# 🏢 FTL iMeeting - Frontend

Frontend web application untuk sistem booking ruang meeting FTL iMeeting.

## 🚀 Tech Stack

- **React** v18
- **Vite** - Build tool & dev server
- **Material-UI (MUI)** - UI components
- **Axios** - HTTP client
- **React Router** - Navigation
- **SweetAlert2** - Beautiful alerts
- **Styled Components** - CSS-in-JS

---

## 📋 Prerequisites

- Node.js v18 or higher
- npm or yarn
- Backend API running

---

## ⚙️ Installation

```bash
# Install dependencies
npm install
```

---

## 🔧 Configuration

Create `.env` file in root directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:5433

# Production
# VITE_API_URL=https://your-backend-api.com
```

---

## 🏃 Running the Application

### Development Mode:
```bash
npm run dev
```

### Build for Production:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```

Application will run on: `http://localhost:5173`

---

## ✨ Features

### 📋 Meeting Room Booking
- ✅ View all meeting room bookings
- ✅ Create new booking with detailed form
- ✅ Edit existing booking
- ✅ Delete/cancel booking
- ✅ Real-time data from MongoDB Atlas

### 🎨 Form Features
- ✅ **Unit Selection** - Dropdown untuk pilih unit
- ✅ **Room Selection** - Auto-populate berdasarkan unit
- ✅ **Auto-fill Capacity** - Kapasitas otomatis terisi
- ✅ **Date Picker** - Pilih tanggal rapat
- ✅ **Time Selection** - Dropdown waktu mulai & selesai
- ✅ **Participant Count** - Input jumlah peserta
- ✅ **Consumption Checklist** - Snack, Makan, Minuman
- ✅ **Budget Input** - Input nominal konsumsi (Rp)

### 🎭 Demo Mode
- ✅ Mock data untuk testing UI
- ✅ Toggle antara Demo Mode dan API Mode
- ✅ Tidak perlu backend untuk melihat UI

---

## 📁 Project Structure

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   └── dashboard/
│   │       ├── index.jsx
│   │       └── dashboard.module.css
│   ├── pages/
│   │   ├── homePage/
│   │   ├── notFoundPage/
│   │   └── index.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── .env
```

---

## 🎨 UI Components

### Dashboard Table Columns:
1. **Unit** - IT, HR, Finance, Marketing, Operations
2. **Ruang Meeting** - Nama ruang meeting
3. **Kapasitas** - Kapasitas maksimal (auto-fill)
4. **Tanggal Rapat** - Tanggal booking
5. **Waktu** - Waktu mulai - selesai
6. **Jumlah Peserta** - Jumlah peserta yang hadir
7. **Jenis Konsumsi** - Snack, Makan, Minuman
8. **Nominal** - Budget konsumsi (Rp)
9. **Actions** - Edit & Delete buttons

---

## 🔄 Modes

### Demo Mode (Default)
- Menggunakan mock data
- Data tersimpan di browser memory
- Tidak memerlukan backend
- Cocok untuk testing UI/UX

### API Mode
- Terhubung ke backend API
- Data tersimpan di MongoDB Atlas
- Data persisten setelah refresh
- Memerlukan backend running

**Toggle:** Klik tombol "🔌 Connect to API" untuk switch mode

---

## 🎯 Usage

1. **Start Backend API** (jika menggunakan API Mode)
2. **Start Frontend:**
   ```bash
   npm run dev
   ```
3. **Open Browser:** `http://localhost:5173`
4. **Create Booking:**
   - Klik "➕ Book Meeting Room"
   - Isi form
   - Klik "✅ Book Now"

---

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 📦 Dependencies

### Core:
- react v18.2.0
- react-dom v18.2.0
- react-router-dom v6.16.0

### UI:
- @mui/material v5.14.14
- @emotion/react v11.11.1
- styled-components v6.1.0
- sweetalert2 v11.7.31

### HTTP:
- axios v1.5.1

---

## 🐛 Troubleshooting

### Backend Connection Error
- Pastikan backend sudah running di `http://localhost:5433`
- Check file `.env` sudah dibuat dengan `VITE_API_URL` yang benar
- Restart frontend setelah update `.env`

### CORS Error
- Pastikan backend CORS sudah di-setup
- Check backend middleware CORS configuration

---

## 📄 License

ISC

---

## 👤 Author

Deffi Charlina - FTL iMeeting Project
