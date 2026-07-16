import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./dashboard.module.css";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import InputAdornment from "@mui/material/InputAdornment";
import Divider from "@mui/material/Divider";
import Pagination from "@mui/material/Pagination";
import PropTypes from "prop-types";
import Swal from "sweetalert2";

function Dashboard({ OwnerName, urlApi }) {
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState([]);
  const [error, setError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalEditOpen, setIsModalEditOpen] = useState(false);
  
  // Data master untuk combobox
  const units = ["IT", "HR", "Finance", "Marketing", "Operations"];
  
  const meetingRooms = {
    "IT": [
      { name: "Ruang Rapat IT-A", capacity: 20 },
      { name: "Ruang Rapat IT-B", capacity: 10 },
    ],
    "HR": [
      { name: "Ruang Rapat HR-Executive", capacity: 30 },
      { name: "Ruang Rapat HR-Training", capacity: 50 },
    ],
    "Finance": [
      { name: "Ruang Rapat Finance-A", capacity: 15 },
      { name: "Ruang Rapat Finance-B", capacity: 25 },
    ],
    "Marketing": [
      { name: "Ruang Rapat Marketing-Creative", capacity: 20 },
      { name: "Ruang Rapat Marketing-Board", capacity: 40 },
    ],
    "Operations": [
      { name: "Ruang Rapat Operations-A", capacity: 18 },
      { name: "Ruang Rapat Operations-B", capacity: 12 },
    ],
  };

  const waktuMulaiOptions = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", 
    "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"
  ];

  const waktuSelesaiOptions = [
    "08:30", "09:00", "09:30", "10:00", "10:30", "11:00",
    "11:30", "12:00", "12:30", "13:00", "13:30", "14:00",
    "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"
  ];

  const [newBookData, setNewBookData] = useState({
    unit: "",
    name: "",
    author: "",
    tanggalRapat: "",
    waktuMulai: "",
    waktuSelesai: "",
    jumlahPeserta: "",
    konsumsiSnack: false,
    konsumsiMakan: false,
    konsumsiMinuman: false,
    nominalKonsumsi: "",
  });
  
  const [editBookData, setEditBookData] = useState({
    unit: "",
    name: "",
    author: "",
    tanggalRapat: "",
    waktuMulai: "",
    waktuSelesai: "",
    jumlahPeserta: "",
    konsumsiSnack: false,
    konsumsiMakan: false,
    konsumsiMinuman: false,
    nominalKonsumsi: "",
  });

  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedUnitEdit, setSelectedUnitEdit] = useState("");

  const [loading, setLoading] = useState(false);
  const [useMockData, setUseMockData] = useState(true); // Toggle untuk demo

  // Pagination state
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10); // Jumlah data per halaman

  // Mock data untuk preview tampilan
  const mockBooks = [
    { 
      _id: "1",
      unit: "IT", 
      name: "Ruang Rapat IT-A", 
      author: "20",
      tanggalRapat: "2024-01-15",
      waktuMulai: "09:00",
      waktuSelesai: "11:00",
      waktu: "09:00 - 11:00",
      jumlahPeserta: "15",
      konsumsiSnack: true,
      konsumsiMakan: false,
      konsumsiMinuman: true,
      jenisKonsumsi: "Snack, Minuman",
      nominalKonsumsi: "500000"
    },
    { 
      _id: "2",
      unit: "HR", 
      name: "Ruang Rapat HR-Executive", 
      author: "30",
      tanggalRapat: "2024-01-16",
      waktuMulai: "13:00",
      waktuSelesai: "15:00",
      waktu: "13:00 - 15:00",
      jumlahPeserta: "25",
      konsumsiSnack: true,
      konsumsiMakan: true,
      konsumsiMinuman: true,
      jenisKonsumsi: "Snack, Makan, Minuman",
      nominalKonsumsi: "1250000"
    },
    { 
      _id: "3",
      unit: "Finance", 
      name: "Ruang Rapat Finance-A", 
      author: "15",
      tanggalRapat: "2024-01-17",
      waktuMulai: "10:00",
      waktuSelesai: "12:00",
      waktu: "10:00 - 12:00",
      jumlahPeserta: "12",
      konsumsiSnack: false,
      konsumsiMakan: false,
      konsumsiMinuman: true,
      jenisKonsumsi: "Minuman",
      nominalKonsumsi: "200000"
    },
  ];

  const fetchData = useCallback(() => {
    if (useMockData) {
      // Gunakan mock data untuk demo
      setData(mockBooks);
      setError(false);
      return;
    }

    // Fetch real data dari API
    axios
      .get(`${urlApi}/api/v1/books`)
      .then((response) => {
        setData(response.data.data);
        setError(false);
      })
      .catch((error) => {
        console.error(error);
        setError(true);
      });
  }, [setData, urlApi, useMockData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUnit("");
    setNewBookData({
      unit: "",
      name: "",
      author: "",
      tanggalRapat: "",
      waktuMulai: "",
      waktuSelesai: "",
      jumlahPeserta: "",
      konsumsiSnack: false,
      konsumsiMakan: false,
      konsumsiMinuman: false,
      nominalKonsumsi: "",
    });
  };

  const openModalEdit = (item) => {
    setIsModalEditOpen(true);
    setEditData(item);
    setSelectedUnitEdit(item.unit || "");
  };

  const closeModalEdit = () => {
    setIsModalEditOpen(false);
    setSelectedUnitEdit("");
    setEditBookData({
      unit: "",
      name: "",
      author: "",
      tanggalRapat: "",
      waktuMulai: "",
      waktuSelesai: "",
      jumlahPeserta: "",
      konsumsiSnack: false,
      konsumsiMakan: false,
      konsumsiMinuman: false,
      nominalKonsumsi: "",
    });
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setNewBookData({
      ...newBookData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleUnitChange = (event) => {
    const unit = event.target.value;
    setSelectedUnit(unit);
    setNewBookData({
      ...newBookData,
      unit: unit,
      name: "",
      author: "",
    });
  };

  const handleRoomChange = (event) => {
    const roomName = event.target.value;
    const selectedRoom = meetingRooms[selectedUnit]?.find(room => room.name === roomName);
    setNewBookData({
      ...newBookData,
      name: roomName,
      author: selectedRoom ? selectedRoom.capacity : "",
    });
  };

  const handleInputChangeEdit = (event) => {
    const { name, value, type, checked } = event.target;
    setEditBookData({
      ...editBookData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleUnitChangeEdit = (event) => {
    const unit = event.target.value;
    setSelectedUnitEdit(unit);
    setEditBookData({
      ...editBookData,
      unit: unit,
      name: "",
      author: "",
    });
  };

  const handleRoomChangeEdit = (event) => {
    const roomName = event.target.value;
    const selectedRoom = meetingRooms[selectedUnitEdit]?.find(room => room.name === roomName);
    setEditBookData({
      ...editBookData,
      name: roomName,
      author: selectedRoom ? selectedRoom.capacity : "",
    });
  };

  const handleCreateBook = () => {
    if (useMockData) {
      // Demo mode - tambah ke mock data
      const konsumsiList = [];
      if (newBookData.konsumsiSnack) konsumsiList.push("Snack");
      if (newBookData.konsumsiMakan) konsumsiList.push("Makan");
      if (newBookData.konsumsiMinuman) konsumsiList.push("Minuman");
      
      const newBook = {
        _id: String(Date.now()),
        unit: newBookData.unit,
        name: newBookData.name,
        author: newBookData.author,
        tanggalRapat: newBookData.tanggalRapat,
        waktuMulai: newBookData.waktuMulai,
        waktuSelesai: newBookData.waktuSelesai,
        waktu: `${newBookData.waktuMulai} - ${newBookData.waktuSelesai}`,
        jumlahPeserta: newBookData.jumlahPeserta,
        konsumsiSnack: newBookData.konsumsiSnack,
        konsumsiMakan: newBookData.konsumsiMakan,
        konsumsiMinuman: newBookData.konsumsiMinuman,
        jenisKonsumsi: konsumsiList.join(", ") || "-",
        nominalKonsumsi: newBookData.nominalKonsumsi,
      };
      setData([...data, newBook]);
      closeModal();
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Meeting room booked successfully (Demo Mode)",
        timer: 2000,
      });
      return;
    }

    setLoading(true);
    axios
      .post(`${urlApi}/api/v1/books`, newBookData)
      .then((response) => {
        setLoading(false);
        const newBook = response.data.data;
        setData([...data, newBook]);
        closeModal();
        fetchData();
      })
      .catch((error) => {
        closeModal();
        setLoading(false);
        console.error("Error creating book:", error);
        Swal.fire({
          icon: "error",
          title: `Oops...`,
          html: `<b>[CODE] ${error.code}</b><br>Something went wrong!`,
        });
      });
  };

  const handleEditBook = () => {
    if (useMockData) {
      // Demo mode - update mock data
      const konsumsiList = [];
      const snack = editBookData.konsumsiSnack !== undefined ? editBookData.konsumsiSnack : editData.konsumsiSnack;
      const makan = editBookData.konsumsiMakan !== undefined ? editBookData.konsumsiMakan : editData.konsumsiMakan;
      const minuman = editBookData.konsumsiMinuman !== undefined ? editBookData.konsumsiMinuman : editData.konsumsiMinuman;
      
      if (snack) konsumsiList.push("Snack");
      if (makan) konsumsiList.push("Makan");
      if (minuman) konsumsiList.push("Minuman");

      const waktuMulai = editBookData.waktuMulai || editData.waktuMulai;
      const waktuSelesai = editBookData.waktuSelesai || editData.waktuSelesai;
      
      const updatedData = data.map((item) =>
        item._id === editData._id
          ? { 
              ...item,
              unit: editBookData.unit || editData.unit,
              name: editBookData.name || editData.name, 
              author: editBookData.author || editData.author,
              tanggalRapat: editBookData.tanggalRapat || editData.tanggalRapat,
              waktuMulai: waktuMulai,
              waktuSelesai: waktuSelesai,
              waktu: `${waktuMulai} - ${waktuSelesai}`,
              jumlahPeserta: editBookData.jumlahPeserta || editData.jumlahPeserta,
              konsumsiSnack: snack,
              konsumsiMakan: makan,
              konsumsiMinuman: minuman,
              jenisKonsumsi: konsumsiList.join(", ") || "-",
              nominalKonsumsi: editBookData.nominalKonsumsi || editData.nominalKonsumsi,
            }
          : item
      );
      setData(updatedData);
      closeModalEdit();
      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Meeting room booking updated (Demo Mode)",
        timer: 2000,
      });
      return;
    }

    axios
      .put(`${urlApi}/api/v1/books/${editData?._id}`, editBookData)
      .then((response) => {
        const newBook = response.data.data;
        console.log(newBook);
        closeModalEdit();
        fetchData();
      })
      .catch((error) => {
        closeModalEdit();
        console.error("Error creating book:", error);
        Swal.fire({
          icon: "error",
          title: `Oops...`,
          html: `<b>[CODE] ${error.code}</b><br>Something went wrong!`,
        });
      });
  };

  const handleDelete = (itemId) => {
    if (useMockData) {
      // Demo mode - hapus dari mock data
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this booking cancellation!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          const updatedData = data.filter((item) => item._id !== itemId);
          setData(updatedData);
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Meeting room booking cancelled (Demo Mode)",
            timer: 2000,
          });
        }
      });
      return;
    }

    axios
      .delete(`${urlApi}/api/v1/books/${itemId}`)
      .then((response) => {
        console.log(response.data);
        fetchData();
      })
      .catch((error) => {
        console.error("Error creating book:", error);
        Swal.fire({
          icon: "error",
          title: `Oops...`,
          html: `<b>[CODE] ${error.code}</b><br>Something went wrong!`,
        });
      });
  };

  if (error) return <div>Error While Fetching Data...</div>;

  if (loading) return <div>Loading...</div>;

  // Pagination logic
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedData = data.slice(startIndex, endIndex);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{ 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
        padding: "30px", 
        borderRadius: "10px", 
        color: "white",
        marginBottom: "20px"
      }}>
        <h1 style={{ margin: "0 0 10px 0", fontSize: "2.5em" }}>
          {OwnerName} 🏢
        </h1>
        <p style={{ margin: "0", opacity: "0.9", fontSize: "0.9em" }}>
          {useMockData ? "🎭 Demo Mode - Using Sample Data" : `📡 Connected to: ${urlApi}`}
        </p>
      </div>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center", justifyContent: "flex-end" }}>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={openModal}
          size="large"
        >
          ➕ Book Meeting Room
        </Button>
        <Button
          variant="outlined"
          color={useMockData ? "secondary" : "primary"}
          onClick={() => setUseMockData(!useMockData)}
          size="small"
        >
          {useMockData ? "🔌 Connect to API" : "🎭 Use Demo Mode"}
        </Button>
      </div>

      {/* Table View */}
      <div style={{
        background: "white",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
        }}>
          <thead>
            <tr style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white"
            }}>
              <th style={{
                padding: "15px",
                textAlign: "left",
                fontWeight: "600",
                fontSize: "1em",
                width: "8%"
              }}>Unit</th>
              <th style={{
                padding: "15px",
                textAlign: "left",
                fontWeight: "600",
                fontSize: "1em",
                width: "15%"
              }}>🏢 Ruang Meeting</th>
              <th style={{
                padding: "15px",
                textAlign: "center",
                fontWeight: "600",
                fontSize: "1em",
                width: "8%"
              }}>👥 Kapasitas</th>
              <th style={{
                padding: "15px",
                textAlign: "left",
                fontWeight: "600",
                fontSize: "1em",
                width: "12%"
              }}>📅 Tanggal Rapat</th>
              <th style={{
                padding: "15px",
                textAlign: "left",
                fontWeight: "600",
                fontSize: "1em",
                width: "12%"
              }}>🕐 Waktu</th>
              <th style={{
                padding: "15px",
                textAlign: "center",
                fontWeight: "600",
                fontSize: "1em",
                width: "10%"
              }}>👤 Jumlah Peserta</th>
              <th style={{
                padding: "15px",
                textAlign: "left",
                fontWeight: "600",
                fontSize: "1em",
                width: "15%"
              }}>☕ Jenis Konsumsi</th>
              <th style={{
                padding: "15px",
                textAlign: "right",
                fontWeight: "600",
                fontSize: "1em",
                width: "12%"
              }}>💰 Nominal</th>
              <th style={{
                padding: "15px",
                textAlign: "center",
                fontWeight: "600",
                fontSize: "1em",
                width: "20%"
              }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData && paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr 
                  key={item._id}
                  style={{
                    background: index % 2 === 0 ? "#f9f9f9" : "white",
                    borderBottom: "1px solid #e0e0e0",
                    transition: "background 0.2s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#f0f0ff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = index % 2 === 0 ? "#f9f9f9" : "white";
                  }}
                >
                  <td style={{
                    padding: "15px",
                    fontSize: "0.85em",
                    color: "#999"
                  }}>
                    {item.unit || item._id}
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "1em",
                    fontWeight: "500",
                    color: "#333"
                  }}>
                    {item.name}
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "0.95em",
                    color: "#666",
                    textAlign: "center",
                    fontWeight: "600"
                  }}>
                    {item.author} orang
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "0.95em",
                    color: "#666"
                  }}>
                    {item.tanggalRapat || "-"}
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "0.95em",
                    color: "#666"
                  }}>
                    {item.waktu || "-"}
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "0.95em",
                    color: "#666",
                    textAlign: "center",
                    fontWeight: "500"
                  }}>
                    {item.jumlahPeserta || "-"}
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "0.9em",
                    color: "#666"
                  }}>
                    {item.jenisKonsumsi || "-"}
                  </td>
                  <td style={{
                    padding: "15px",
                    fontSize: "0.9em",
                    color: "#666",
                    textAlign: "right",
                    fontWeight: "500"
                  }}>
                    {item.nominalKonsumsi ? `Rp ${parseInt(item.nominalKonsumsi).toLocaleString('id-ID')}` : "-"}
                  </td>
                  <td style={{
                    padding: "15px",
                    textAlign: "center"
                  }}>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                      <Button
                        variant="contained"
                        color="secondary"
                        onClick={() => openModalEdit(item)}
                        size="small"
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDelete(item._id)}
                        size="small"
                      >
                        🗑️ Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td 
                  colSpan="9" 
                  style={{ 
                    padding: "40px",
                    textAlign: "center",
                    background: "#f5f5f5"
                  }}
                >
                  <p style={{ fontSize: "1.2em", color: "#666", margin: 0 }}>
                    📭 No meeting room bookings yet. Click "Book Meeting Room" to create one!
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      <Modal open={isModalOpen} onClose={closeModal}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: "10px",
            maxHeight: "90vh",
            overflowY: "auto"
          }}
        >
          <h2 style={{ marginTop: 0, color: "#667eea", marginBottom: "10px" }}>🏢 Book Meeting Room</h2>
          
          {/* Section: Informasi Ruang Meeting */}
          <Divider style={{ margin: "20px 0 15px 0" }}>
            <strong>📋 Informasi Ruang Meeting</strong>
          </Divider>
          
          <TextField
            select
            label="Unit"
            name="unit"
            value={newBookData.unit}
            onChange={handleUnitChange}
            fullWidth
            margin="normal"
            required
          >
            <MenuItem value="">
              <em>Pilih Unit</em>
            </MenuItem>
            {units.map((unit) => (
              <MenuItem key={unit} value={unit}>
                {unit}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Ruang Meeting"
            name="name"
            value={newBookData.name}
            onChange={handleRoomChange}
            fullWidth
            margin="normal"
            required
            disabled={!selectedUnit}
          >
            <MenuItem value="">
              <em>Pilih Ruang Meeting</em>
            </MenuItem>
            {selectedUnit && meetingRooms[selectedUnit]?.map((room) => (
              <MenuItem key={room.name} value={room.name}>
                {room.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Kapasitas Ruangan"
            name="author"
            value={newBookData.author}
            fullWidth
            margin="normal"
            disabled
            InputProps={{
              endAdornment: <InputAdornment position="end">orang</InputAdornment>,
            }}
            helperText="Otomatis terisi setelah memilih ruang meeting"
          />

          {/* Section: Informasi Rapat */}
          <Divider style={{ margin: "25px 0 15px 0" }}>
            <strong>📅 Informasi Rapat</strong>
          </Divider>

          <TextField
            label="Tanggal Rapat"
            name="tanggalRapat"
            type="date"
            value={newBookData.tanggalRapat}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />

          <div style={{ display: "flex", gap: "15px" }}>
            <TextField
              select
              label="Waktu Mulai"
              name="waktuMulai"
              value={newBookData.waktuMulai}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="">
                <em>Pilih Waktu Mulai</em>
              </MenuItem>
              {waktuMulaiOptions.map((waktu) => (
                <MenuItem key={waktu} value={waktu}>
                  {waktu}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Waktu Selesai"
              name="waktuSelesai"
              value={newBookData.waktuSelesai}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="">
                <em>Pilih Waktu Selesai</em>
              </MenuItem>
              {waktuSelesaiOptions.map((waktu) => (
                <MenuItem key={waktu} value={waktu}>
                  {waktu}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <TextField
            label="Jumlah Peserta"
            name="jumlahPeserta"
            type="number"
            value={newBookData.jumlahPeserta}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            required
            InputProps={{
              endAdornment: <InputAdornment position="end">orang</InputAdornment>,
            }}
          />

          <FormControl component="fieldset" style={{ marginTop: "20px", width: "100%" }}>
            <FormLabel component="legend" style={{ marginBottom: "10px", color: "#667eea", fontWeight: "600" }}>
              ☕ Jenis Konsumsi
            </FormLabel>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newBookData.konsumsiSnack}
                    onChange={handleInputChange}
                    name="konsumsiSnack"
                    color="primary"
                  />
                }
                label="Snack"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newBookData.konsumsiMakan}
                    onChange={handleInputChange}
                    name="konsumsiMakan"
                    color="primary"
                  />
                }
                label="Makan"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newBookData.konsumsiMinuman}
                    onChange={handleInputChange}
                    name="konsumsiMinuman"
                    color="primary"
                  />
                }
                label="Minuman"
              />
            </FormGroup>
          </FormControl>

          <TextField
            label="Nominal Konsumsi"
            name="nominalKonsumsi"
            type="number"
            value={newBookData.nominalKonsumsi}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            InputProps={{
              startAdornment: <InputAdornment position="start">Rp</InputAdornment>,
            }}
            placeholder="0"
          />

          <div style={{ marginTop: "25px", display: "flex", gap: "10px" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleCreateBook}
              fullWidth
              size="large"
            >
              ✅ Book Now
            </Button>
            <Button
              variant="outlined"
              onClick={closeModal}
              fullWidth
              size="large"
            >
              ❌ Cancel
            </Button>
          </div>
        </Box>
      </Modal>

      {/* Edit Modal */}
      <Modal open={isModalEditOpen} onClose={closeModalEdit}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: "10px",
            maxHeight: "90vh",
            overflowY: "auto"
          }}
        >
          <h2 style={{ marginTop: 0, color: "#764ba2", marginBottom: "10px" }}>✏️ Edit Meeting Room Booking</h2>
          
          {/* Section: Informasi Ruang Meeting */}
          <Divider style={{ margin: "20px 0 15px 0" }}>
            <strong>📋 Informasi Ruang Meeting</strong>
          </Divider>
          
          <TextField
            select
            label="Unit"
            name="unit"
            value={editBookData.unit || editData?.unit}
            onChange={handleUnitChangeEdit}
            fullWidth
            margin="normal"
            required
          >
            <MenuItem value="">
              <em>Pilih Unit</em>
            </MenuItem>
            {units.map((unit) => (
              <MenuItem key={unit} value={unit}>
                {unit}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Ruang Meeting"
            name="name"
            value={editBookData.name || editData?.name}
            onChange={handleRoomChangeEdit}
            fullWidth
            margin="normal"
            required
            disabled={!selectedUnitEdit && !editData?.unit}
          >
            <MenuItem value="">
              <em>Pilih Ruang Meeting</em>
            </MenuItem>
            {(selectedUnitEdit || editData?.unit) && meetingRooms[selectedUnitEdit || editData?.unit]?.map((room) => (
              <MenuItem key={room.name} value={room.name}>
                {room.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Kapasitas Ruangan"
            name="author"
            value={editBookData.author || editData?.author}
            fullWidth
            margin="normal"
            disabled
            InputProps={{
              endAdornment: <InputAdornment position="end">orang</InputAdornment>,
            }}
            helperText="Otomatis terisi setelah memilih ruang meeting"
          />

          {/* Section: Informasi Rapat */}
          <Divider style={{ margin: "25px 0 15px 0" }}>
            <strong>📅 Informasi Rapat</strong>
          </Divider>

          <TextField
            label="Tanggal Rapat"
            name="tanggalRapat"
            type="date"
            value={editBookData.tanggalRapat || editData?.tanggalRapat}
            onChange={handleInputChangeEdit}
            fullWidth
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />

          <div style={{ display: "flex", gap: "15px" }}>
            <TextField
              select
              label="Waktu Mulai"
              name="waktuMulai"
              value={editBookData.waktuMulai || editData?.waktuMulai}
              onChange={handleInputChangeEdit}
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="">
                <em>Pilih Waktu Mulai</em>
              </MenuItem>
              {waktuMulaiOptions.map((waktu) => (
                <MenuItem key={waktu} value={waktu}>
                  {waktu}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Waktu Selesai"
              name="waktuSelesai"
              value={editBookData.waktuSelesai || editData?.waktuSelesai}
              onChange={handleInputChangeEdit}
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="">
                <em>Pilih Waktu Selesai</em>
              </MenuItem>
              {waktuSelesaiOptions.map((waktu) => (
                <MenuItem key={waktu} value={waktu}>
                  {waktu}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <TextField
            label="Jumlah Peserta"
            name="jumlahPeserta"
            type="number"
            value={editBookData.jumlahPeserta || editData?.jumlahPeserta}
            onChange={handleInputChangeEdit}
            fullWidth
            margin="normal"
            required
            InputProps={{
              endAdornment: <InputAdornment position="end">orang</InputAdornment>,
            }}
          />

          <FormControl component="fieldset" style={{ marginTop: "20px", width: "100%" }}>
            <FormLabel component="legend" style={{ marginBottom: "10px", color: "#764ba2", fontWeight: "600" }}>
              ☕ Jenis Konsumsi
            </FormLabel>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={editBookData.konsumsiSnack !== undefined ? editBookData.konsumsiSnack : editData?.konsumsiSnack}
                    onChange={handleInputChangeEdit}
                    name="konsumsiSnack"
                    color="primary"
                  />
                }
                label="Snack"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={editBookData.konsumsiMakan !== undefined ? editBookData.konsumsiMakan : editData?.konsumsiMakan}
                    onChange={handleInputChangeEdit}
                    name="konsumsiMakan"
                    color="primary"
                  />
                }
                label="Makan"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={editBookData.konsumsiMinuman !== undefined ? editBookData.konsumsiMinuman : editData?.konsumsiMinuman}
                    onChange={handleInputChangeEdit}
                    name="konsumsiMinuman"
                    color="primary"
                  />
                }
                label="Minuman"
              />
            </FormGroup>
          </FormControl>

          <TextField
            label="Nominal Konsumsi"
            name="nominalKonsumsi"
            type="number"
            value={editBookData.nominalKonsumsi || editData?.nominalKonsumsi}
            onChange={handleInputChangeEdit}
            fullWidth
            margin="normal"
            InputProps={{
              startAdornment: <InputAdornment position="start">Rp</InputAdornment>,
            }}
            placeholder="0"
          />

          <div style={{ marginTop: "25px", display: "flex", gap: "10px" }}>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleEditBook}
              fullWidth
              size="large"
            >
              💾 Save Changes
            </Button>
            <Button
              variant="outlined"
              onClick={closeModalEdit}
              fullWidth
              size="large"
            >
              ❌ Cancel
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default Dashboard;

Dashboard.propTypes = {
  OwnerName: PropTypes.string.isRequired,
  urlApi: PropTypes.string.isRequired,
};
