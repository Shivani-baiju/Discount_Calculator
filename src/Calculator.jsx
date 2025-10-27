import  { useState } from "react";
import TextField from "@mui/material/TextField"
import Button  from "@mui/material/Button"
import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import  CardContent  from "@mui/material/CardContent";
import  Typography  from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
 
 

function Calculator() {
  const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [newPrice, setNewPrice] = useState(null);
  const [savedAmount, setSavedAmount] = useState(null);
  const [priceDifference, setPriceDifference] = useState(null);

  const handleCalculate = () => {
    if (!amount || !discount || isNaN(amount) || isNaN(discount)) {
      alert("Please enter valid numeric values!");
      return;
    }

    const amt = parseFloat(amount);
    const disc = parseFloat(discount);
    const saved = (amt * disc) / 100;
    const finalPrice = amt - saved;
    const diff = amt - finalPrice;

    setNewPrice(finalPrice.toFixed(2));
    setSavedAmount(saved.toFixed(2));
    setPriceDifference(diff.toFixed(2));
  };

  const handleReset = () => {
    setAmount("");
    setDiscount("");
    setNewPrice(null);
    setSavedAmount(null);
    setPriceDifference(null);
  };

  return (
    <Box>
      <Stack spacing={3}>
        {/* Input Fields */}
        <TextField
          label="Amount (₹)"
          variant="outlined"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          fullWidth
        />
        <TextField
          label="Discount (%)"
          variant="outlined"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          fullWidth
        />

        {/* Buttons */}
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleCalculate}
            fullWidth
          >
            Calculate
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleReset}
            fullWidth
          >
            Reset
          </Button>
        </Stack>

        {/* Results */}
        {newPrice !== null && (
          <Card sx={{ mt: 3, bgcolor: "#e3f2fd", boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                🧾 Calculation Summary
              </Typography>
              <Typography variant="body1">
                <strong>New Price:</strong> ₹{newPrice}
              </Typography>
              <Typography variant="body1">
                <strong>Amount Saved:</strong> ₹{savedAmount}
              </Typography>
              <Typography variant="body1">
                <strong>Price Difference:</strong> ₹{priceDifference}
              </Typography>
            </CardContent>
          </Card>
        )}
      </Stack>
    </Box>
  );
}

export default Calculator;
