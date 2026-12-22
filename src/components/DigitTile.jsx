import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

function DigitTile({
  digit,
  index,
  dragged,
  dragOver,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}) {
  const className = [
    "digit-tile",
    dragged ? "is-dragging" : "",
    dragOver ? "is-drag-over" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Paper
      className={className}
      component="div"
      draggable
      elevation={0}
      aria-label={`Digit ${digit}, position ${index + 1}`}
      onDragStart={(event) => onDragStart(event, index)}
      onDragOver={(event) => onDragOver(event, index)}
      onDrop={(event) => onDrop(event, index)}
      onDragEnd={onDragEnd}
    >
      <Typography className="digit-value" component="span">
        {digit}
      </Typography>
    </Paper>
  );
}

export default DigitTile;
