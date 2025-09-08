import React, { useState, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProjects, fetchUsers } from "../api/api";
import { mapProjects } from "../utils/mappers";
import { useSelector, useDispatch } from "react-redux";
import { addProject } from "../redux/slices/projects";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  MenuItem,
  CircularProgress,
  Fab,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import { NewProjectDialog } from "../components/ProjectDialog";

export default function Dashboard() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [openNew, setOpenNew] = useState(false);

  const localItems = useSelector((state) => state.projects.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const usersQ = useQuery({ queryKey: ["users"], queryFn: fetchUsers });
  const projectsQ = useQuery({
    queryKey: ["projects", page, pageSize, search, statusFilter],
    queryFn: () => fetchProjects(),
    keepPreviousData: true,
  });

  const filtered = useMemo(() => {
    if (!projectsQ.data || !usersQ.data) return [];

    const mappedProjects = mapProjects(projectsQ.data.all, usersQ.data, localItems);
    const q = search.trim().toLowerCase();

    let arr = mappedProjects;
    if (statusFilter) arr = arr.filter((p) => p.status === statusFilter);
    if (q)
      arr = arr.filter(
        (p) => p.title.toLowerCase().includes(q) || p.owner.toLowerCase().includes(q)
      );

    return arr;
  }, [projectsQ.data, usersQ.data, localItems, search, statusFilter]);

  const total = filtered.length;
  const rows = filtered.slice(page * pageSize, page * pageSize + pageSize);

  const columns = useMemo(
    () => [
      { field: "id", headerName: "ID", flex: 0.5 },
      { field: "title", headerName: "Title", flex: 2 },
      { field: "description", headerName: "Description", flex: 1 },
      { field: "owner", headerName: "Owner", flex: 1 },
      { field: "status", headerName: "Status", flex: 1 },
      { field: "createdAt", headerName: "Created", flex: 1 },
    ],
    []
  );

  const onRowClick = useCallback(
    (params) => {
      navigate(`/project/${params.id}`);
    },
    [navigate]
  );

  const handleCreate = (project) => {
    dispatch(addProject(project));
    setOpenNew(false);
  };

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Projects</Typography>
          <Box>
            <TextField
              size="small"
              placeholder="Search title or owner"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ mr: 2 }}
            />
            <TextField
              size="small"
              select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              sx={{ width: 160 }}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </TextField>
            <Button variant="contained" sx={{ ml: 2 }} onClick={() => setOpenNew(true)}>
              New Project
            </Button>
          </Box>
        </Box>
      </Paper>

      <Paper sx={{ height: 500, width: "100%", p: 2 }}>
        {projectsQ.isLoading || usersQ.isLoading ? (
          <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: "100%" }}>
            <CircularProgress />
          </Box>
        ) : (
          <DataGrid
            rows={rows}
            columns={columns}
            rowCount={total}
            pagination
            paginationMode="server"
            paginationModel={{ page, pageSize }}
            onPaginationModelChange={(model) => {
              setPage(model.page);
              setPageSize(model.pageSize);
            }}
            onRowClick={onRowClick}
            pageSizeOptions={[5, 10, 25, 50, 100]}
          />
        )}
      </Paper>

      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: "fixed", right: 24, bottom: 24 }}
        onClick={() => setOpenNew(true)}
      >
        <AddIcon />
      </Fab>

      <NewProjectDialog
        open={openNew}
        onClose={() => setOpenNew(false)}
        onCreate={handleCreate}
        users={usersQ.data || []}
      />
    </Box>
  );
}
