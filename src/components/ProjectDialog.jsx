import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

export const NewProjectDialog = ({ open, onClose, onCreate, users }) => {
  const [title, setTitle] = useState("");
  const [ownerId, setOwnerId] = useState(users[0]?.id || "");
  const [status, setStatus] = useState("active");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    setOwnerId(users[0]?.id || "");
  }, [users]);

  const handle = () => {
    if (!title.trim()) return setError("Title required");
    if (!description.trim()) return setError("Description required");
    const id = Date.now();
    onCreate({
      id,
      title,
      owner: users.find((u) => u.id === ownerId)?.name || "Unknown",
      ownerId,
      status,
      description,
      createdAt: new Date().toISOString(),
    });
    setTitle("");
    setDescription("");
    setStatus("active");
    setError(null);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>New Project</DialogTitle>
      <DialogContent>
        {error && <div style={{ color: "red" }}>{error}</div>}
        <TextField
          fullWidth
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mt: 1 }}
        />
        <TextField
          select
          fullWidth
          label="Owner"
          value={ownerId}
          onChange={(e) => setOwnerId(Number(e.target.value))}
          sx={{ mt: 2 }}
        >
          {users.map((u) => (
            <MenuItem value={u.id} key={u.id}>
              {u.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          fullWidth
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          sx={{ mt: 2 }}
        >
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
        </TextField>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          sx={{ mt: 2 }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handle}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};
