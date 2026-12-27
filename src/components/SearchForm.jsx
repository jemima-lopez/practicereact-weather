

import { LoadingButton } from "@mui/lab";
import { Box, TextField } from "@mui/material"

export default function SearchForm({ city, setCity, onSubmit, loading, error }){


return(
    <Box
        sx={{ display: "grid", gap: 2 }}
        component="form"
        autoComplete="off"
        onSubmit={onSubmit}
      >
        <TextField
          id="city"
          label="City"
          variant="outlined"
          size="small"
          required
          fullWidth
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={error.error}
          helperText={error.message}
        />
        <LoadingButton
          type="submit"
          variant="contained"
          loading={loading}
          loadingIndicator="loading..."
        >
          Search
        </LoadingButton>
    </Box>
)
    }