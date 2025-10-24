import JobPage from "./pages/JobPage";
import Home from "./pages/Home";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { theme } from './theme';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Job layout route with nested routes defined inside JobPage */}
          <Route path="/job/:jobId/*" element={<JobPage />} />

          {/* Default landing -> Home job picker */}
          <Route path="/" element={<Home />} />
          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}