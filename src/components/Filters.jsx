import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const Filters = ({ filterStatus, setFilterStatus }) => (
  <FormControl fullWidth size="small">
    <InputLabel>Status</InputLabel>
    <Select
      value={filterStatus}
      onChange={(e) => setFilterStatus(e.target.value)}
    >
      <MenuItem value="All">All</MenuItem>
      <MenuItem value="Negotiating">Negotiating</MenuItem>
      <MenuItem value="Kickedback">Kickedback</MenuItem>
      <MenuItem value="Pipeline">Pipeline</MenuItem>
    </Select>
  </FormControl>
);

export default Filters;
