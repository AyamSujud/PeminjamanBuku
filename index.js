import express from "express";
import { buku } from "./data/dataBuku.js";
const app = express();
app.use(express.json());

// GET
app.get("/users", function (res) {
  res.status(200).json({ msg: "Succes", data: buku });
});

// PUT
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { nama } = req.body;
  const { namaPeminjamBuku } = req.body;

  const index = buku.findIndex((item) => item.id == id);

  if (index === -1) {
    return res.status(404).json({ msg: "buku telah dipinjam" });
  }

  buku[index] = {
    id: Number(id),
    nama,
    namaPeminjamBuku: namaPeminjamBuku,
  };

  res.status(200).json({ msg: ``, data: buku[index] });
});

// POST
app.post("/users", function (req, res) {
  const { nama } = req.body;
  buku.push({
    id: buku.length + 1,
    nama: nama,
  });

  res.status(201).json({
    msg: "buku telah ditambahkan",
    data: buku.at(-1),
  });
});


// DELETE
app.delete("/users/:id", function (req, res) {
  const { id } = req.params;
  let index = id - 1;
  buku.splice(index, 1);

  res.status(200).json({ msg: "data terhapus" });
});

app.listen(5000, function () {
  console.log("message Ini Jalan Di Port 5000");
});