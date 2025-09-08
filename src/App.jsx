import React, { Suspense } from "react";
import { Container, CircularProgress } from "@mui/material";
import { Navbar } from "./components/Navbar";
import { AppRoutes } from "./api/routes/routes";

export const App = () => {
  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Suspense
          fallback={
            <div style={{ display: "flex", justifyContent: "center" }}>
              <CircularProgress />
            </div>
          }
        >
          <AppRoutes />
        </Suspense>
      </Container>
    </>
  );
};
