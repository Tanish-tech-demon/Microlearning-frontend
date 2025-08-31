// frontend/src/pages/Admin/ManageUsers.js
import React, { useEffect, useMemo, useState } from 'react';
import {
  Typography, Box, TextField, Table, TableHead, TableRow,
  TableCell, TableBody, IconButton, Chip, Pagination, Button, Stack
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import {
  Card,
  CardContent,
  CircularProgress,
  Tooltip
} from "@mui/material";


const API_BASE = process.env.REACT_APP_API_BASE || '';

function authHeader() {
  const token = localStorage.getItem('authToken');
  return { Authorization: `Bearer ${token}` };
}

export default function ManageUsers() {
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / limit)), [total, limit]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${API_BASE}/api/admin/users`,
        { params: { search, page, limit }, headers: authHeader() }
      );
      setRows(res.data.data || []);
      setTotal(res.data?.meta?.total || 0);
    } catch (e) {
      console.error(e);
      alert('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleRoleToggle = async (user) => {
    const role = user.role === 'admin' ? 'user' : 'admin';
    if (!window.confirm(`Change role of "${user.name}" to ${role}?`)) return;
    try {
      await axios.patch(`${API_BASE}/api/admin/users/${user._id}`, { role }, { headers: authHeader() });
      fetchUsers();
    } catch (e) {
      console.error(e);
      alert('Failed to update role');
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete user "${user.name}"? This cannot be undone.`)) return;
    try {
      await axios.delete(`${API_BASE}/api/admin/users/${user._id}`, { headers: authHeader() });
      fetchUsers();
    } catch (e) {
      console.error(e);
      alert('Failed to delete user');
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setPage(1);
    fetchUsers();
  };

return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        Manage Users
      </Typography>

      {/* Search Bar */}
      <Box
        component="form"
        onSubmit={handleSearch}
        sx={{
          mb: 3,
          display: "flex",
          gap: 2,
          alignItems: "center",
        }}
      >
        <TextField
          size="small"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1 }}
        />
        <Button type="submit" variant="contained" disabled={loading}>
          Search
        </Button>
      </Box>

      {/* Users Table */}
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(rows || []).map((u) => (
                  <TableRow key={u._id} hover>
                    <TableCell>{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>
                      <Chip
                        label={u.role}
                        color={u.role === "admin" ? "error" : "primary"}
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Tooltip title="Toggle Role">
                          <IconButton onClick={() => handleRoleToggle(u)} color="primary">
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete User">
                          <IconButton onClick={() => handleDelete(u)} color="error">
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
                {!rows.length && (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No users found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <Box sx={{ display: "flex", justifyContent: "center", my: 3 }}>
        <Pagination
          page={page}
          count={totalPages}
          onChange={(_, p) => setPage(p)}
          color="primary"
        />
      </Box>
    </Box>
  );
}
