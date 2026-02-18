const express = require("express");
const bookingSystem = require("./booking-system");

const app = express();
app.use(express.json());

app.post("/api/book", bookingSystem.bookSeat);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
