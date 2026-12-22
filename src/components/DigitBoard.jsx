import { useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import DigitTile from "./DigitTile";

const INITIAL_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function DigitBoard() {
  const [digits, setDigits] = useState(INITIAL_DIGITS);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = (event, index) => {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(digits[index]));
    setDraggedIndex(index);
  };

  const handleDragOver = (event, index) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  };

  const handleDrop = (event, targetIndex) => {
    event.preventDefault();

    if (draggedIndex === null || draggedIndex === targetIndex) return;

    setDigits((currentDigits) => {
      const nextDigits = [...currentDigits];
      const [movedDigit] = nextDigits.splice(draggedIndex, 1);
      nextDigits.splice(targetIndex, 0, movedDigit);
      return nextDigits;
    });
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <Box className="app-shell">
      <Paper className="digit-board" elevation={3}>
        <Typography className="board-title" component="h1" align="center">
          Drag &amp; Drop Digits
        </Typography>
        <Typography className="board-description" component="p" align="center">
          Drag the boxes to reorder the digits 0&ndash;9.
        </Typography>

        <Box className="digit-grid">
          {digits.map((digit, index) => (
            <DigitTile
              key={digit}
              digit={digit}
              index={index}
              dragged={draggedIndex === index}
              dragOver={dragOverIndex === index && draggedIndex !== index}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onDragEnd={handleDragEnd}
            />
          ))}
        </Box>

        <Typography className="board-tip" component="p" align="center">
          Tip: Try reordering to make <code>0123456789</code> or reverse it!
        </Typography>
      </Paper>
    </Box>
  );
}

export default DigitBoard;
