import React, { useMemo, useState } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import Header from "./components/Header";
import WelcomeBanner from "./components/WelcomeBanner";
import DealFilters from "./components/DealFilters";
import DealsSection from "./components/DealsSection";
import { deals as allDeals, STATUSES } from "./data/deals";

export default function App() {
  // filters
  const [ownerFilter, setOwnerFilter] = useState("mine"); // mine | all
  const [clientFilter, setClientFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [activeOnly, setActiveOnly] = useState(true);

  const me = "Michael Speed"; // pretend logged-in user

  // derive client options for filter dropdown
  const clientOptions = useMemo(
    () => Array.from(new Set(allDeals.map((d) => d.client))).sort(),
    []
  );

  // apply filters
const filtered = useMemo(() => {
  const me = "Michael Speed"; // pretend logged-in user
  return allDeals.filter((d) => {
    if (ownerFilter === "mine" && d.assignee !== me) return false;
    if (clientFilter !== "all" && d.client !== clientFilter) return false;
    if (activeOnly && !d.active) return false;

    // search in client, deal name, OR status
    const q = search.trim().toLowerCase();
    if (
      q &&
      !(
        d.client.toLowerCase().includes(q) ||
        d.dealName.toLowerCase().includes(q) ||
        d.status.toLowerCase().includes(q)
      )
    ) {
      return false;
    }

    // date range (inclusive)
    if (dateFrom && d.date < dateFrom) return false;
    if (dateTo && d.date > dateTo) return false;

    return true;
  });
}, [ownerFilter, clientFilter, activeOnly, search, dateFrom, dateTo]);

  // group deals by status
  const grouped = useMemo(() => {
    const map = {};
    STATUSES.forEach((s) => (map[s] = []));
    filtered.forEach((d) => {
      if (!map[d.status]) map[d.status] = [];
      map[d.status].push(d);
    });
    return map;
  }, [filtered]);

  return (
    <Box>
      <Header />
      <WelcomeBanner />

      <DealFilters
        ownerFilter={ownerFilter} setOwnerFilter={setOwnerFilter}
        clientFilter={clientFilter} setClientFilter={setClientFilter}
        search={search} setSearch={setSearch}
        dateFrom={dateFrom} setDateFrom={setDateFrom}
        dateTo={dateTo} setDateTo={setDateTo}
        activeOnly={activeOnly} setActiveOnly={setActiveOnly}
        clientOptions={clientOptions}
        currentUserInitials="MS"
      />

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
          <strong>Pipeline</strong> • List • Total Deals: {filtered.length}
        </Typography>

        <Stack spacing={2}>
          {STATUSES.map((s) => (
            <DealsSection key={s} title={s} rows={grouped[s]} />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
