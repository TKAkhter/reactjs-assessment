import React, { useMemo } from "react";
import Chart from "react-apexcharts";
import { useQuery } from "@tanstack/react-query";
import { fetchProjects, fetchUsers } from "../api/api";
import { mapProjects } from "../utils/mappers";
import { Paper, Box, Typography } from "@mui/material";

export default function Analytics() {
  const usersQ = useQuery({ queryKey: ["users"], queryFn: fetchUsers });
  const projectsQ = useQuery({
    queryKey: ["projects"],
    queryFn: () => fetchProjects(),
    keepPreviousData: true,
  });

  const filtered = useMemo(() => {
    if (!projectsQ.data || !usersQ.data) return [];
    const mappedProjects = mapProjects(projectsQ.data.all, usersQ.data);
    return mappedProjects;
  }, [projectsQ.data, usersQ.data]);

  const statusCounts = filtered.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const series = [statusCounts.active || 0, statusCounts.pending || 0, statusCounts.completed || 0];

  const options = {
    chart: { id: "status-pie" },
    labels: ["Active", "Pending", "Completed"],
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Analytics
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Chart options={options} series={series} type="pie" width={380} />
      </Paper>
    </Box>
  );
}
