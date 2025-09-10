import React from "react";
import {
  Box, Stack, TextField, InputAdornment, Avatar, Switch, FormControlLabel, MenuItem
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function DealFilters({
  ownerFilter, setOwnerFilter,
  clientFilter, setClientFilter,
  search, setSearch,
  dateFrom, setDateFrom,
  dateTo, setDateTo,
  activeOnly, setActiveOnly,
  currentUserInitials = "MS",
  clientOptions = []
}) {
  return (
    <Box sx={{ px: { xs: 2, md: 4 } }}>
      <Box className="rounder-shape" sx={{ p: 2.5 }}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
            <TextField
              select size="small" label="My Deals" value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="mine">My Deals</MenuItem>
              <MenuItem value="all">All deals</MenuItem>
            </TextField>

            <TextField
              select size="small" label="All clients" value={clientFilter}
              onChange={(e) => setClientFilter(e.target.value)}
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="all">All clients</MenuItem>
              {clientOptions.map((c) => (
                <MenuItem key={c} value={c}>{c}</MenuItem>
              ))}
            </TextField>

            <Avatar sx={{ width: 32, height: 32, border: "3px solid #cfe0ff" }}>{currentUserInitials}</Avatar>

            <Box sx={{ flexGrow: 1 }} />

            <TextField
              size="small" placeholder="Search..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                )
              }}
              sx={{ minWidth: 200 }}
            />

            <TextField
              size="small" type="date" label="From"
              value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              size="small" type="date" label="To"
              value={dateTo} onChange={(e) => setDateTo(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />

            <FormControlLabel
              control={<Switch checked={activeOnly} onChange={(e) => setActiveOnly(e.target.checked)} />}
              label="Active Deals"
            />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
