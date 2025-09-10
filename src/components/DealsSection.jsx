import React, { useMemo } from "react";
import {
  Accordion, AccordionSummary, AccordionDetails, Box, Chip, Stack, Typography
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DealTable from "./DealTable";
import { currency } from "../data/deals";

export default function DealsSection({ title, rows }) {
  const total = useMemo(() => rows.reduce((a, c) => a + (c.budget || 0), 0), [rows]);

  return (
    <Box className="soft-card" sx={{ p: 1.5 }}>
      <Accordion defaultExpanded disableGutters elevation={0} sx={{ boxShadow: "none", background: "transparent" }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{title}</Typography>
            <Chip size="small" label={rows.length} className="section-chip" />
            <Chip size="small" label={currency(total)} sx={{ bgcolor: "#fff6e6", color: "#a45b00", borderRadius: 1 }} />
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <DealTable rows={rows} />
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
