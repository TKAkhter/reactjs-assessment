import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProjectById } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { updateProject } from "../redux/slices/projects";
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

export default function ProjectDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const localProjects = useSelector((state) => state.projects.items);

  const localProject = localProjects.find((p) => String(p.id) === String(id));

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["project", id],
    queryFn: () => fetchProjectById(id),
    enabled: !localProject,
  });

  const project = localProject || data;
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (project) {
      setStatus(project.status);
    }
  }, [project]);

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    dispatch(updateProject({ ...project, status: newStatus }));
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  if (!project) return null;

  return (
    <Card sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {project.title}
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          {project.description}
        </Typography>
        <Typography variant="body2">
          <strong>Owner:</strong> {project.owner}
        </Typography>
        <Typography variant="body2">
          <strong>Created At:</strong> {new Date(project.createdAt).toLocaleDateString()}
        </Typography>

        <Box mt={3}>
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={status}
              label="Status"
              onChange={(e) => handleStatusChange(e.target.value)}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </CardContent>
    </Card>
  );
}
