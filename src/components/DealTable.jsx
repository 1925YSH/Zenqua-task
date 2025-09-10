import React from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody, Avatar, Stack, Typography, IconButton, Tooltip
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { currency } from "../data/deals";

export default function DealTable({ rows = [] }) {
  return (
    <Table size="small" sx={{ "& th": { bgcolor: "#f6f7fe", fontWeight: 700 ,alignItems:"center" } }}>
      <TableHead>
        <TableRow>
          <TableCell>Client</TableCell>
          <TableCell>Deal Name</TableCell>
          <TableCell>Deal budget</TableCell>
          <TableCell>Assignee</TableCell>
          <TableCell width={56} align="right"></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((d) => (
          <TableRow key={d.id} hover>
            <TableCell>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar sx={{ width: 32, height: 32, bgcolor: "#e9efff", color: "#1d46a6", fontWeight: 700 }}>
                  {d.clientInitials}
                </Avatar>
                <Stack spacing={0}>
                  <Typography variant="body2" sx={{ textTransform: "capitalize" }}>{d.client}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {d.client.split(" ")[0]?.toLowerCase()}
                  </Typography>
                </Stack>
              </Stack>
            </TableCell>
            <TableCell sx={{ textTransform: "capitalize" }}>{d.dealName}</TableCell>
            <TableCell>{currency(d.budget)}</TableCell>
            <TableCell>
              <Stack direction="row" spacing={1} alignItems="center">
                <Avatar sx={{ width: 24, height: 24, bgcolor: "#e9efff", color: "#1d46a6", fontWeight: 700 }}>
                  {d.assignee.split(" ").map((p) => p[0]).join("")}
                </Avatar>
                <Typography variant="body2">{d.assignee}</Typography>
              </Stack>
            </TableCell>
            <TableCell align="right">
              <Tooltip title="Copy">
                <IconButton size="small">
                  <ContentCopyIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
