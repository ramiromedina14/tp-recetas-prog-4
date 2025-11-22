import React from 'react';
import { Button } from '@mui/material';

export const MiBoton = ({ 
  children, 
  onClick, 
  variant = 'contained', 
  color = 'primary',
  fullWidth = false,
  size = 'medium',
  disabled = false,
  startIcon = null,
  endIcon = null,
  ...props 
}) => {
  return (
    <Button
      variant={variant}
      color={color}
      onClick={onClick}
      fullWidth={fullWidth}
      size={size}
      disabled={disabled}
      startIcon={startIcon}
      endIcon={endIcon}
      sx={{
        textTransform: 'none',
        fontWeight: 500,
        letterSpacing: 0.5,
        ...props.sx
      }}
      {...props}
    >
      {children}
    </Button>
  );
};
