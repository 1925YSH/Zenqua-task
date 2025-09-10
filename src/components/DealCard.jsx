import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const DealCard = ({ deal }) => (
  <Card sx={{ mb: 2 }}>
    <CardContent>
      <Typography variant="h6">{deal.dealName}</Typography>
      <Typography>Client: {deal.client}</Typography>
      <Typography>Budget: ${deal.budget}</Typography>
      <Typography>Status: {deal.status}</Typography>
      <Typography>Assignee: {deal.assignee}</Typography>
    </CardContent>
  </Card>
);

export default DealCard;
